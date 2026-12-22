import { FileSystemType } from "../fileSystemBash";

export type YouTubePreset = {
  key: string;
  label: string;
  videoId: string;
  title: string;
};

export const YOUTUBE_PRESETS: YouTubePreset[] = [
  {
    key: "lofi",
    label: "LOFI",
    videoId: "jfKfPfyJRdk",
    title: "Lofi Beats to Code / Study",
  },
  {
    key: "synth",
    label: "SYNTH",
    videoId: "4xDzrJKXOOY",
    title: "Synthwave Radio — Chill Beats",
  },
  {
    key: "chill",
    label: "CHILL",
    videoId: "5yx6BWlEVcY",
    title: "Chillhop Radio — Jazzy Beats",
  },
  {
    key: "nasa",
    label: "NASA",
    videoId: "xRPjKQtRXR8",
    title: "Earth Live from Space (ISS)",
  },
];

export type YouTubeCommandDetail =
  | { action: "play"; videoId: string; startSeconds?: number; label?: string }
  | { action: "stop" };

function parseTimestamp(raw: string | null): number | undefined {
  if (!raw) return undefined;
  if (/^\d+$/.test(raw)) return parseInt(raw, 10);
  const match = raw.match(/(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?/i);
  if (!match) return undefined;
  const h = parseInt(match[1] || "0", 10);
  const m = parseInt(match[2] || "0", 10);
  const s = parseInt(match[3] || "0", 10);
  const total = h * 3600 + m * 60 + s;
  return total > 0 ? total : undefined;
}

export function extractYouTubeTarget(
  rawInput: string
): { videoId: string; startSeconds?: number; label?: string } | null {
  const input = rawInput.trim().replace(/^["']|["']$/g, "");
  if (!input) return null;

  // Match built-in preset name
  const preset = YOUTUBE_PRESETS.find(
    (p) => p.key === input.toLowerCase()
  );
  if (preset) {
    return { videoId: preset.videoId, label: preset.title };
  }

  // Raw 11-character YouTube video ID
  if (/^[A-Za-z0-9_-]{11}$/.test(input)) {
    return { videoId: input };
  }

  // URL parsing (supports youtube.com, youtu.be, m.youtube.com, music.youtube.com, shorts, live, embed)
  try {
    const withProto = /^https?:\/\//i.test(input) ? input : `https://${input}`;
    const url = new URL(withProto);
    const host = url.hostname.replace(/^www\./i, "").toLowerCase();
    const startSeconds =
      parseTimestamp(url.searchParams.get("t")) ??
      parseTimestamp(url.searchParams.get("start"));

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      if (id && /^[A-Za-z0-9_-]{11}$/.test(id)) {
        return { videoId: id, startSeconds };
      }
    }

    if (
      host === "youtube.com" ||
      host === "m.youtube.com" ||
      host === "music.youtube.com" ||
      host === "youtube-nocookie.com"
    ) {
      const vParam = url.searchParams.get("v");
      if (vParam && /^[A-Za-z0-9_-]{11}$/.test(vParam)) {
        return { videoId: vParam, startSeconds };
      }

      const parts = url.pathname.split("/").filter(Boolean);
      if (
        parts.length >= 2 &&
        ["embed", "shorts", "live", "v"].includes(parts[0]) &&
        /^[A-Za-z0-9_-]{11}$/.test(parts[1])
      ) {
        return { videoId: parts[1], startSeconds };
      }
    }
  } catch {
    // Not a valid URL
  }

  return null;
}

export function dispatchYouTubeCommand(detail: YouTubeCommandDetail) {
  window.dispatchEvent(
    new CustomEvent<YouTubeCommandDetail>("crt-youtube-command", { detail })
  );
}

export default function youtube(
  print: (s: string, md?: boolean) => void,
  _path: FileSystemType
) {
  const docs = {
    name: "youtube",
    short: "play YouTube video on the CRT screen",
    long: "",
  };

  const printUsage = () => {
    print(
      [
        "",
        "youtube / yt - stream YouTube on the CRT screen",
        "Usage:",
        "  youtube <url | videoId>  play any YouTube video",
        "  youtube [preset]         play preset (lofi/synth/chill/nasa)",
        "  youtube list             show built-in presets",
        "  youtube stop             close player & return",
      ].join("\n")
    );
  };

  const app = (args: string[], options: string[]) => {
    if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
      printUsage();
      return;
    }

    if (
      options.find((o) => o === "-l" || o === "-list" || o === "--list") ||
      args[0]?.toLowerCase() === "list"
    ) {
      const lines = ["", "YouTube Presets:"];
      for (const p of YOUTUBE_PRESETS) {
        lines.push(`  youtube ${p.key.padEnd(6)} - ${p.title}`);
      }
      lines.push("Or pass any URL / 11-char video ID.");
      print(lines.join("\n"));
      return;
    }

    const firstArg = args[0]?.toLowerCase();
    if (
      firstArg === "stop" ||
      firstArg === "close" ||
      firstArg === "exit" ||
      firstArg === "off"
    ) {
      dispatchYouTubeCommand({ action: "stop" });
      print("\nStopping YouTube CRT stream...");
      return;
    }

    // Handle 11-char video IDs that begin with '-' (splitArgs places them in options)
    let rawTarget = args[0];
    if (!rawTarget) {
      const hyphenId = options.find((o) => /^-[A-Za-z0-9_-]{10}$/.test(o));
      if (hyphenId) rawTarget = hyphenId;
    }

    // Bare `youtube` opens the default Lofi coding stream immediately
    if (!rawTarget) {
      const def = YOUTUBE_PRESETS[0];
      dispatchYouTubeCommand({
        action: "play",
        videoId: def.videoId,
        label: def.title,
      });
      print(
        `\nLaunching YouTube: ${def.title}\nTip: press ESC or click EXIT to return.`
      );
      return;
    }

    const parsed = extractYouTubeTarget(rawTarget);
    if (!parsed) {
      print(
        `\nInvalid YouTube URL or ID: ${rawTarget}\nTry: youtube lofi  or  youtube <url>`
      );
      return;
    }

    dispatchYouTubeCommand({
      action: "play",
      videoId: parsed.videoId,
      startSeconds: parsed.startSeconds,
      label: parsed.label,
    });
    print(
      `\nStreaming YouTube [${parsed.videoId}] on CRT...\nTip: press ESC or click EXIT to return.`
    );
  };

  return { docs, app };
}
