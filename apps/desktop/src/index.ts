// The way in to this folder from outside it: main.ts starts the desktop app here. Folders import each other through
// their own index.ts (base, platform, core, actions, shell, from the bottom up); this file is the top of that.
export { start } from './shell/index.js';
