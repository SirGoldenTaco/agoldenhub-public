// Where the files the app loads from itself live, relative to the app's root folder (the repo, or the asar when packaged).
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

export const ICON = path.join(ROOT, 'static', 'icon.png');
/** the app icons the page shows (src/lib/assets/apps/<key>.png), also used for the tray menu and Linux app menu */
export const APP_ICONS = path.join(ROOT, 'src', 'lib', 'assets', 'apps');
/** the screen and what Vite copies next to it from static/ (shared with the Android app) */
export const UI_BUILD = path.join(ROOT, 'ui-build');
export const UI_INDEX = path.join(UI_BUILD, 'index.html');
export const PRELOAD = path.join(ROOT, 'desktop', 'preload.cjs');
/** written by the GitHub build: { token } for the GitHub API */
export const UPDATE_CONFIG = path.join(ROOT, 'desktop', 'update-config.json');
