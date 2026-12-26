import * as THREE from "three";
import { getTheme, ThemeMode } from "../../theme";
import {
  getAudioState,
  playBonus,
  playBrickHit,
  playEat,
  playExplosion,
  playGameOver,
  playGameStart,
  playLaser,
  playPaddleHit,
  playWallHit,
} from "../../audio";

export type GameId = "snake" | "bricks" | "pong" | "invaders";

export type GameCommandDetail =
  | { action: "start"; game: GameId }
  | { action: "stop" };

export type GameEngineHandle = {
  start: (game: GameId) => void;
  stop: () => void;
  isActive: () => boolean;
  setTheme: (theme: ThemeMode) => void;
  tick: (deltaTime: number, elapsedTime: number) => void;
};

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
};

const CANVAS_W = 768;
const CANVAS_H = 576;

const ARENA_X = 24;
const ARENA_Y = 54;
const ARENA_W = 720;
const ARENA_H = 472;

function getHighScore(game: GameId): number {
  try {
    const raw = window.localStorage.getItem(`ps-hi-${game}`);
    const n = raw ? parseInt(raw, 10) : 0;
    return Number.isNaN(n) ? 0 : n;
  } catch {
    return 0;
  }
}

function saveHighScore(game: GameId, score: number): number {
  const best = Math.max(score, getHighScore(game));
  try {
    window.localStorage.setItem(`ps-hi-${game}`, String(best));
  } catch {
    // Ignore storage errors
  }
  return best;
}

export default function GameEngine(
  sceneRTT: THREE.Scene,
  terminalRootGroup: THREE.Group
): GameEngineHandle {
  const canvas = document.createElement("canvas");
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext("2d")!;

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;

  // Fill exact cameraRTT viewport (-0.1..1.496, -1.1..0.1) at z = -0.05 (safely inside near=1, far=3)
  const gamePlane = new THREE.Mesh(
    new THREE.PlaneBufferGeometry(1.596, 1.2),
    new THREE.MeshBasicMaterial({ map: texture })
  );
  gamePlane.position.set(0.698, -0.5, -0.05);
  gamePlane.visible = false;
  sceneRTT.add(gamePlane);

  let currentTheme: ThemeMode = getTheme();
  let activeGame: GameId | null = null;
  let paused = false;
  let gameOver = false;
  let statusBanner = "";
  let score = 0;
  let highScore = 0;
  let lives = 3;
  let level = 1;
  let sparks: Spark[] = [];

  const keys = new Set<string>();

  function spawnSparks(
    x: number,
    y: number,
    color: string,
    count = 10,
    speed = 150
  ) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = speed * (0.35 + Math.random() * 0.85);
      sparks.push({
        x,
        y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        life: 0,
        maxLife: 0.25 + Math.random() * 0.35,
        size: 2.5 + Math.random() * 3.5,
        color,
      });
    }
  }

  function updateSparks(dt: number) {
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life += dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.vx *= 0.96;
      s.vy *= 0.96;
      if (s.life >= s.maxLife) {
        sparks.splice(i, 1);
      }
    }
  }

  function drawSparks() {
    for (const s of sparks) {
      const alpha = Math.max(0, 1 - s.life / s.maxLife);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = s.color;
      ctx.fillRect(s.x - s.size * 0.5, s.y - s.size * 0.5, s.size, s.size);
    }
    ctx.globalAlpha = 1;
  }

  function palette() {
    const isLight = currentTheme === "light";
    return {
      isLight,
      bg: isLight ? "#f6faf7" : "#020805",
      arenaBg: isLight ? "#edf5f0" : "#04100a",
      grid: isLight ? "rgba(11, 122, 62, 0.09)" : "rgba(51, 255, 102, 0.08)",
      primary: isLight ? "#0b7a3e" : "#33ff66",
      bright: isLight ? "#075329" : "#96f2b4",
      cyan: isLight ? "#007799" : "#00e5ff",
      amber: isLight ? "#d97706" : "#ffb000",
      danger: isLight ? "#dc2626" : "#ff4d4f",
      muted: isLight ? "#4b6557" : "#5da87a",
      overlay: isLight ? "rgba(246, 250, 247, 0.86)" : "rgba(2, 10, 6, 0.82)",
    };
  }

  // =========================================================================
  // GAME 1: SNAKE
  // =========================================================================
  const SNAKE_CELL = 24;
  const SNAKE_COLS = Math.floor(ARENA_W / SNAKE_CELL); // 30
  const SNAKE_ROWS = Math.floor(ARENA_H / SNAKE_CELL); // 19
  const SNAKE_OX = ARENA_X + Math.floor((ARENA_W - SNAKE_COLS * SNAKE_CELL) / 2);
  const SNAKE_OY = ARENA_Y + Math.floor((ARENA_H - SNAKE_ROWS * SNAKE_CELL) / 2);

  let snakeBody: { x: number; y: number }[] = [];
  let snakeDir = { x: 1, y: 0 };
  let snakeQueue: { x: number; y: number }[] = [];
  let snakeFood = { x: 20, y: 9 };
  let snakeBonus: { x: number; y: number; ttl: number } | null = null;
  let snakeTimer = 0;

  function randomFreeSnakeCell() {
    for (let tries = 0; tries < 200; tries++) {
      const x = Math.floor(Math.random() * SNAKE_COLS);
      const y = Math.floor(Math.random() * SNAKE_ROWS);
      const occupied =
        snakeBody.some((s) => s.x === x && s.y === y) ||
        (snakeFood.x === x && snakeFood.y === y) ||
        (snakeBonus && snakeBonus.x === x && snakeBonus.y === y);
      if (!occupied) return { x, y };
    }
    return { x: 0, y: 0 };
  }

  function initSnake() {
    score = 0;
    level = 1;
    lives = 1;
    paused = false;
    gameOver = false;
    statusBanner = "";
    highScore = getHighScore("snake");
    sparks = [];
    const cy = Math.floor(SNAKE_ROWS / 2);
    snakeBody = [
      { x: 10, y: cy },
      { x: 9, y: cy },
      { x: 8, y: cy },
      { x: 7, y: cy },
    ];
    snakeDir = { x: 1, y: 0 };
    snakeQueue = [];
    snakeBonus = null;
    snakeFood = randomFreeSnakeCell();
    snakeTimer = 0;
  }

  function queueSnakeDir(dx: number, dy: number) {
    const last = snakeQueue.length > 0 ? snakeQueue[snakeQueue.length - 1] : snakeDir;
    if (last.x === -dx && last.y === -dy) return;
    if (last.x === dx && last.y === dy) return;
    if (snakeQueue.length < 2) {
      snakeQueue.push({ x: dx, y: dy });
    }
  }

  function updateSnake(dt: number) {
    if (snakeBonus) {
      snakeBonus.ttl -= dt;
      if (snakeBonus.ttl <= 0) snakeBonus = null;
    }

    const stepInterval = Math.max(0.062, 0.132 - Math.floor(score / 40) * 0.008);
    snakeTimer += dt;
    if (snakeTimer < stepInterval) return;
    snakeTimer -= stepInterval;

    if (snakeQueue.length > 0) {
      snakeDir = snakeQueue.shift()!;
    }

    const head = snakeBody[0];
    const next = { x: head.x + snakeDir.x, y: head.y + snakeDir.y };

    // Wall or self collision
    if (
      next.x < 0 ||
      next.x >= SNAKE_COLS ||
      next.y < 0 ||
      next.y >= SNAKE_ROWS ||
      snakeBody.some((seg) => seg.x === next.x && seg.y === next.y)
    ) {
      gameOver = true;
      statusBanner = "COLLISION DETECTED";
      highScore = saveHighScore("snake", score);
      spawnSparks(
        SNAKE_OX + head.x * SNAKE_CELL + SNAKE_CELL / 2,
        SNAKE_OY + head.y * SNAKE_CELL + SNAKE_CELL / 2,
        palette().danger,
        22,
        220
      );
      playGameOver();
      return;
    }

    snakeBody.unshift(next);

    let grew = false;
    if (next.x === snakeFood.x && next.y === snakeFood.y) {
      grew = true;
      score += 10;
      level = 1 + Math.floor(score / 60);
      highScore = saveHighScore("snake", score);
      spawnSparks(
        SNAKE_OX + next.x * SNAKE_CELL + SNAKE_CELL / 2,
        SNAKE_OY + next.y * SNAKE_CELL + SNAKE_CELL / 2,
        palette().primary,
        14,
        170
      );
      playEat();
      snakeFood = randomFreeSnakeCell();
      if (!snakeBonus && score % 40 === 0) {
        const b = randomFreeSnakeCell();
        snakeBonus = { x: b.x, y: b.y, ttl: 8 };
      }
    } else if (snakeBonus && next.x === snakeBonus.x && next.y === snakeBonus.y) {
      grew = true;
      score += 30;
      level = 1 + Math.floor(score / 60);
      highScore = saveHighScore("snake", score);
      spawnSparks(
        SNAKE_OX + next.x * SNAKE_CELL + SNAKE_CELL / 2,
        SNAKE_OY + next.y * SNAKE_CELL + SNAKE_CELL / 2,
        palette().cyan,
        20,
        210
      );
      playBonus();
      snakeBonus = null;
    }

    if (!grew) {
      snakeBody.pop();
    }
  }

  function renderSnake(t: number) {
    const pal = palette();
    // Subtle grid
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    for (let c = 0; c <= SNAKE_COLS; c++) {
      const gx = SNAKE_OX + c * SNAKE_CELL;
      ctx.beginPath();
      ctx.moveTo(gx, SNAKE_OY);
      ctx.lineTo(gx, SNAKE_OY + SNAKE_ROWS * SNAKE_CELL);
      ctx.stroke();
    }
    for (let r = 0; r <= SNAKE_ROWS; r++) {
      const gy = SNAKE_OY + r * SNAKE_CELL;
      ctx.beginPath();
      ctx.moveTo(SNAKE_OX, gy);
      ctx.lineTo(SNAKE_OX + SNAKE_COLS * SNAKE_CELL, gy);
      ctx.stroke();
    }

    // Regular food (pulsing data node)
    const pulse = 0.78 + 0.22 * Math.sin(t * 7);
    const fx = SNAKE_OX + snakeFood.x * SNAKE_CELL + SNAKE_CELL / 2;
    const fy = SNAKE_OY + snakeFood.y * SNAKE_CELL + SNAKE_CELL / 2;
    ctx.fillStyle = pal.amber;
    ctx.beginPath();
    ctx.arc(fx, fy, (SNAKE_CELL * 0.36) * pulse, 0, Math.PI * 2);
    ctx.fill();

    // Bonus cyan fruit
    if (snakeBonus) {
      const bx = SNAKE_OX + snakeBonus.x * SNAKE_CELL + SNAKE_CELL / 2;
      const by = SNAKE_OY + snakeBonus.y * SNAKE_CELL + SNAKE_CELL / 2;
      ctx.strokeStyle = pal.cyan;
      ctx.fillStyle = pal.cyan;
      ctx.lineWidth = 2;
      const r = SNAKE_CELL * 0.36 * (0.85 + 0.15 * Math.sin(t * 12));
      ctx.beginPath();
      ctx.moveTo(bx, by - r);
      ctx.lineTo(bx + r, by);
      ctx.lineTo(bx, by + r);
      ctx.lineTo(bx - r, by);
      ctx.closePath();
      ctx.fill();
    }

    // Snake segments
    for (let i = snakeBody.length - 1; i >= 0; i--) {
      const seg = snakeBody[i];
      const sx = SNAKE_OX + seg.x * SNAKE_CELL + 2;
      const sy = SNAKE_OY + seg.y * SNAKE_CELL + 2;
      const sz = SNAKE_CELL - 4;
      const fade = 1 - (i / Math.max(12, snakeBody.length)) * 0.45;
      ctx.globalAlpha = fade;
      ctx.fillStyle = i === 0 ? pal.bright : pal.primary;
      ctx.fillRect(sx, sy, sz, sz);
      ctx.globalAlpha = 1;

      if (i === 0) {
        // Eyes facing movement direction
        ctx.fillStyle = pal.bg;
        const ex1 = sx + (snakeDir.x >= 0 ? sz - 6 : 3);
        const ey1 = sy + (snakeDir.y >= 0 ? 4 : sz - 7);
        const ex2 = sx + (snakeDir.x !== 0 ? (snakeDir.x > 0 ? sz - 6 : 3) : sz - 6);
        const ey2 = sy + (snakeDir.y !== 0 ? (snakeDir.y > 0 ? sz - 7 : 4) : sz - 7);
        ctx.fillRect(ex1, ey1, 3, 3);
        ctx.fillRect(ex2, ey2, 3, 3);
      }
    }
  }

  // =========================================================================
  // GAME 2: BRICK BREAKER (BRICKS)
  // =========================================================================
  type Brick = { x: number; y: number; w: number; h: number; hp: number; maxHp: number; row: number };
  let bricks: Brick[] = [];
  let paddleX = ARENA_X + ARENA_W / 2;
  const PADDLE_W = 116;
  const PADDLE_H = 14;
  const PADDLE_Y = ARENA_Y + ARENA_H - 30;
  let ball = { x: 0, y: 0, vx: 0, vy: 0, r: 8, stuck: true };

  function buildBrickWall(lvl: number) {
    bricks = [];
    const rows = 5;
    const cols = 10;
    const gap = 6;
    const padX = 18;
    const bw = Math.floor((ARENA_W - padX * 2 - gap * (cols - 1)) / cols);
    const bh = 22;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hp = r === 0 ? 2 : r === 1 && lvl >= 2 ? 2 : 1;
        bricks.push({
          x: ARENA_X + padX + c * (bw + gap),
          y: ARENA_Y + 34 + r * (bh + gap),
          w: bw,
          h: bh,
          hp,
          maxHp: hp,
          row: r,
        });
      }
    }
  }

  function resetBrickBall() {
    ball.stuck = true;
    ball.x = paddleX;
    ball.y = PADDLE_Y - ball.r - 2;
    const speed = 340 + (level - 1) * 45;
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.65;
    ball.vx = Math.cos(angle) * speed;
    ball.vy = Math.sin(angle) * speed;
  }

  function initBricks() {
    score = 0;
    level = 1;
    lives = 3;
    paused = false;
    gameOver = false;
    statusBanner = "";
    highScore = getHighScore("bricks");
    sparks = [];
    paddleX = ARENA_X + ARENA_W / 2;
    buildBrickWall(level);
    resetBrickBall();
  }

  function updateBricks(dt: number) {
    const moveSpeed = 540;
    if (keys.has("ArrowLeft") || keys.has("KeyA")) paddleX -= moveSpeed * dt;
    if (keys.has("ArrowRight") || keys.has("KeyD")) paddleX += moveSpeed * dt;
    paddleX = Math.max(
      ARENA_X + PADDLE_W / 2 + 4,
      Math.min(ARENA_X + ARENA_W - PADDLE_W / 2 - 4, paddleX)
    );

    if (ball.stuck) {
      ball.x = paddleX;
      ball.y = PADDLE_Y - ball.r - 2;
      if (keys.has("Space") || keys.has("ArrowUp") || keys.has("KeyW")) {
        ball.stuck = false;
        playPaddleHit();
      }
      return;
    }

    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;

    // Arena walls
    if (ball.x - ball.r < ARENA_X) {
      ball.x = ARENA_X + ball.r;
      ball.vx = Math.abs(ball.vx);
      playWallHit();
    } else if (ball.x + ball.r > ARENA_X + ARENA_W) {
      ball.x = ARENA_X + ARENA_W - ball.r;
      ball.vx = -Math.abs(ball.vx);
      playWallHit();
    }
    if (ball.y - ball.r < ARENA_Y) {
      ball.y = ARENA_Y + ball.r;
      ball.vy = Math.abs(ball.vy);
      playWallHit();
    }

    // Paddle bounce
    if (
      ball.vy > 0 &&
      ball.y + ball.r >= PADDLE_Y &&
      ball.y - ball.r <= PADDLE_Y + PADDLE_H &&
      ball.x >= paddleX - PADDLE_W / 2 - ball.r &&
      ball.x <= paddleX + PADDLE_W / 2 + ball.r
    ) {
      const hitOffset = Math.max(
        -1,
        Math.min(1, (ball.x - paddleX) / (PADDLE_W / 2))
      );
      const speed = Math.min(620, Math.hypot(ball.vx, ball.vy) * 1.015);
      const bounceAngle = hitOffset * (Math.PI * 0.36);
      ball.vx = Math.sin(bounceAngle) * speed;
      ball.vy = -Math.cos(bounceAngle) * speed;
      ball.y = PADDLE_Y - ball.r - 1;
      spawnSparks(ball.x, PADDLE_Y, palette().primary, 8, 120);
      playPaddleHit();
    }

    // Brick collisions
    for (let i = bricks.length - 1; i >= 0; i--) {
      const b = bricks[i];
      if (
        ball.x + ball.r > b.x &&
        ball.x - ball.r < b.x + b.w &&
        ball.y + ball.r > b.y &&
        ball.y - ball.r < b.y + b.h
      ) {
        const overlapL = ball.x + ball.r - b.x;
        const overlapR = b.x + b.w - (ball.x - ball.r);
        const overlapT = ball.y + ball.r - b.y;
        const overlapB = b.y + b.h - (ball.y - ball.r);
        const minOverlap = Math.min(overlapL, overlapR, overlapT, overlapB);
        if (minOverlap === overlapL || minOverlap === overlapR) {
          ball.vx = -ball.vx;
        } else {
          ball.vy = -ball.vy;
        }

        b.hp -= 1;
        const pal = palette();
        const col =
          b.row === 0 ? pal.amber : b.row === 1 ? pal.cyan : pal.primary;
        spawnSparks(b.x + b.w / 2, b.y + b.h / 2, col, b.hp <= 0 ? 12 : 6, 170);
        playBrickHit(b.row);

        if (b.hp <= 0) {
          bricks.splice(i, 1);
          score += (5 - b.row) * 10;
          highScore = saveHighScore("bricks", score);
        }
        break;
      }
    }

    // Level cleared!
    if (bricks.length === 0) {
      level += 1;
      score += 100;
      highScore = saveHighScore("bricks", score);
      buildBrickWall(level);
      resetBrickBall();
      playBonus();
      return;
    }

    // Missed ball
    if (ball.y - ball.r > ARENA_Y + ARENA_H) {
      lives -= 1;
      if (lives <= 0) {
        gameOver = true;
        statusBanner = "ALL LIVES LOST";
        highScore = saveHighScore("bricks", score);
        playGameOver();
      } else {
        playExplosion();
        resetBrickBall();
      }
    }
  }

  function renderBricks() {
    const pal = palette();
    for (const b of bricks) {
      const col =
        b.row === 0
          ? pal.amber
          : b.row === 1
          ? pal.cyan
          : b.row === 2
          ? pal.primary
          : pal.bright;
      ctx.fillStyle = col;
      ctx.globalAlpha = b.hp < b.maxHp ? 0.55 : 0.92;
      ctx.fillRect(b.x, b.y, b.w, b.h);
      ctx.globalAlpha = 1;
      if (b.hp >= 2) {
        ctx.strokeStyle = pal.bg;
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x + 3, b.y + 3, b.w - 6, b.h - 6);
      }
    }

    // Paddle
    ctx.fillStyle = pal.primary;
    ctx.fillRect(paddleX - PADDLE_W / 2, PADDLE_Y, PADDLE_W, PADDLE_H);
    ctx.fillStyle = pal.cyan;
    ctx.fillRect(paddleX - 18, PADDLE_Y + 3, 36, PADDLE_H - 6);

    // Ball
    ctx.fillStyle = pal.bright;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
    ctx.fill();

    if (ball.stuck && !gameOver) {
      ctx.fillStyle = pal.cyan;
      ctx.font = '600 14px "Share Tech Mono", monospace';
      ctx.textAlign = "center";
      ctx.fillText("PRESS SPACE TO LAUNCH BALL", ARENA_X + ARENA_W / 2, PADDLE_Y - 34);
      ctx.textAlign = "left";
    }
  }

  // =========================================================================
  // GAME 3: MAINFRAME PONG
  // =========================================================================
  const PONG_PW = 14;
  const PONG_PH = 84;
  let pongPlayerY = ARENA_Y + ARENA_H / 2;
  let pongCpuY = ARENA_Y + ARENA_H / 2;
  let pongScoreYou = 0;
  let pongScoreCpu = 0;
  let pongBall = { x: 0, y: 0, vx: 0, vy: 0, r: 8 };
  let pongServeDelay = 0;

  function resetPongBall(towardCpu: boolean) {
    pongBall.x = ARENA_X + ARENA_W / 2;
    pongBall.y = ARENA_Y + ARENA_H / 2;
    const angle = (Math.random() - 0.5) * 0.7;
    const sp = 360;
    pongBall.vx = (towardCpu ? 1 : -1) * Math.cos(angle) * sp;
    pongBall.vy = Math.sin(angle) * sp;
    pongServeDelay = 0.55;
  }

  function initPong() {
    score = 0;
    level = 1;
    lives = 7;
    pongScoreYou = 0;
    pongScoreCpu = 0;
    paused = false;
    gameOver = false;
    statusBanner = "";
    highScore = getHighScore("pong");
    sparks = [];
    pongPlayerY = ARENA_Y + ARENA_H / 2;
    pongCpuY = ARENA_Y + ARENA_H / 2;
    resetPongBall(true);
  }

  function updatePong(dt: number) {
    const pSpeed = 440;
    if (keys.has("ArrowUp") || keys.has("KeyW")) pongPlayerY -= pSpeed * dt;
    if (keys.has("ArrowDown") || keys.has("KeyS")) pongPlayerY += pSpeed * dt;
    pongPlayerY = Math.max(
      ARENA_Y + PONG_PH / 2 + 6,
      Math.min(ARENA_Y + ARENA_H - PONG_PH / 2 - 6, pongPlayerY)
    );

    // Adaptive CPU AI
    const cpuTarget =
      pongBall.vx > 0 ? pongBall.y : ARENA_Y + ARENA_H / 2;
    const cpuSpeed = 290 + pongScoreYou * 22;
    const diff = cpuTarget - pongCpuY;
    if (Math.abs(diff) > 6) {
      pongCpuY += Math.sign(diff) * Math.min(Math.abs(diff), cpuSpeed * dt);
    }
    pongCpuY = Math.max(
      ARENA_Y + PONG_PH / 2 + 6,
      Math.min(ARENA_Y + ARENA_H - PONG_PH / 2 - 6, pongCpuY)
    );

    if (pongServeDelay > 0) {
      pongServeDelay -= dt;
      return;
    }

    pongBall.x += pongBall.vx * dt;
    pongBall.y += pongBall.vy * dt;

    if (pongBall.y - pongBall.r < ARENA_Y) {
      pongBall.y = ARENA_Y + pongBall.r;
      pongBall.vy = Math.abs(pongBall.vy);
      playWallHit();
    } else if (pongBall.y + pongBall.r > ARENA_Y + ARENA_H) {
      pongBall.y = ARENA_Y + ARENA_H - pongBall.r;
      pongBall.vy = -Math.abs(pongBall.vy);
      playWallHit();
    }

    const leftX = ARENA_X + 26;
    const rightX = ARENA_X + ARENA_W - 26 - PONG_PW;

    // Player paddle collision
    if (
      pongBall.vx < 0 &&
      pongBall.x - pongBall.r <= leftX + PONG_PW &&
      pongBall.x + pongBall.r >= leftX &&
      Math.abs(pongBall.y - pongPlayerY) <= PONG_PH / 2 + pongBall.r
    ) {
      const offset = (pongBall.y - pongPlayerY) / (PONG_PH / 2);
      const sp = Math.min(640, Math.hypot(pongBall.vx, pongBall.vy) * 1.05);
      const a = offset * (Math.PI * 0.34);
      pongBall.vx = Math.cos(a) * sp;
      pongBall.vy = Math.sin(a) * sp;
      pongBall.x = leftX + PONG_PW + pongBall.r;
      spawnSparks(pongBall.x, pongBall.y, palette().primary, 10, 150);
      playPaddleHit();
    }

    // CPU paddle collision
    if (
      pongBall.vx > 0 &&
      pongBall.x + pongBall.r >= rightX &&
      pongBall.x - pongBall.r <= rightX + PONG_PW &&
      Math.abs(pongBall.y - pongCpuY) <= PONG_PH / 2 + pongBall.r
    ) {
      const offset = (pongBall.y - pongCpuY) / (PONG_PH / 2);
      const sp = Math.min(640, Math.hypot(pongBall.vx, pongBall.vy) * 1.05);
      const a = offset * (Math.PI * 0.34);
      pongBall.vx = -Math.cos(a) * sp;
      pongBall.vy = Math.sin(a) * sp;
      pongBall.x = rightX - pongBall.r;
      spawnSparks(pongBall.x, pongBall.y, palette().cyan, 10, 150);
      playPaddleHit();
    }

    // Scoring
    if (pongBall.x < ARENA_X) {
      pongScoreCpu += 1;
      playExplosion();
      if (pongScoreCpu >= 7) {
        gameOver = true;
        statusBanner = "MAINFRAME AI WINS";
        playGameOver();
      } else {
        resetPongBall(false);
      }
    } else if (pongBall.x > ARENA_X + ARENA_W) {
      pongScoreYou += 1;
      score = pongScoreYou * 100;
      highScore = saveHighScore("pong", score);
      playEat();
      if (pongScoreYou >= 7) {
        gameOver = true;
        statusBanner = "YOU BEAT THE MAINFRAME!";
        playBonus();
      } else {
        resetPongBall(true);
      }
    }
  }

  function renderPong() {
    const pal = palette();
    const midX = ARENA_X + ARENA_W / 2;

    // Center dashed net
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 12]);
    ctx.beginPath();
    ctx.moveTo(midX, ARENA_Y + 8);
    ctx.lineTo(midX, ARENA_Y + ARENA_H - 8);
    ctx.stroke();
    ctx.setLineDash([]);

    // Big retro scores
    ctx.font = '700 44px "Orbitron", "Share Tech Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillStyle = pal.primary;
    ctx.fillText(String(pongScoreYou), midX - 80, ARENA_Y + 62);
    ctx.fillStyle = pal.cyan;
    ctx.fillText(String(pongScoreCpu), midX + 80, ARENA_Y + 62);

    ctx.font = '600 12px "Share Tech Mono", monospace';
    ctx.fillStyle = pal.muted;
    ctx.fillText("YOU", midX - 80, ARENA_Y + 82);
    ctx.fillText("CPU", midX + 80, ARENA_Y + 82);
    ctx.textAlign = "left";

    // Paddles
    ctx.fillStyle = pal.primary;
    ctx.fillRect(ARENA_X + 26, pongPlayerY - PONG_PH / 2, PONG_PW, PONG_PH);
    ctx.fillStyle = pal.cyan;
    ctx.fillRect(
      ARENA_X + ARENA_W - 26 - PONG_PW,
      pongCpuY - PONG_PH / 2,
      PONG_PW,
      PONG_PH
    );

    // Ball
    ctx.fillStyle = pal.bright;
    ctx.beginPath();
    ctx.arc(pongBall.x, pongBall.y, pongBall.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // =========================================================================
  // GAME 4: CYBER INVADERS
  // =========================================================================
  type Alien = { x: number; y: number; row: number; alive: boolean };
  type Bullet = { x: number; y: number; vy: number; fromPlayer: boolean };
  type Shield = { x: number; y: number; w: number; h: number; hp: number };

  let shipX = ARENA_X + ARENA_W / 2;
  const SHIP_Y = ARENA_Y + ARENA_H - 32;
  let fireCooldown = 0;
  let aliens: Alien[] = [];
  let alienDir = 1;
  let alienShootTimer = 0.8;
  let bullets: Bullet[] = [];
  let shields: Shield[] = [];

  function buildInvaderWave(lvl: number) {
    aliens = [];
    const rows = 4;
    const cols = 9;
    const spacingX = 58;
    const spacingY = 40;
    const startX = ARENA_X + (ARENA_W - (cols - 1) * spacingX) / 2;
    const startY = ARENA_Y + 48;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        aliens.push({
          x: startX + c * spacingX,
          y: startY + r * spacingY + Math.min(28, (lvl - 1) * 8),
          row: r,
          alive: true,
        });
      }
    }
    alienDir = 1;
    bullets = [];
  }

  function buildShields() {
    shields = [];
    const count = 4;
    const sw = 68;
    const gap = (ARENA_W - count * sw) / (count + 1);
    for (let i = 0; i < count; i++) {
      shields.push({
        x: ARENA_X + gap + i * (sw + gap),
        y: SHIP_Y - 56,
        w: sw,
        h: 18,
        hp: 6,
      });
    }
  }

  function initInvaders() {
    score = 0;
    level = 1;
    lives = 3;
    paused = false;
    gameOver = false;
    statusBanner = "";
    highScore = getHighScore("invaders");
    sparks = [];
    shipX = ARENA_X + ARENA_W / 2;
    fireCooldown = 0;
    alienShootTimer = 0.9;
    buildShields();
    buildInvaderWave(level);
  }

  function updateInvaders(dt: number) {
    const moveSpeed = 380;
    if (keys.has("ArrowLeft") || keys.has("KeyA")) shipX -= moveSpeed * dt;
    if (keys.has("ArrowRight") || keys.has("KeyD")) shipX += moveSpeed * dt;
    shipX = Math.max(ARENA_X + 26, Math.min(ARENA_X + ARENA_W - 26, shipX));

    fireCooldown = Math.max(0, fireCooldown - dt);
    if (
      (keys.has("Space") || keys.has("ArrowUp") || keys.has("KeyW")) &&
      fireCooldown <= 0
    ) {
      bullets.push({ x: shipX, y: SHIP_Y - 14, vy: -520, fromPlayer: true });
      fireCooldown = 0.28;
      playLaser();
    }

    const aliveAliens = aliens.filter((a) => a.alive);
    if (aliveAliens.length === 0) {
      level += 1;
      score += 150;
      highScore = saveHighScore("invaders", score);
      buildInvaderWave(level);
      playBonus();
      return;
    }

    // Aliens march faster as fewer remain
    const speed =
      (42 + (level - 1) * 14) * (1 + (36 - aliveAliens.length) * 0.045);
    let hitEdge = false;
    for (const a of aliveAliens) {
      a.x += alienDir * speed * dt;
      if (a.x < ARENA_X + 28 || a.x > ARENA_X + ARENA_W - 28) {
        hitEdge = true;
      }
    }
    if (hitEdge) {
      alienDir = -alienDir;
      for (const a of aliveAliens) {
        a.y += 18;
        if (a.y >= SHIP_Y - 22) {
          gameOver = true;
          statusBanner = "MAINFRAME BREACHED";
          highScore = saveHighScore("invaders", score);
          playGameOver();
          return;
        }
      }
    }

    // Enemy plasma fire
    alienShootTimer -= dt;
    if (alienShootTimer <= 0 && aliveAliens.length > 0) {
      const shooter =
        aliveAliens[Math.floor(Math.random() * aliveAliens.length)];
      bullets.push({
        x: shooter.x,
        y: shooter.y + 14,
        vy: 230 + level * 22,
        fromPlayer: false,
      });
      alienShootTimer = Math.max(0.32, 0.95 - level * 0.08);
    }

    // Update bullets & collisions
    for (let i = bullets.length - 1; i >= 0; i--) {
      const b = bullets[i];
      b.y += b.vy * dt;

      if (b.y < ARENA_Y || b.y > ARENA_Y + ARENA_H) {
        bullets.splice(i, 1);
        continue;
      }

      // Shield hit
      let hitShield = false;
      for (const sh of shields) {
        if (
          sh.hp > 0 &&
          b.x >= sh.x &&
          b.x <= sh.x + sh.w &&
          b.y >= sh.y &&
          b.y <= sh.y + sh.h
        ) {
          sh.hp -= 1;
          spawnSparks(b.x, b.y, palette().primary, 6, 100);
          bullets.splice(i, 1);
          hitShield = true;
          break;
        }
      }
      if (hitShield) continue;

      if (b.fromPlayer) {
        for (const a of aliveAliens) {
          if (Math.abs(b.x - a.x) < 18 && Math.abs(b.y - a.y) < 14) {
            a.alive = false;
            bullets.splice(i, 1);
            score += (4 - a.row) * 15;
            highScore = saveHighScore("invaders", score);
            spawnSparks(
              a.x,
              a.y,
              a.row === 0 ? palette().amber : palette().cyan,
              14,
              180
            );
            playExplosion();
            break;
          }
        }
      } else {
        if (Math.abs(b.x - shipX) < 20 && Math.abs(b.y - SHIP_Y) < 14) {
          bullets.splice(i, 1);
          lives -= 1;
          spawnSparks(shipX, SHIP_Y, palette().danger, 18, 210);
          if (lives <= 0) {
            gameOver = true;
            statusBanner = "DEFENSE CANNON DESTROYED";
            highScore = saveHighScore("invaders", score);
            playGameOver();
          } else {
            playExplosion();
          }
        }
      }
    }
  }

  function renderInvaders(t: number) {
    const pal = palette();
    const frame = Math.floor(t * 3.5) % 2;

    // Shields
    for (const sh of shields) {
      if (sh.hp <= 0) continue;
      ctx.globalAlpha = 0.35 + (sh.hp / 6) * 0.65;
      ctx.fillStyle = pal.primary;
      ctx.fillRect(sh.x, sh.y, sh.w, sh.h);
      ctx.globalAlpha = 1;
    }

    // Pixel-art alien bugs
    for (const a of aliens) {
      if (!a.alive) continue;
      ctx.fillStyle =
        a.row === 0 ? pal.amber : a.row === 1 ? pal.cyan : pal.primary;
      const x = Math.round(a.x);
      const y = Math.round(a.y);
      // Body
      ctx.fillRect(x - 12, y - 6, 24, 10);
      ctx.fillRect(x - 8, y - 10, 16, 4);
      // Eyes
      ctx.fillStyle = pal.bg;
      ctx.fillRect(x - 6, y - 4, 4, 4);
      ctx.fillRect(x + 2, y - 4, 4, 4);
      // Animated legs
      ctx.fillStyle =
        a.row === 0 ? pal.amber : a.row === 1 ? pal.cyan : pal.primary;
      if (frame === 0) {
        ctx.fillRect(x - 14, y + 4, 5, 5);
        ctx.fillRect(x + 9, y + 4, 5, 5);
      } else {
        ctx.fillRect(x - 9, y + 4, 5, 5);
        ctx.fillRect(x + 4, y + 4, 5, 5);
      }
    }

    // Player laser cannon
    ctx.fillStyle = pal.bright;
    ctx.fillRect(shipX - 18, SHIP_Y, 36, 10);
    ctx.fillRect(shipX - 10, SHIP_Y - 6, 20, 6);
    ctx.fillStyle = pal.cyan;
    ctx.fillRect(shipX - 3, SHIP_Y - 12, 6, 8);

    // Lasers & plasma
    for (const b of bullets) {
      ctx.fillStyle = b.fromPlayer ? pal.cyan : pal.danger;
      ctx.fillRect(b.x - 2, b.y - 7, 4, 14);
    }
  }

  // =========================================================================
  // SHARED CHROME, OVERLAYS & LIFECYCLE
  // =========================================================================
  function renderFrame(t: number) {
    if (!activeGame) return;
    const pal = palette();
    const audio = getAudioState();

    // Background & Arena
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    ctx.fillStyle = pal.arenaBg;
    ctx.fillRect(ARENA_X, ARENA_Y, ARENA_W, ARENA_H);
    ctx.strokeStyle = pal.primary;
    ctx.lineWidth = 2;
    ctx.strokeRect(ARENA_X, ARENA_Y, ARENA_W, ARENA_H);

    // Top HUD Bar
    ctx.font = '700 16px "Share Tech Mono", monospace';
    ctx.fillStyle = pal.primary;
    ctx.fillText(`PS-ARCADE // ${activeGame.toUpperCase()}`, ARENA_X, 34);

    ctx.textAlign = "center";
    ctx.fillStyle = pal.bright;
    ctx.fillText(
      `SCORE ${String(score).padStart(4, "0")}   HI ${String(highScore).padStart(
        4,
        "0"
      )}`,
      CANVAS_W / 2,
      34
    );

    ctx.textAlign = "right";
    const rightMeta =
      activeGame === "pong"
        ? `FIRST TO 7`
        : activeGame === "snake"
        ? `SPD ${level}`
        : `LVL ${level}  ♥${lives}`;
    const spkMeta =
      audio.muted || audio.volume === 0 ? "SPK:MUTE" : `SPK:${audio.volume}%`;
    ctx.fillStyle = pal.cyan;
    ctx.fillText(`${rightMeta}  [${spkMeta}]`, ARENA_X + ARENA_W, 34);
    ctx.textAlign = "left";

    // Render active game playfield
    if (activeGame === "snake") renderSnake(t);
    else if (activeGame === "bricks") renderBricks();
    else if (activeGame === "pong") renderPong();
    else if (activeGame === "invaders") renderInvaders(t);

    drawSparks();

    // Bottom Controls Footer
    ctx.font = '600 13px "Share Tech Mono", monospace';
    ctx.fillStyle = pal.muted;
    ctx.textAlign = "center";
    const ctrlHint =
      activeGame === "snake"
        ? "ARROWS / WASD: MOVE  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT"
        : activeGame === "bricks"
        ? "←/→ or A/D: PADDLE  ·  SPACE: LAUNCH  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT"
        : activeGame === "pong"
        ? "↑/↓ or W/S: PADDLE  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT"
        : "←/→ or A/D: MOVE  ·  SPACE: FIRE  ·  P: PAUSE  ·  R: RESTART  ·  ESC/Q: EXIT";
    ctx.fillText(ctrlHint, CANVAS_W / 2, 556);
    ctx.textAlign = "left";

    // Pause or Game Over Overlay
    if (paused || gameOver) {
      ctx.fillStyle = pal.overlay;
      ctx.fillRect(ARENA_X + 2, ARENA_Y + 2, ARENA_W - 4, ARENA_H - 4);

      ctx.textAlign = "center";
      ctx.font = '800 32px "Orbitron", "Share Tech Mono", monospace';
      ctx.fillStyle = gameOver ? pal.amber : pal.cyan;
      ctx.fillText(
        gameOver ? statusBanner || "GAME OVER" : "PAUSED",
        CANVAS_W / 2,
        CANVAS_H / 2 - 22
      );

      ctx.font = '600 18px "Share Tech Mono", monospace';
      ctx.fillStyle = pal.primary;
      ctx.fillText(
        `FINAL SCORE: ${score}   ·   BEST: ${highScore}`,
        CANVAS_W / 2,
        CANVAS_H / 2 + 16
      );

      ctx.font = '600 15px "Share Tech Mono", monospace';
      ctx.fillStyle = pal.bright;
      ctx.fillText(
        gameOver
          ? "PRESS [SPACE] OR [R] TO PLAY AGAIN   ·   [ESC] TO RETURN"
          : "PRESS [P] OR [SPACE] TO RESUME   ·   [ESC] TO EXIT",
        CANVAS_W / 2,
        CANVAS_H / 2 + 56
      );
      ctx.textAlign = "left";
    }

    texture.needsUpdate = true;
  }

  function start(game: GameId) {
    activeGame = game;
    keys.clear();
    if (game === "snake") initSnake();
    else if (game === "bricks") initBricks();
    else if (game === "pong") initPong();
    else if (game === "invaders") initInvaders();

    terminalRootGroup.visible = false;
    gamePlane.visible = true;
    document.documentElement.dataset.gameActive = "true";

    const textarea = document.getElementById("textarea");
    if (
      textarea instanceof HTMLInputElement ||
      textarea instanceof HTMLTextAreaElement
    ) {
      textarea.blur();
    }

    playGameStart();
    renderFrame(0);
  }

  function stop() {
    if (!activeGame) return;
    activeGame = null;
    paused = false;
    gameOver = false;
    keys.clear();
    gamePlane.visible = false;
    terminalRootGroup.visible = true;
    document.documentElement.dataset.gameActive = "false";
  }

  // Keyboard listener for all arcade games
  window.addEventListener("keydown", (e) => {
    if (!activeGame) return;

    if (
      [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "Space",
      ].includes(e.code)
    ) {
      e.preventDefault();
    }

    if (e.key === "Escape" || e.key === "q" || e.key === "Q") {
      e.preventDefault();
      stop();
      return;
    }

    if (e.key === "r" || e.key === "R") {
      e.preventDefault();
      start(activeGame);
      return;
    }

    if (e.key === "p" || e.key === "P") {
      if (!gameOver) paused = !paused;
      return;
    }

    if (gameOver && e.code === "Space") {
      start(activeGame);
      return;
    }

    if (paused && e.code === "Space") {
      paused = false;
      return;
    }

    keys.add(e.code);

    if (activeGame === "snake" && !paused && !gameOver) {
      if (e.code === "ArrowUp" || e.code === "KeyW") queueSnakeDir(0, -1);
      else if (e.code === "ArrowDown" || e.code === "KeyS") queueSnakeDir(0, 1);
      else if (e.code === "ArrowLeft" || e.code === "KeyA") queueSnakeDir(-1, 0);
      else if (e.code === "ArrowRight" || e.code === "KeyD") queueSnakeDir(1, 0);
    }
  });

  window.addEventListener("keyup", (e) => {
    keys.delete(e.code);
  });

  // Touch / On-screen Mobile Arcade Gamepad support
  window.addEventListener("crt-game-input", (ev: Event) => {
    if (!activeGame) return;
    const detail = (ev as CustomEvent<{ code: string; pressed: boolean }>).detail;
    if (!detail) return;
    const { code, pressed } = detail;

    if (!pressed) {
      keys.delete(code);
      return;
    }

    if (code === "Escape") {
      stop();
      return;
    }
    if (code === "KeyR") {
      start(activeGame);
      return;
    }
    if (code === "KeyP") {
      if (!gameOver) paused = !paused;
      return;
    }
    if (code === "Space" && gameOver) {
      start(activeGame);
      return;
    }
    if (code === "Space" && paused) {
      paused = false;
      return;
    }

    keys.add(code);

    if (activeGame === "snake" && !paused && !gameOver) {
      if (code === "ArrowUp") queueSnakeDir(0, -1);
      else if (code === "ArrowDown") queueSnakeDir(0, 1);
      else if (code === "ArrowLeft") queueSnakeDir(-1, 0);
      else if (code === "ArrowRight") queueSnakeDir(1, 0);
    }
  });

  // Listen to terminal game launch/stop events
  window.addEventListener("crt-game-command", (ev: Event) => {
    const detail = (ev as CustomEvent<GameCommandDetail>).detail;
    if (!detail) return;
    if (detail.action === "start") start(detail.game);
    else if (detail.action === "stop") stop();
  });

  function setTheme(theme: ThemeMode) {
    currentTheme = theme;
    if (activeGame) renderFrame(0);
  }

  function tick(deltaTime: number, elapsedTime: number) {
    if (!activeGame) return;
    const dt = Math.min(0.04, Math.max(0, deltaTime));

    if (!paused && !gameOver) {
      if (activeGame === "snake") updateSnake(dt);
      else if (activeGame === "bricks") updateBricks(dt);
      else if (activeGame === "pong") updatePong(dt);
      else if (activeGame === "invaders") updateInvaders(dt);
    }

    updateSparks(dt);
    renderFrame(elapsedTime);
  }

  return {
    start,
    stop,
    isActive: () => activeGame !== null,
    setTheme,
    tick,
  };
}
