// The way in to this folder from outside it: what the desktop app offers. Folders import each other through their own
// index.js (base, platform, core, actions, shell, from the bottom up); this file is the top of that.
export { start, showWindow } from './shell/index.js';
export { APPS, adminCan, status } from './core/index.js';
export { install, uninstall, calls } from './actions/index.js';
