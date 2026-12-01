// The way in to this folder from outside it. Small shared pieces every other folder builds on: the state, the paths,
// helpers. Imports nothing from this app.
// Files inside the folder import each other directly; other folders import from here.

export { APP_ICONS, ICON, PRELOAD, UI_BUILD, UI_INDEX, UPDATE_CONFIG } from './paths.js';
export { state } from './state.js';
export { LNX, OSN, THIS_MACHINE, fill, isDirSync, isFile, isFileSync, run, sleep } from './util.js';
