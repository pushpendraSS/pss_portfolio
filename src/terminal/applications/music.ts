import { FileSystemType } from "../fileSystemBash";
import {
  adjustBass,
  adjustTreble,
  getAudioState,
  MUSIC_TRACKS,
  nextTrack,
  prevTrack,
  resetEq,
  setBass,
  setTreble,
  startMusic,
  stopMusic,
  toggleMusic,
} from "../../audio";

function fmtDb(db: number): string {
  return `${db > 0 ? "+" : ""}${db}dB`;
}

export function musicApp(
  print: (s: string, md?: boolean) => void,
  _path: FileSystemType
) {
  const docs = {
    name: "music",
    short: "play built-in synth music (with bass/treble EQ)",
    long: "",
  };

  const app = (args: string[], options: string[]) => {
    if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
      print(
        [
          "",
          "music [play|stop|next|prev|list|<track>]",
          "Tracks: synthwave, lofi, arcade, space",
          "Tip: use 'bass', 'treble', or 'eq' to tune sound.",
        ].join("\n")
      );
      return;
    }

    const arg = args[0]?.toLowerCase();

    if (
      arg === "list" ||
      options.includes("-l") ||
      options.includes("-list")
    ) {
      const lines = ["", "PS-AUDIO Synth Tracks:"];
      for (const t of MUSIC_TRACKS) {
        lines.push(`  music ${t.id.padEnd(10)} - ${t.name} (${t.genre})`);
      }
      print(lines.join("\n"));
      return;
    }

    if (arg === "stop" || arg === "pause" || arg === "off") {
      stopMusic();
      print("\nSynth music paused.");
      return;
    }

    if (arg === "next") {
      const t = nextTrack();
      print(`\nNow playing: ${t.name} (${t.genre})`);
      return;
    }

    if (arg === "prev" || arg === "back") {
      const t = prevTrack();
      print(`\nNow playing: ${t.name} (${t.genre})`);
      return;
    }

    if (arg === "play" || arg === "on") {
      const t = startMusic();
      print(`\nNow playing: ${t.name} (${t.genre})`);
      return;
    }

    if (arg) {
      const match = MUSIC_TRACKS.find((t) => t.id === arg);
      if (!match) {
        print(
          `\nUnknown track: ${arg}\nAvailable: ${MUSIC_TRACKS.map((t) => t.id).join(", ")}`
        );
        return;
      }
      const t = startMusic(match.id);
      print(`\nNow playing: ${t.name} (${t.genre})`);
      return;
    }

    const playing = toggleMusic();
    const state = getAudioState();
    print(
      playing
        ? `\nNow playing: ${state.track.name} (${state.track.genre})\nEQ: BASS ${fmtDb(state.bass)} | TREBLE ${fmtDb(state.treble)}`
        : "\nSynth music paused."
    );
  };

  return { docs, app };
}

function extractEqArg(args: string[], options: string[]): string | undefined {
  if (args[0]) return args[0].toLowerCase();
  // Negative dB values like `-6` or bare `-` get parsed into options by splitArgs
  const numericOpt = options.find((o) => /^-\d+(?:db)?$/i.test(o));
  if (numericOpt) return numericOpt.toLowerCase();
  if (options.includes("-")) return "-";
  return undefined;
}

export function bassApp(
  print: (s: string, md?: boolean) => void,
  _path: FileSystemType
) {
  const docs = {
    name: "bass",
    short: "adjust speaker bass EQ (-12 to +12 dB)",
    long: "",
  };

  const app = (args: string[], options: string[]) => {
    if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
      print("\nbass [-12..12 | + | - | flat] - adjust low-shelf bass EQ");
      return;
    }

    const token = extractEqArg(args, options);
    if (!token) {
      print(`\nBass EQ: ${fmtDb(getAudioState().bass)} (-12..+12 dB)`);
      return;
    }
    if (token === "+" || token === "up") {
      print(`\nBass EQ: ${fmtDb(adjustBass(2))}`);
      return;
    }
    if (token === "-" || token === "down") {
      print(`\nBass EQ: ${fmtDb(adjustBass(-2))}`);
      return;
    }
    if (token === "flat" || token === "reset") {
      print(`\nBass EQ: ${fmtDb(setBass(0))}`);
      return;
    }
    const n = parseInt(token.replace(/db$/i, ""), 10);
    if (!Number.isNaN(n)) {
      print(`\nBass EQ set to ${fmtDb(setBass(n))}`);
      return;
    }
    print("\nUsage: bass [-12..12 | + | - | flat]");
  };

  return { docs, app };
}

export function trebleApp(
  print: (s: string, md?: boolean) => void,
  _path: FileSystemType
) {
  const docs = {
    name: "treble",
    short: "adjust speaker treble EQ (-12 to +12 dB)",
    long: "",
  };

  const app = (args: string[], options: string[]) => {
    if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
      print("\ntreble [-12..12 | + | - | flat] - adjust high-shelf treble EQ");
      return;
    }

    const token = extractEqArg(args, options);
    if (!token) {
      print(`\nTreble EQ: ${fmtDb(getAudioState().treble)} (-12..+12 dB)`);
      return;
    }
    if (token === "+" || token === "up") {
      print(`\nTreble EQ: ${fmtDb(adjustTreble(2))}`);
      return;
    }
    if (token === "-" || token === "down") {
      print(`\nTreble EQ: ${fmtDb(adjustTreble(-2))}`);
      return;
    }
    if (token === "flat" || token === "reset") {
      print(`\nTreble EQ: ${fmtDb(setTreble(0))}`);
      return;
    }
    const n = parseInt(token.replace(/db$/i, ""), 10);
    if (!Number.isNaN(n)) {
      print(`\nTreble EQ set to ${fmtDb(setTreble(n))}`);
      return;
    }
    print("\nUsage: treble [-12..12 | + | - | flat]");
  };

  return { docs, app };
}

export function eqApp(
  print: (s: string, md?: boolean) => void,
  _path: FileSystemType
) {
  const docs = {
    name: "eq",
    short: "show or toggle Bass/Treble EQ audio deck",
    long: "",
  };

  const app = (args: string[], options: string[]) => {
    if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
      print("\neq [open|close|flat] - show or control Bass/Treble EQ deck");
      return;
    }

    const arg = args[0]?.toLowerCase();
    if (arg === "flat" || arg === "reset") {
      resetEq();
      print("\nEQ reset to FLAT (BASS 0dB | TREBLE 0dB).");
      return;
    }
    if (arg === "open" || arg === "show") {
      window.dispatchEvent(
        new CustomEvent("crt-eq-toggle", { detail: { open: true } })
      );
      print("\nOpened PS-AUDIO EQ deck.");
      return;
    }
    if (arg === "close" || arg === "hide") {
      window.dispatchEvent(
        new CustomEvent("crt-eq-toggle", { detail: { open: false } })
      );
      print("\nClosed PS-AUDIO EQ deck.");
      return;
    }

    const s = getAudioState();
    window.dispatchEvent(new CustomEvent("crt-eq-toggle", { detail: { open: true } }));
    print(
      [
        "",
        `PS-AUDIO EQ // ${s.musicPlaying ? `PLAYING ${s.track.name}` : "PAUSED"}`,
        `  VOL:    ${s.muted ? "MUTED" : `${s.volume}%`}`,
        `  BASS:   ${fmtDb(s.bass)}`,
        `  TREBLE: ${fmtDb(s.treble)}`,
      ].join("\n")
    );
  };

  return { docs, app };
}
