// @ts-ignore
import titleText from "../file-system/home/user/title/title.md?raw";
import Bash from "./bash";
import { playKeyClick } from "../audio";
import { getCommandHistory, pushCommandHistory } from "./commandHistory";
export type Change = {
  type: "add" | "del" | "none";
  loc: number | "end" | "none";
  str: string;
};
export default function Terminal(screenTextEngine: {
  tick: (deltaTime: number, elapsedTime: number) => void;
  userInput: (change: Change, selectionPos: number) => void;
  placeMarkdown: (md: string) => number;
  placeText: (str: string) => number;
  scroll(
    val: number,
    units: "lines" | "px",
    options?: {
      updateMaxScroll: boolean;
      moveView: boolean;
    }
  ): void;
  scrollToTop: () => void;
  scrollToEnd: () => void;
  freezeInput: () => void;
  clear: () => void;
}) {
  const canvas = document.querySelector("canvas.webgl") as HTMLCanvasElement;
  const textarea = document.getElementById("textarea") as HTMLTextAreaElement;
  textarea.value = "";
  textarea.readOnly = true;
  textarea.blur();
  screenTextEngine.placeMarkdown(titleText);
  screenTextEngine.placeText("user:~$");

  const bash = Bash(
    (s, md = false) => {
      if (md) {
        const numOfpx = screenTextEngine.placeMarkdown(s);
        screenTextEngine.scroll(numOfpx, "px", {
          updateMaxScroll: true,
          moveView: false,
        });
        screenTextEngine.scroll(12, "lines", {
          updateMaxScroll: false,
          moveView: true,
        });
      } else {
        const numOfLines = screenTextEngine.placeText(s);
        screenTextEngine.scroll(numOfLines, "lines");
      }
    },
    () => {
      screenTextEngine.clear();
    }
  );

  let oldText = "";
  let historyCursor = -1;
  let draftInput = "";
  let lastSelection = 0;

  function replaceInput(nextText: string) {
    if (oldText.length > 0) {
      screenTextEngine.userInput({ type: "del", loc: "end", str: oldText }, 0);
    }
    oldText = nextText;
    textarea.value = nextText;
    if (nextText.length > 0) {
      screenTextEngine.userInput(
        { type: "add", loc: "end", str: nextText },
        nextText.length
      );
    }
    lastSelection = nextText.length;
    textarea.readOnly = false;
    textarea.focus();
    textarea.setSelectionRange(lastSelection, lastSelection);
    screenTextEngine.scrollToEnd();
    playKeyClick();
  }

  function onInput() {
    historyCursor = -1;
    const change = stringEditDistance(oldText, textarea.value);
    oldText = textarea.value;
    if (change) {
      if (change.type === "add" || change.type === "del") {
        playKeyClick();
      }
      screenTextEngine.userInput(change, textarea.selectionStart);
    }
    screenTextEngine.scrollToEnd();
  }
  textarea.addEventListener("input", onInput, false);

  function isOverlayModeActive() {
    return (
      document.documentElement.dataset.youtubeOpen === "true" ||
      document.documentElement.dataset.gameActive === "true"
    );
  }

  function isOtherInputFocused() {
    const el = document.activeElement;
    if (!el || el === textarea) return false;
    const tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || (el as HTMLElement).isContentEditable;
  }

  canvas.addEventListener("pointerup", (ev) => {
    if (isOverlayModeActive()) return;
    if (ev.pointerType === "mouse") {
      textarea.readOnly = false;
      textarea.focus();
      textarea.setSelectionRange(lastSelection, lastSelection);
    } else {
      textarea.readOnly = true;
      textarea.blur();
    }
  });
  window.addEventListener("keypress", (e) => {
    if (isOverlayModeActive() || isOtherInputFocused()) return;
    if (
      textarea.readOnly === true ||
      document.activeElement?.id !== "textarea"
    ) {
      textarea.readOnly = false;
      textarea.focus();

      if (e.key.length === 1) {
        textarea.value =
          textarea.value.slice(0, lastSelection) +
          e.key +
          textarea.value.slice(lastSelection);
        lastSelection += 1;
        onInput();
      }
      textarea.setSelectionRange(lastSelection, lastSelection);
    }
    // textarea
    if (e.key === "Enter") {
      const submitted = textarea.value;
      pushCommandHistory(submitted);
      historyCursor = -1;
      draftInput = "";

      screenTextEngine.freezeInput();
      bash.input(submitted);

      textarea.value = "";
      const change = stringEditDistance(oldText, textarea.value);
      oldText = textarea.value;
      lastSelection = 0;
      if (change) screenTextEngine.userInput(change, textarea.selectionStart);
    }
  });

  window.addEventListener("keydown", (e) => {
    if (isOverlayModeActive() || isOtherInputFocused()) return;

    // Ctrl+L clears the terminal window cleanly (standard UNIX shortcut)
    if (e.ctrlKey && !e.metaKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      textarea.value = "";
      oldText = "";
      lastSelection = 0;
      historyCursor = -1;
      draftInput = "";
      bash.clearScreen();
      return;
    }

    // Shift+ArrowUp/Down, PageUp/PageDown, Shift+Home/End scroll terminal output
    if (e.key === "PageUp" || (e.key === "ArrowUp" && e.shiftKey)) {
      e.preventDefault();
      screenTextEngine.scroll(e.key === "PageUp" ? -5 : -1, "lines", {
        moveView: true,
        updateMaxScroll: false,
      });
      return;
    }
    if (e.key === "PageDown" || (e.key === "ArrowDown" && e.shiftKey)) {
      e.preventDefault();
      screenTextEngine.scroll(e.key === "PageDown" ? 5 : 1, "lines", {
        moveView: true,
        updateMaxScroll: false,
      });
      return;
    }
    if (e.shiftKey && e.key === "Home") {
      e.preventDefault();
      screenTextEngine.scrollToTop();
      return;
    }
    if (e.shiftKey && e.key === "End") {
      e.preventDefault();
      screenTextEngine.scrollToEnd();
      return;
    }

    // ArrowUp / ArrowDown autopopulates cached commands (Bash/Zsh style)
    if (e.key === "ArrowUp") {
      e.preventDefault();
      const history = getCommandHistory();
      if (history.length === 0) return;

      if (historyCursor === -1) {
        draftInput = textarea.value;
        historyCursor = history.length - 1;
      } else if (historyCursor > 0) {
        historyCursor -= 1;
      }
      replaceInput(history[historyCursor]);
      return;
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      const history = getCommandHistory();
      if (historyCursor === -1) return;

      if (historyCursor < history.length - 1) {
        historyCursor += 1;
        replaceInput(history[historyCursor]);
      } else {
        historyCursor = -1;
        replaceInput(draftInput);
      }
    }
  });

  // Shift+MouseWheel over the 3D CRT scrolls terminal output without moving the page
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (!e.shiftKey || isOverlayModeActive()) return;
      e.preventDefault();
      const dir = e.deltaY > 0 ? 2 : -2;
      screenTextEngine.scroll(dir, "lines", {
        moveView: true,
        updateMaxScroll: false,
      });
    },
    { passive: false }
  );

  // Execute commands triggered from the Mobile Terminal Quick-Bar or action chips
  window.addEventListener("crt-run-command", (ev: Event) => {
    const detail = (ev as CustomEvent<{ cmd?: string }>).detail;
    const cmd = detail?.cmd?.trim();
    if (!cmd) return;

    // Close active overlays if switching commands from quick chips
    if (document.documentElement.dataset.gameActive === "true") {
      window.dispatchEvent(
        new CustomEvent("crt-game-command", { detail: { action: "stop" } })
      );
    }
    if (document.documentElement.dataset.youtubeOpen === "true") {
      window.dispatchEvent(
        new CustomEvent("crt-browser-command", { detail: { action: "close" } })
      );
    }

    replaceInput(cmd);
    pushCommandHistory(cmd);
    historyCursor = -1;
    draftInput = "";

    screenTextEngine.freezeInput();
    bash.input(cmd);

    textarea.value = "";
    const change = stringEditDistance(oldText, textarea.value);
    oldText = textarea.value;
    lastSelection = 0;
    if (change) screenTextEngine.userInput(change, textarea.selectionStart);
    textarea.blur();
  });

  // Mobile history recall buttons (↑ / ↓) populate the mobile command bar input
  window.addEventListener("crt-history-step", (ev: Event) => {
    const detail = (ev as CustomEvent<{ dir: -1 | 1; targetInput?: boolean }>).detail;
    if (!detail) return;
    const history = getCommandHistory();
    const mobileInput = document.getElementById(
      "mobile-cmd-input"
    ) as HTMLInputElement | null;

    if (detail.dir === -1) {
      if (history.length === 0) return;
      if (historyCursor === -1) {
        draftInput = detail.targetInput && mobileInput ? mobileInput.value : textarea.value;
        historyCursor = history.length - 1;
      } else if (historyCursor > 0) {
        historyCursor -= 1;
      }
      const val = history[historyCursor];
      if (detail.targetInput && mobileInput) {
        mobileInput.value = val;
        mobileInput.focus();
      } else {
        replaceInput(val);
      }
    } else {
      if (historyCursor === -1) return;
      let val = draftInput;
      if (historyCursor < history.length - 1) {
        historyCursor += 1;
        val = history[historyCursor];
      } else {
        historyCursor = -1;
      }
      if (detail.targetInput && mobileInput) {
        mobileInput.value = val;
        mobileInput.focus();
      } else {
        replaceInput(val);
      }
    }
  });

  // On-screen TERM ▲/▼ scroll HUD buttons dispatch `crt-terminal-scroll`
  window.addEventListener("crt-terminal-scroll", (ev: Event) => {
    if (isOverlayModeActive()) return;
    const detail = (ev as CustomEvent<{ lines?: number; action?: "top" | "bottom" }>).detail;
    if (!detail) return;
    if (detail.action === "top") {
      screenTextEngine.scrollToTop();
    } else if (detail.action === "bottom") {
      screenTextEngine.scrollToEnd();
    } else if (typeof detail.lines === "number") {
      screenTextEngine.scroll(detail.lines, "lines", {
        moveView: true,
        updateMaxScroll: false,
      });
    }
  });

  document.addEventListener("selectionchange", () => {
    if (document.activeElement !== textarea) return;
    if (textarea.selectionStart !== textarea.selectionEnd)
      textarea.setSelectionRange(lastSelection, lastSelection);
    lastSelection = textarea.selectionStart;
    screenTextEngine.userInput(
      { type: "none", loc: "none", str: "" },
      textarea.selectionStart
    );
  });

  function stringEditDistance(oldStr: string, newStr: string) {
    const lenDiff = oldStr.length - newStr.length;

    let change: Change = {
      type: "none",
      loc: "none",
      str: "",
    };
    let op = 0;
    let np = 0;

    if (lenDiff === 0) {
    } else if (lenDiff > 0) {
      change.type = "del";
      while (op < oldStr.length || np < newStr.length) {
        if (op >= oldStr.length) {
          console.error("add and del");
          return;
        }
        if (oldStr.charAt(op) !== newStr.charAt(np)) {
          if (change.loc === "none")
            change.loc = np === newStr.length ? "end" : np;
          change.str += oldStr.charAt(op);
          op++;
        } else {
          op++;
          np++;
        }
      }
    } else if (lenDiff < 0) {
      change.type = "add";
      while (op < oldStr.length || np < newStr.length) {
        if (np >= newStr.length) {
          console.error("add and del");
          return;
        }
        if (oldStr.charAt(op) !== newStr.charAt(np)) {
          if (change.loc === "none")
            change.loc = op === oldStr.length ? "end" : op;
          change.str += newStr.charAt(np);
          np++;
        } else {
          op++;
          np++;
        }
      }
    }
    return change;
  }
}
