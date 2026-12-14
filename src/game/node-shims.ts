import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

const shim = (name: string) => fileURLToPath(new URL(`./shims/${name}.ts`, import.meta.url));

const REPLACEMENTS: Record<string, string> = {
  process: shim("process"),
  fs: shim("fs"),
  util: shim("util"),
  os: shim("empty"),
  path: shim("empty"),
  module: shim("empty"),
  assert: shim("empty"),
  "supports-color": shim("supports-color"),
  "#supports-color": shim("supports-color"),
  "window-size": shim("window-size"),
};

/** npm packages that stand in for the Node module of the same name. */
const PACKAGES: Record<string, string> = {
  stream: "readable-stream",
  events: "events/",
  buffer: "buffer/",
};

const FONT_LOADER = /cfonts\/lib\/GetFont\.js$/;

/** Lets Sea Trader, a Node terminal app, run in the browser. */
export const nodeShims = (): Plugin => ({
  name: "node-shims",
  enforce: "pre",
  applyToEnvironment: ({ name }) => name === "client",
  resolveId(source, importer, options) {
    const name = source.replace(/^node:/, "");
    if (REPLACEMENTS[name]) return REPLACEMENTS[name];
    if (PACKAGES[name]) return this.resolve(PACKAGES[name], importer, { ...options, skipSelf: true });
  },
  transform(code, id) {
    if (!FONT_LOADER.test(id)) return;
    return code
      .replace("const path = require('path');", "")
      .replace("require(path.normalize(`../fonts/${font}.json`))", "require('../fonts/simple.json')");
  },
});
