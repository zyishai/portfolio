import { EventEmitter } from "node:events";
import { PassThrough } from "node:stream";
import { FitAddon } from "@xterm/addon-fit";
import { Terminal } from "@xterm/xterm";
import "@xterm/xterm/css/xterm.css";
import "@fontsource-variable/fira-code";
import figlet from "figlet";
import standardFont from "figlet/importable-fonts/Standard.js";
import { render } from "ink";
import { createElement } from "react";
import { App } from "ctrader/dist/terminal/App.js";
import { GameContext } from "ctrader/dist/terminal/components/GameContext.js";
import { Screen } from "ctrader/dist/terminal/components/Screen.js";
import { createInputStream, setMouseTracking } from "ctrader/dist/terminal/terminal.js";

const TARGET_COLUMNS = 68;
const MAX_FONT_SIZE = 15;
const CHARACTER_WIDTH_RATIO = 0.6;
const SWITCH_TO_ARROW_CONTROLS = "c";
const FONT_FAMILY = '"Fira Code Variable", monospace';

const KEY_CODES = {
  escape: "\x1b",
  up: "\x1b[A",
  down: "\x1b[B",
  left: "\x1b[D",
  right: "\x1b[C",
  enter: "\r",
};

export type Key = keyof typeof KEY_CODES;

export interface RunningGame {
  press: (key: Key) => void;
  stop: () => void;
}

const fontSizeFor = (width: number) =>
  Math.min(MAX_FONT_SIZE, width / TARGET_COLUMNS / CHARACTER_WIDTH_RATIO);

export async function runGame(container: HTMLElement, onEnd: () => void): Promise<RunningGame> {
  figlet.parseFont("Standard", standardFont);
  await document.fonts.load(`${MAX_FONT_SIZE}px ${FONT_FAMILY}`);

  const terminal = new Terminal({
    convertEol: true,
    cursorBlink: false,
    scrollback: 0,
    minimumContrastRatio: 4.5,
    fontFamily: FONT_FAMILY,
    fontSize: fontSizeFor(container.clientWidth),
    theme: { background: "#1c272c", foreground: "#e7ecef", cursor: "#1c272c" },
  });
  const fit = new FitAddon();
  terminal.loadAddon(fit);
  terminal.open(container);
  fit.fit();

  const output = Object.assign(new EventEmitter(), {
    isTTY: true,
    columns: terminal.cols,
    rows: terminal.rows,
    write: (text: string) => {
      terminal.write(text);
      return true;
    },
  });
  const keys = Object.assign(new PassThrough({ encoding: "utf8" }), {
    isTTY: true,
    ref: () => keys,
    unref: () => keys,
  });
  const stdout = output as unknown as NodeJS.WriteStream;

  terminal.onData((data) => keys.write(data));
  terminal.onResize(({ cols, rows }) => {
    Object.assign(output, { columns: cols, rows });
    output.emit("resize");
  });

  const resizeObserver = new ResizeObserver(() => {
    if (!container.clientWidth) return;
    terminal.options.fontSize = fontSizeFor(container.clientWidth);
    fit.fit();
  });
  resizeObserver.observe(container);

  const game = render(
    createElement(GameContext.Provider, null, createElement(Screen, null, createElement(App))),
    {
      stdin: createInputStream(keys as unknown as NodeJS.ReadStream),
      stdout,
      stderr: stdout,
      patchConsole: false,
      exitOnCtrlC: false,
    },
  );

  const stop = () => {
    resizeObserver.disconnect();
    setMouseTracking(stdout, false);
    game.unmount();
    terminal.dispose();
    onEnd();
  };
  // Sea Trader calls `process.exit()` when the player leaves.
  Object.assign(globalThis.process, { exit: stop });

  const isTouchScreen = matchMedia("(pointer: coarse)").matches;
  if (isTouchScreen) keys.write(SWITCH_TO_ARROW_CONTROLS);
  else terminal.focus();

  return {
    press: (key) => void keys.write(KEY_CODES[key]),
    stop,
  };
}
