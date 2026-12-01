// The way in to this folder from outside it: what the desktop app offers. Files inside the folder import each other
// directly (importing this barrel from in here would make a cycle).
export { start } from './shell/start.js';
export { APPS, adminCan } from './core/catalog.js';
export { status } from './core/status.js';
export { install } from './actions/install.js';
export { uninstall } from './actions/uninstall.js';
export { calls } from './actions/calls.js';
export { showWindow } from './shell/window.js';
