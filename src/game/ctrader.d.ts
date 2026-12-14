declare module "ctrader/dist/terminal/App.js" {
  export const App: import("react").FC;
}

declare module "ctrader/dist/terminal/components/GameContext.js" {
  export const GameContext: { Provider: import("react").FC<import("react").PropsWithChildren> };
}

declare module "ctrader/dist/terminal/components/Screen.js" {
  export const Screen: import("react").FC<import("react").PropsWithChildren>;
}

declare module "ctrader/dist/terminal/terminal.js" {
  export function createInputStream(source: NodeJS.ReadStream): NodeJS.ReadStream;
  export function setMouseTracking(stdout: NodeJS.WriteStream, enabled: boolean): void;
}
