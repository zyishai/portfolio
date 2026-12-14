const noop = () => process;

export const env: Record<string, string> = { NODE_ENV: "production", FORCE_COLOR: "3" };
export const argv: string[] = [];
export const platform = "browser";
export const cwd = () => "/";
export const stdout = { isTTY: true, write: () => true };
export const stderr = stdout;
export const stdin = {};
export const nextTick = (callback: (...args: unknown[]) => void, ...args: unknown[]) =>
  queueMicrotask(() => callback(...args));
export const on = noop;
export const once = noop;
export const off = noop;
export const removeListener = noop;
export const emit = noop;
export const listeners = () => [];

const process = {
  env,
  argv,
  platform,
  cwd,
  stdout,
  stderr,
  stdin,
  nextTick,
  on,
  once,
  off,
  removeListener,
  emit,
  listeners,
  version: "v22.0.0",
  versions: {},
  browser: true,
};

Object.assign(globalThis, { process, global: globalThis });

export default process;
