import { FileSystemType } from "../fileSystemBash";
import { clearCommandHistory, getCommandHistory } from "../commandHistory";

export default function historyCmd(
  print: (s: string, md?: boolean) => void,
  _path: FileSystemType
) {
  const docs = {
    name: "history",
    short: "show or clear cached commands (↑/↓ recall)",
    long: "",
  };

  const app = (args: string[], options: string[]) => {
    if (options.find((o) => o === "-h" || o === "-help" || o === "--help")) {
      print("\nhistory [-c | clear] - view or clear command history cache");
      return;
    }

    if (
      options.includes("-c") ||
      options.includes("-clear") ||
      args[0]?.toLowerCase() === "clear"
    ) {
      clearCommandHistory();
      print("\nCommand history cache cleared.");
      return;
    }

    const items = getCommandHistory();
    if (items.length === 0) {
      print("\nCommand history is empty.");
      return;
    }

    const recent = items.slice(-20);
    const startNum = items.length - recent.length + 1;
    const lines = [
      "",
      ...recent.map((cmd, idx) => `  ${String(startNum + idx).padStart(2, " ")}  ${cmd}`),
    ];
    print(lines.join("\n"));
  };

  return { docs, app };
}
