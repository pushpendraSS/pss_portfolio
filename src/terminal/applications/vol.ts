import { FileSystemType } from "../fileSystemBash";
import {
  adjustVolume,
  getAudioState,
  setMuted,
  setVolume,
  toggleMute,
} from "../../audio";

export default function vol(
  print: (s: string, md?: boolean) => void,
  _path: FileSystemType
) {
  const docs = {
    name: "vol",
    short: "control stereo speaker volume (0-100)",
    long: "",
  };

  const app = (args: string[], options: string[]) => {
    if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
      print(
        "\nvol [0-100 | + | - | mute | unmute] - adjust CRT speaker volume"
      );
      return;
    }

    // Handle bare `-` option (`vol -`) which splitArgs puts into options
    const token =
      args[0]?.toLowerCase() ??
      (options.includes("-") || options.includes("-down") ? "-" : undefined);

    if (!token) {
      const s = getAudioState();
      const bars = Math.round((s.muted ? 0 : s.volume) / 10);
      const meter = "#".repeat(bars) + "-".repeat(10 - bars);
      print(
        `\nSpeaker Volume: [${meter}] ${s.muted ? "MUTED" : `${s.volume}%`}`
      );
      return;
    }

    if (token === "mute" || token === "off") {
      setMuted(true, false);
      print("\nSpeakers MUTED.");
      return;
    }

    if (token === "unmute" || token === "on") {
      setMuted(false, true);
      const s = getAudioState();
      print(`\nSpeakers UNMUTED (${s.volume}%).`);
      return;
    }

    if (token === "toggle") {
      const m = toggleMute(true);
      print(m ? "\nSpeakers MUTED." : `\nSpeakers UNMUTED (${getAudioState().volume}%).`);
      return;
    }

    if (token === "+" || token === "up") {
      const next = adjustVolume(10, true);
      print(`\nSpeaker Volume: ${next}%`);
      return;
    }

    if (token === "-" || token === "down") {
      const next = adjustVolume(-10, true);
      print(`\nSpeaker Volume: ${next}%`);
      return;
    }

    const numeric = parseInt(token.replace("%", ""), 10);
    if (!Number.isNaN(numeric)) {
      const next = setVolume(numeric, true);
      print(`\nSpeaker Volume set to ${next}%`);
      return;
    }

    print("\nUsage: vol [0-100 | + | - | mute | unmute]");
  };

  return { docs, app };
}
