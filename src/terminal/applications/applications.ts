import FileSystemBash, { FileSystemType } from "../fileSystemBash";
import cd from "./cd";
import echo from "./echo";
import hello from "./hello";
import ls from "./ls";
import mkdir from "./mkdir";
import pwd from "./pwd";
import show from "./show";
import touch from "./touch";
import youtube from "./youtube";
import { browserApp, projectsApp } from "./browser";
import games, { launchGameApp } from "./games";
import vol from "./vol";
import { bassApp, eqApp, musicApp, trebleApp } from "./music";
import historyCmd from "./history";
import { getTheme, setTheme, toggleTheme } from "../../theme";
// @ts-ignore
import helpMD from "./assets/help.md?raw";

export default function Applications(
  print: (s: string, md?: boolean) => void,
  path: FileSystemType,
  onClear?: () => void
) {
  const help = (args: string[], options: string[]) => {
    let helpStr: string = helpMD;
    Object.entries(apps).forEach((entry) => {
      const [key, value] = entry;
      helpStr += `### ${value.docs.name} - ${value.docs.short}\n`;
    });
    console.log(helpStr);
    print(helpStr, true);
  };
  const poweroff = {
    docs: {
      name: "poweroff",
      short: "turn off the CRT monitor",
      long: "",
    },
    app: (_args: string[], options: string[]) => {
      if (options.find((o) => o === "-h" || o === "-help")) {
        print(`\npoweroff – turn off the CRT monitor`);
        return;
      }
      print("\nPowering down CRT display...");
      window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("crt-power-command", { detail: { action: "off" } })
        );
      }, 280);
    },
  };

  const reboot = {
    docs: {
      name: "reboot",
      short: "cycle monitor power off and on",
      long: "",
    },
    app: (_args: string[], options: string[]) => {
      if (options.find((o) => o === "-h" || o === "-help")) {
        print(`\nreboot – cycle monitor power off and on`);
        return;
      }
      print("\nCycling CRT display power...");
      window.setTimeout(() => {
        window.dispatchEvent(
          new CustomEvent("crt-power-command", { detail: { action: "reboot" } })
        );
      }, 250);
    },
  };

  const theme = {
    docs: {
      name: "theme",
      short: "switch light (white) / dark terminal",
      long: "",
    },
    app: (args: string[], options: string[]) => {
      if (options.find((o) => o === "-h" || o === "-help")) {
        print(`\ntheme [light|dark] – switch between white and dark terminal`);
        return;
      }
      const arg = args[0]?.toLowerCase();
      if (arg === "light" || arg === "white") {
        setTheme("light");
        print("\nSwitched to WHITE TERMINAL (light) mode.");
      } else if (arg === "dark") {
        setTheme("dark");
        print("\nSwitched to DARK PHOSPHOR (dark) mode.");
      } else if (!arg || arg === "toggle") {
        const next = toggleTheme();
        print(
          next === "light"
            ? "\nSwitched to WHITE TERMINAL (light) mode."
            : "\nSwitched to DARK PHOSPHOR (dark) mode."
        );
      } else {
        print(`\nCurrent theme: ${getTheme()}. Use: theme light | theme dark`);
      }
    },
  };

  const clear = {
    docs: {
      name: "clear",
      short: "clear the terminal screen (or Ctrl+L)",
      long: "",
    },
    app: (_args: string[], options: string[]) => {
      if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
        print("\nclear / cls - clear the CRT terminal window");
        return;
      }
      onClear?.();
    },
  };

  const apps = {
    ls: ls(print, path),
    cd: cd(print, path),
    show: show(print, path),
    echo: echo(print, path),
    pwd: pwd(print, path),
    mkdir: mkdir(print, path),
    touch: touch(print, path),
    clear,
    hello: hello(print, path),
    browser: browserApp(print, path),
    projects: projectsApp(print, path),
    youtube: youtube(print, path),
    games: games(print, path),
    snake: launchGameApp("snake", "snake", "play CRT snake game")(print, path),
    bricks: launchGameApp("bricks", "bricks", "play CRT brick breaker")(
      print,
      path
    ),
    pong: launchGameApp("pong", "pong", "play 1vCPU CRT pong")(print, path),
    invaders: launchGameApp("invaders", "invaders", "play cyber space invaders")(
      print,
      path
    ),
    vol: vol(print, path),
    music: musicApp(print, path),
    bass: bassApp(print, path),
    treble: trebleApp(print, path),
    eq: eqApp(print, path),
    history: historyCmd(print, path),
    theme,
    poweroff,
    reboot,
  };
  const getApp = (
    appName: string
  ): null | ((args: string[], options: string[]) => any) => {
    const app = (apps as any)[appName];
    if (app) return app.app;

    if (appName === "cat") return apps.show.app;
    if (appName === "cls") return apps.clear.app;
    if (appName === "yt") return apps.youtube.app;
    if (appName === "open" || appName === "browse" || appName === "web") {
      return apps.browser.app;
    }
    if (appName === "play") return apps.games.app;
    if (appName === "breakout" || appName === "brick") return apps.bricks.app;
    if (appName === "space" || appName === "shooter") return apps.invaders.app;
    if (appName === "volume") return apps.vol.app;
    if (appName === "radio" || appName === "bgm") return apps.music.app;
    if (appName === "troble") return apps.treble.app;
    if (appName === "base") return apps.bass.app;
    if (appName === "mute") {
      return () => apps.vol.app(["toggle"], []);
    }
    if (appName === "shutdown") return apps.poweroff.app;
    if (appName === "help") return help;

    return null;
  };

  return getApp;
}
