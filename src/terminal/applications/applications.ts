import FileSystemBash, { FileSystemType } from "../fileSystemBash";
import cd from "./cd";
import echo from "./echo";
import hello from "./hello";
import ls from "./ls";
import mkdir from "./mkdir";
import pwd from "./pwd";
import show from "./show";
import touch from "./touch";
// @ts-ignore
import helpMD from "./assets/help.md?raw";

export default function Applications(
  print: (s: string, md?: boolean) => void,
  path: FileSystemType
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

  const apps = {
    ls: ls(print, path),
    cd: cd(print, path),
    show: show(print, path),
    echo: echo(print, path),
    pwd: pwd(print, path),
    mkdir: mkdir(print, path),
    touch: touch(print, path),
    hello: hello(print, path),
    poweroff,
    reboot,
  };
  const getApp = (
    appName: string
  ): null | ((args: string[], options: string[]) => any) => {
    const app = (apps as any)[appName];
    if (app) return app.app;

    if (appName === "cat") return apps.show.app;
    if (appName === "shutdown") return apps.poweroff.app;
    if (appName === "help") return help;

    return null;
  };

  return getApp;
}
