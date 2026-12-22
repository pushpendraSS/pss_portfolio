import { FileSystemType } from "../fileSystemBash";
import { GameCommandDetail, GameId } from "../../webgl/screen/gameEngine";

export function dispatchGameCommand(detail: GameCommandDetail) {
  window.dispatchEvent(
    new CustomEvent<GameCommandDetail>("crt-game-command", { detail })
  );
}

const GAME_CATALOG: { id: GameId; name: string; desc: string }[] = [
  { id: "snake", name: "snake", desc: "classic phosphor grid snake" },
  { id: "bricks", name: "bricks", desc: "arcade brick breaker (breakout)" },
  { id: "pong", name: "pong", desc: "1vCPU mainframe pong" },
  { id: "invaders", name: "invaders", desc: "retro cyber space invaders" },
];

export function resolveGameId(raw?: string): GameId | null {
  if (!raw) return null;
  const k = raw.toLowerCase();
  if (k === "snake") return "snake";
  if (k === "bricks" || k === "brick" || k === "breakout") return "bricks";
  if (k === "pong") return "pong";
  if (k === "invaders" || k === "space" || k === "shooter") return "invaders";
  return null;
}

export function launchGameApp(
  gameId: GameId,
  label: string,
  short: string
) {
  return (print: (s: string, md?: boolean) => void, _path: FileSystemType) => {
    const docs = { name: label, short, long: "" };
    const app = (_args: string[], options: string[]) => {
      if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
        print(`\n${label} - ${short}\nControls: Arrows/WASD, Space, P pause, R restart, Esc/Q exit`);
        return;
      }
      print(`\nBooting PS-ARCADE :: ${label.toUpperCase()}...`);
      window.setTimeout(() => {
        dispatchGameCommand({ action: "start", game: gameId });
      }, 120);
    };
    return { docs, app };
  };
}

export default function games(
  print: (s: string, md?: boolean) => void,
  _path: FileSystemType
) {
  const docs = {
    name: "games",
    short: "list & launch CRT arcade games",
    long: "",
  };

  const app = (args: string[], options: string[]) => {
    if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
      print(`\ngames [name] - list or launch CRT arcade games`);
      return;
    }

    const requested = resolveGameId(args[0]);
    if (requested) {
      print(`\nBooting PS-ARCADE :: ${requested.toUpperCase()}...`);
      window.setTimeout(() => {
        dispatchGameCommand({ action: "start", game: requested });
      }, 120);
      return;
    }

    if (args[0]) {
      print(
        `\nUnknown game: ${args[0]}\nAvailable: snake, bricks, pong, invaders`
      );
      return;
    }

    const lines = [
      "",
      "PS-ARCADE // Built-in CRT Games:",
      ...GAME_CATALOG.map((g) => `  ${g.name.padEnd(10)} - ${g.desc}`),
      "",
      "Type a game name (e.g. 'snake' or 'bricks') to play!",
    ];
    print(lines.join("\n"));
  };

  return { docs, app };
}
