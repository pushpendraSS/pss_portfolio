import { FileSystemType } from "../fileSystemBash";
import { BrowserCommandDetail } from "../../webgl/crtBrowser";

export function dispatchBrowserCommand(detail: BrowserCommandDetail) {
  window.dispatchEvent(
    new CustomEvent<BrowserCommandDetail>("crt-browser-command", { detail })
  );
}

export function browserApp(
  print: (s: string, md?: boolean) => void,
  _path: FileSystemType
) {
  const docs = {
    name: "browser",
    short: "open CRT web browser (projects, YouTube, URLs)",
    long: "",
  };

  const app = (args: string[], options: string[]) => {
    if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
      print(
        [
          "",
          "browser / open - PS-NET CRT Web Browser",
          "Usage:",
          "  browser                open scrollable Projects hub",
          "  browser projects       open Projects showcase",
          "  browser youtube        open full scrollable YouTube feed",
          "  browser <url>          open website inside CRT browser",
          "  browser close          close browser & return",
        ].join("\n")
      );
      return;
    }

    const target = args[0];
    if (
      target &&
      ["close", "stop", "exit", "quit"].includes(target.toLowerCase())
    ) {
      dispatchBrowserCommand({ action: "close" });
      print("\nClosing PS-NET browser...");
      return;
    }

    dispatchBrowserCommand({
      action: "open",
      target: target || "ps://projects",
    });
    print(
      `\nLaunching PS-NET Browser -> ${target || "ps://projects"}\nTip: scroll inside screen, press ESC or × EXIT to return.`
    );
  };

  return { docs, app };
}

export function projectsApp(
  print: (s: string, md?: boolean) => void,
  _path: FileSystemType
) {
  const docs = {
    name: "projects",
    short: "browse production projects in the CRT browser",
    long: "",
  };

  const app = (_args: string[], options: string[]) => {
    if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
      print("\nprojects - open scrollable Projects showcase in CRT browser");
      return;
    }
    dispatchBrowserCommand({ action: "open", target: "ps://projects" });
    print(
      "\nOpening PS-NET Projects Showcase on CRT...\nTip: scroll inside screen, press ESC or × EXIT to return."
    );
  };

  return { docs, app };
}
