import * as THREE from "three";
import { mergeBufferGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export type SupercomputerRig = {
  group: THREE.Group;
  screenMesh: THREE.Mesh;
  powerBtnMesh: THREE.Mesh;
  screenLight: THREE.PointLight;
  tick: (elapsedTime: number, powerLevel: number) => void;
};

/**
 * Procedurally constructs a dark industrial supercomputer mainframe terminal
 * (angled curved CRT display, flanking rack telemetry bays with animated LEDs
 * and throughput bars, cooling louvers, grab handles, mechanical keyboard deck,
 * and server-room holographic grid base).
 *
 * Orientation: front faces -Z (toward camera at z = -2.5 looking at origin).
 */
export function buildSupercomputer(
  screenMaterial: THREE.Material,
  envMap: THREE.CubeTexture
): SupercomputerRig {
  const group = new THREE.Group();

  // Shared PBR Materials
  const chassisMat = new THREE.MeshStandardMaterial({
    color: 0x151d1a,
    metalness: 0.65,
    roughness: 0.38,
    envMap,
    envMapIntensity: 0.9,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0b100e,
    metalness: 0.5,
    roughness: 0.55,
    envMap,
    envMapIntensity: 0.5,
  });

  const brushedMetalMat = new THREE.MeshStandardMaterial({
    color: 0x26342f,
    metalness: 0.85,
    roughness: 0.28,
    envMap,
    envMapIntensity: 1.1,
  });

  const keycapMat = new THREE.MeshStandardMaterial({
    color: 0x1b2421,
    metalness: 0.35,
    roughness: 0.5,
    envMap,
    envMapIntensity: 0.6,
  });

  const phosphorEmissive = new THREE.MeshBasicMaterial({ color: 0x33ff66 });
  const dimPhosphorMat = new THREE.MeshBasicMaterial({ color: 0x0d5c2b });
  const cyanEmissive = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
  const amberEmissive = new THREE.MeshBasicMaterial({ color: 0xffb000 });

  // ---------------------------------------------------------------------------
  // 1. CURVED 4:3 CRT SCREEN MESH (centered at origin, facing -Z)
  // ---------------------------------------------------------------------------
  const screenW = 2.12;
  const screenH = 1.6;
  const screenGeo = new THREE.PlaneBufferGeometry(screenW, screenH, 24, 18);
  const posAttr = screenGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i) / (screenW * 0.5); // -1..1
    const y = posAttr.getY(i) / (screenH * 0.5); // -1..1
    // Gentle spherical CRT bulge along +Z local (becomes -Z world after PI rot)
    const bulge = Math.max(0, 1 - (x * x * 0.45 + y * y * 0.45)) * 0.065;
    posAttr.setZ(i, bulge);
  }
  screenGeo.computeVertexNormals();

  const screenMesh = new THREE.Mesh(screenGeo, screenMaterial);
  screenMesh.rotation.y = Math.PI; // Faces -Z with correct non-mirrored UVs
  screenMesh.position.set(0, 0, 0.02);
  group.add(screenMesh);

  // ---------------------------------------------------------------------------
  // 2. MAIN CRT HOUSING, RECESSED BEZEL & COOLING FINS
  // ---------------------------------------------------------------------------
  const bezelGroup = new THREE.Group();
  const bezelDepth = 0.24;
  const bezelThick = 0.14;
  const outerW = screenW + bezelThick * 2;
  const outerH = screenH + bezelThick * 2;

  // Top, Bottom, Left, Right recessed bezel bars
  const topBar = new THREE.Mesh(
    new THREE.BoxBufferGeometry(outerW, bezelThick, bezelDepth),
    chassisMat
  );
  topBar.position.set(0, screenH / 2 + bezelThick / 2, 0.04);
  bezelGroup.add(topBar);

  const botBar = new THREE.Mesh(
    new THREE.BoxBufferGeometry(outerW, bezelThick + 0.06, bezelDepth),
    chassisMat
  );
  botBar.position.set(0, -screenH / 2 - (bezelThick + 0.06) / 2, 0.04);
  bezelGroup.add(botBar);

  const leftBar = new THREE.Mesh(
    new THREE.BoxBufferGeometry(bezelThick, outerH + 0.06, bezelDepth),
    chassisMat
  );
  leftBar.position.set(screenW / 2 + bezelThick / 2, -0.03, 0.04);
  bezelGroup.add(leftBar);

  const rightBar = new THREE.Mesh(
    new THREE.BoxBufferGeometry(bezelThick, outerH + 0.06, bezelDepth),
    chassisMat
  );
  rightBar.position.set(-screenW / 2 - bezelThick / 2, -0.03, 0.04);
  bezelGroup.add(rightBar);

  // Inner dark shadow mask frame around glass
  const maskDepth = 0.12;
  const maskThick = 0.035;
  const maskTop = new THREE.Mesh(
    new THREE.BoxBufferGeometry(screenW + 0.05, maskThick, maskDepth),
    darkTrimMat
  );
  maskTop.position.set(0, screenH / 2 + 0.015, 0.02);
  bezelGroup.add(maskTop);

  const maskBot = maskTop.clone();
  maskBot.position.y = -screenH / 2 - 0.015;
  bezelGroup.add(maskBot);

  const maskLeft = new THREE.Mesh(
    new THREE.BoxBufferGeometry(maskThick, screenH + 0.06, maskDepth),
    darkTrimMat
  );
  maskLeft.position.set(screenW / 2 + 0.015, 0, 0.02);
  bezelGroup.add(maskLeft);

  const maskRight = maskLeft.clone();
  maskRight.position.x = -screenW / 2 - 0.015;
  bezelGroup.add(maskRight);

  // Thin glowing phosphor hairline accent on lower bezel
  const accentStrip = new THREE.Mesh(
    new THREE.BoxBufferGeometry(screenW * 0.72, 0.012, 0.01),
    phosphorEmissive
  );
  accentStrip.position.set(0.18, -screenH / 2 - 0.11, -0.085);
  bezelGroup.add(accentStrip);

  // Power button + power LED on bottom-right bezel (from viewer: -X is right)
  const powerBtn = new THREE.Mesh(
    new THREE.BoxBufferGeometry(0.15, 0.072, 0.055),
    brushedMetalMat
  );
  powerBtn.name = "PowerButton";
  powerBtn.position.set(-screenW / 2 + 0.14, -screenH / 2 - 0.11, -0.085);
  bezelGroup.add(powerBtn);

  const powerLedMat = new THREE.MeshBasicMaterial({ color: 0x33ff66 });
  const powerLed = new THREE.Mesh(
    new THREE.BoxBufferGeometry(0.036, 0.036, 0.025),
    powerLedMat
  );
  powerLed.position.set(-screenW / 2 + 0.28, -screenH / 2 - 0.11, -0.088);
  bezelGroup.add(powerLed);

  // Rear CRT casing (main body + tapered rear cathode housing)
  const mainBody = new THREE.Mesh(
    new THREE.BoxBufferGeometry(outerW + 0.04, outerH + 0.08, 0.9),
    chassisMat
  );
  mainBody.position.set(0, -0.02, 0.61);
  bezelGroup.add(mainBody);

  const rearTube = new THREE.Mesh(
    new THREE.BoxBufferGeometry(outerW * 0.74, outerH * 0.72, 0.65),
    darkTrimMat
  );
  rearTube.position.set(0, 0.02, 1.32);
  bezelGroup.add(rearTube);

  // Top cooling heat-sink louvers (merged for efficiency)
  const finGeos: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 12; i++) {
    const fin = new THREE.BoxBufferGeometry(0.04, 0.06, 0.68);
    fin.translate(-0.92 + i * 0.168, outerH / 2 + 0.05, 0.62);
    finGeos.push(fin);
  }
  const finsMesh = new THREE.Mesh(
    mergeBufferGeometries(finGeos),
    brushedMetalMat
  );
  bezelGroup.add(finsMesh);

  // Heavy industrial rackmount side handles (left & right of monitor)
  for (const side of [-1, 1]) {
    const hx = side * (outerW / 2 + 0.08);
    const bar = new THREE.Mesh(
      new THREE.BoxBufferGeometry(0.04, 0.92, 0.05),
      brushedMetalMat
    );
    bar.position.set(hx, 0, -0.06);
    bezelGroup.add(bar);

    for (const endY of [-0.44, 0.44]) {
      const mount = new THREE.Mesh(
        new THREE.BoxBufferGeometry(0.1, 0.06, 0.14),
        brushedMetalMat
      );
      mount.position.set(hx - side * 0.04, endY, 0.0);
      bezelGroup.add(mount);
    }
  }

  group.add(bezelGroup);

  // ---------------------------------------------------------------------------
  // 3. FLANKING SUPERCOMPUTER TELEMETRY WINGS (Left & Right Rack Modules)
  // ---------------------------------------------------------------------------
  const blinkingLeds: {
    mesh: THREE.Mesh;
    phase: number;
    speed: number;
    baseColor: THREE.Color;
  }[] = [];

  // LEFT WING (from viewer's perspective, +X is left!) — Mainframe LED Array & Tape Reels
  const leftWing = new THREE.Group();
  leftWing.position.set(outerW / 2 + 0.62, -0.06, 0.36);
  leftWing.rotation.y = -0.28; // Angled slightly toward operator

  const wingBox = new THREE.Mesh(
    new THREE.BoxBufferGeometry(0.86, 1.88, 0.78),
    chassisMat
  );
  leftWing.add(wingBox);

  const wingFace = new THREE.Mesh(
    new THREE.BoxBufferGeometry(0.74, 1.72, 0.04),
    darkTrimMat
  );
  wingFace.position.z = -0.39;
  leftWing.add(wingFace);

  // Dual magnetic tape / core-storage drive reels on top half of left wing
  const reels: THREE.Group[] = [];
  for (const rx of [-0.17, 0.17]) {
    const reelGroup = new THREE.Group();
    reelGroup.position.set(rx, 0.42, -0.43);

    const outerRing = new THREE.Mesh(
      new THREE.TorusBufferGeometry(0.13, 0.022, 8, 24),
      brushedMetalMat
    );
    reelGroup.add(outerRing);

    const hub = new THREE.Mesh(
      new THREE.CylinderBufferGeometry(0.045, 0.045, 0.03, 12),
      phosphorEmissive
    );
    hub.rotation.x = Math.PI / 2;
    reelGroup.add(hub);

    // 3 spokes so rotation is clearly visible
    for (let s = 0; s < 3; s++) {
      const spoke = new THREE.Mesh(
        new THREE.BoxBufferGeometry(0.018, 0.24, 0.015),
        brushedMetalMat
      );
      spoke.rotation.z = (s * Math.PI) / 3;
      reelGroup.add(spoke);
    }

    leftWing.add(reelGroup);
    reels.push(reelGroup);
  }

  // 4x6 Mainframe Status LED Matrix on lower half of left wing
  const ledGeo = new THREE.BoxBufferGeometry(0.055, 0.032, 0.025);
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 4; col++) {
      const isCyan = row === 0 && col < 2;
      const isAmber = row === 5 && col === 3;
      const baseColor = new THREE.Color(
        isCyan ? 0x00e5ff : isAmber ? 0xffb000 : 0x33ff66
      );
      const mat = new THREE.MeshBasicMaterial({ color: baseColor.clone() });
      const led = new THREE.Mesh(ledGeo, mat);
      led.position.set(-0.22 + col * 0.145, -0.04 - row * 0.115, -0.415);
      leftWing.add(led);

      blinkingLeds.push({
        mesh: led,
        phase: row * 1.37 + col * 2.13,
        speed: 1.5 + ((row * 3 + col) % 5) * 0.85,
        baseColor,
      });
    }
  }

  group.add(leftWing);

  // RIGHT WING (from viewer's perspective, -X is right!) — Live Throughput Bars & Switches
  const rightWing = new THREE.Group();
  rightWing.position.set(-(outerW / 2 + 0.62), -0.06, 0.36);
  rightWing.rotation.y = 0.28;

  const rightBox = new THREE.Mesh(
    new THREE.BoxBufferGeometry(0.86, 1.88, 0.78),
    chassisMat
  );
  rightWing.add(rightBox);

  const rightFace = new THREE.Mesh(
    new THREE.BoxBufferGeometry(0.74, 1.72, 0.04),
    darkTrimMat
  );
  rightFace.position.z = -0.39;
  rightWing.add(rightFace);

  // Recessed telemetry meter window on upper half
  const meterFrame = new THREE.Mesh(
    new THREE.BoxBufferGeometry(0.62, 0.68, 0.05),
    chassisMat
  );
  meterFrame.position.set(0, 0.38, -0.4);
  rightWing.add(meterFrame);

  const meterBg = new THREE.Mesh(
    new THREE.PlaneBufferGeometry(0.56, 0.6),
    new THREE.MeshBasicMaterial({ color: 0x030a06 })
  );
  meterBg.rotation.y = Math.PI;
  meterBg.position.set(0, 0.38, -0.428);
  rightWing.add(meterBg);

  // 8 animated vertical API throughput bars
  const meterBars: { mesh: THREE.Mesh; phase: number; speed: number }[] = [];
  const barGeo = new THREE.BoxBufferGeometry(0.042, 0.48, 0.015);
  for (let b = 0; b < 8; b++) {
    const barMat = b >= 6 ? cyanEmissive : phosphorEmissive;
    const bar = new THREE.Mesh(barGeo, barMat);
    bar.position.set(-0.22 + b * 0.063, 0.38, -0.435);
    rightWing.add(bar);
    meterBars.push({
      mesh: bar,
      phase: b * 0.85,
      speed: 2.2 + (b % 3) * 0.9,
    });
  }

  // Row of metallic toggle switches & status indicators on lower half
  const switchGeos: THREE.BufferGeometry[] = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 5; col++) {
      const base = new THREE.BoxBufferGeometry(0.075, 0.09, 0.04);
      base.translate(-0.22 + col * 0.11, -0.22 - row * 0.24, -0.41);
      switchGeos.push(base);

      const lever = new THREE.BoxBufferGeometry(0.025, 0.07, 0.06);
      lever.rotateX((row + col) % 2 === 0 ? 0.35 : -0.35);
      lever.translate(-0.22 + col * 0.11, -0.22 - row * 0.24, -0.445);
      switchGeos.push(lever);
    }
  }
  const switchesMesh = new THREE.Mesh(
    mergeBufferGeometries(switchGeos),
    brushedMetalMat
  );
  rightWing.add(switchesMesh);

  // Glowing horizontal status bar at bottom of right wing
  const rightAccent = new THREE.Mesh(
    new THREE.BoxBufferGeometry(0.56, 0.025, 0.02),
    amberEmissive
  );
  rightAccent.position.set(0, -0.72, -0.415);
  rightWing.add(rightAccent);

  group.add(rightWing);

  // ---------------------------------------------------------------------------
  // 4. LOWER MAINFRAME CONSOLE DECK & SCULPTED MECHANICAL KEYBOARD
  // ---------------------------------------------------------------------------
  const deckBase = new THREE.Mesh(
    new THREE.BoxBufferGeometry(3.85, 0.32, 1.95),
    chassisMat
  );
  deckBase.position.set(0, -1.18, 0.15);
  group.add(deckBase);

  // Glowing front under-lip strip across full console width
  const frontGlowStrip = new THREE.Mesh(
    new THREE.BoxBufferGeometry(3.6, 0.022, 0.02),
    dimPhosphorMat
  );
  frontGlowStrip.position.set(0, -1.24, -0.83);
  group.add(frontGlowStrip);

  // Tilted mechanical keyboard unit extending forward
  const kbGroup = new THREE.Group();
  kbGroup.position.set(0.15, -1.12, -0.95);
  kbGroup.rotation.x = 0.24; // Angled toward operator

  const kbBody = new THREE.Mesh(
    new THREE.BoxBufferGeometry(2.35, 0.14, 0.82),
    darkTrimMat
  );
  kbGroup.add(kbBody);

  // Merge mechanical keycaps into a single mesh for smooth 60 FPS
  const keyGeos: THREE.BufferGeometry[] = [];
  const rows = 5;
  const cols = 15;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Spacebar on bottom row
      if (r === rows - 1 && c >= 4 && c <= 10) {
        if (c === 4) {
          const spacebar = new THREE.BoxBufferGeometry(0.84, 0.055, 0.095);
          spacebar.translate(-0.98 + 7 * 0.14, 0.09, -0.26 + r * 0.13);
          keyGeos.push(spacebar);
        }
        continue;
      }
      const key = new THREE.BoxBufferGeometry(0.11, 0.055, 0.095);
      key.translate(-0.98 + c * 0.14, 0.09, -0.26 + r * 0.13);
      keyGeos.push(key);
    }
  }
  const keysMesh = new THREE.Mesh(mergeBufferGeometries(keyGeos), keycapMat);
  kbGroup.add(keysMesh);

  // Glowing phosphor Escape & Enter accent keys
  const escKey = new THREE.Mesh(
    new THREE.BoxBufferGeometry(0.115, 0.06, 0.098),
    amberEmissive
  );
  escKey.position.set(0.98, 0.092, -0.26);
  kbGroup.add(escKey);

  const enterKey = new THREE.Mesh(
    new THREE.BoxBufferGeometry(0.14, 0.06, 0.098),
    phosphorEmissive
  );
  enterKey.position.set(-0.98, 0.092, 0.0);
  kbGroup.add(enterKey);

  // Rotary control dial + trackball module to the right of keyboard (-X)
  const dialPad = new THREE.Mesh(
    new THREE.BoxBufferGeometry(0.55, 0.14, 0.82),
    chassisMat
  );
  dialPad.position.set(-1.55, 0, 0);
  kbGroup.add(dialPad);

  const trackball = new THREE.Mesh(
    new THREE.SphereBufferGeometry(0.13, 16, 16),
    brushedMetalMat
  );
  trackball.position.set(-1.55, 0.08, 0.08);
  kbGroup.add(trackball);

  const dialRing = new THREE.Mesh(
    new THREE.TorusBufferGeometry(0.14, 0.015, 8, 24),
    phosphorEmissive
  );
  dialRing.rotation.x = Math.PI / 2;
  dialRing.position.set(-1.55, 0.075, 0.08);
  kbGroup.add(dialRing);

  group.add(kbGroup);

  // ---------------------------------------------------------------------------
  // 5. SERVER-ROOM PEDESTAL & HOLOGRAPHIC PHOSPHOR FLOOR GRID
  // ---------------------------------------------------------------------------
  const pedestal = new THREE.Mesh(
    new THREE.BoxBufferGeometry(2.6, 0.55, 1.5),
    darkTrimMat
  );
  pedestal.position.set(0, -1.62, 0.25);
  group.add(pedestal);

  const floorGrid = new THREE.GridHelper(18, 28, 0x22cc55, 0x0b2e1a);
  floorGrid.position.set(0, -1.9, 0);
  group.add(floorGrid);

  // ---------------------------------------------------------------------------
  // 6. DYNAMIC CRT PHOSPHOR GLOW LIGHT
  // ---------------------------------------------------------------------------
  const screenLight = new THREE.PointLight(0x33ff66, 2.2, 6.5, 1.6);
  screenLight.position.set(0, 0.05, -0.85);
  group.add(screenLight);

  // ---------------------------------------------------------------------------
  // 7. ANIMATION TICK (LEDs, Throughput Bars, Spinning Tape Reels, CRT Power)
  // ---------------------------------------------------------------------------
  const dimColor = new THREE.Color(0x061a0e);
  const ledOnColor = new THREE.Color(0x33ff66);
  const ledStandbyHi = new THREE.Color(0xff3b30);
  const ledStandbyLo = new THREE.Color(0x5a100c);
  const tempColor = new THREE.Color();
  let reelAngle = 0;
  let lastElapsed = 0;

  const tick = (elapsedTime: number, powerLevel: number) => {
    const dt = Math.min(0.05, Math.max(0, elapsedTime - lastElapsed));
    lastElapsed = elapsedTime;
    const pwr = Math.max(0, Math.min(1, powerLevel));

    // Power button tactile depression + standby/active LED
    powerBtn.position.z = -0.085 + (1 - pwr) * 0.015;
    if (pwr > 0.35) {
      powerLedMat.color.copy(ledOnColor);
    } else {
      const pulse = 0.5 + 0.5 * Math.sin(elapsedTime * 2.4);
      powerLedMat.color.copy(ledStandbyLo).lerp(ledStandbyHi, pulse);
    }

    // Organic mainframe LED activity (dims down when monitor/console sleeps)
    for (const led of blinkingLeds) {
      const wave =
        Math.sin(elapsedTime * led.speed + led.phase) *
        Math.cos(elapsedTime * (led.speed * 0.43) + led.phase * 1.7);
      const active = wave > 0.15 && pwr > 0.2;
      const mat = led.mesh.material as THREE.MeshBasicMaterial;
      tempColor.copy(dimColor).lerp(active ? led.baseColor : dimColor, pwr);
      mat.color.copy(tempColor);
    }

    // Live API throughput equalizer bars (drop to baseline when powered off)
    for (const bar of meterBars) {
      const rawLevel =
        0.22 +
        0.78 *
          (0.5 +
            0.35 * Math.sin(elapsedTime * bar.speed + bar.phase) +
            0.15 * Math.cos(elapsedTime * bar.speed * 2.1 - bar.phase));
      const level = 0.06 + (rawLevel - 0.06) * pwr;
      bar.mesh.scale.y = level;
      bar.mesh.position.y = 0.14 + level * 0.24;
    }

    // Magnetic tape reels slow to a halt when powered off
    reelAngle += dt * (0.1 + 0.9 * pwr);
    reels[0].rotation.z = reelAngle * 0.55;
    reels[1].rotation.z = -reelAngle * 0.42;

    // Subtle CRT phosphor flicker scaled by power state
    screenLight.intensity =
      pwr *
      (1.45 +
        Math.sin(elapsedTime * 11.0) * 0.05 +
        Math.sin(elapsedTime * 3.7) * 0.08);
  };

  return { group, screenMesh, powerBtnMesh: powerBtn, screenLight, tick };
}
