// The way in to this folder from outside it. Small shared pieces every other folder builds on: the state, the paths,
// helpers. Imports nothing from this app.
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { pathToFileURL } from 'node:url';

export { createRouter, isInternalNavigation, isTrustedSender, isWebUrl } from './security.js';

// Where the files the app loads from itself live, relative to the app's root folder (the repo, or the asar when packaged).

const ROOT = path.resolve(import.meta.dirname, `..`, `..`);

export const ICON = path.join(ROOT, `static`, `icon.png`);
/** the app icons the page shows (src/lib/assets/apps/<key>.png), also used for the tray menu and Linux app menu */
export const APP_ICONS = path.join(ROOT, `src`, `lib`, `assets`, `apps`);
/** the screen and what Vite copies next to it from static/ (shared with the Android app) */
export const UI_BUILD = path.join(ROOT, `ui-build`);
export const UI_INDEX = path.join(UI_BUILD, `index.html`);
/** the same page as a URL: the only sender the page's IPC channels trust */
export const UI_URL = pathToFileURL(UI_INDEX).href;
export const PRELOAD = path.join(ROOT, `desktop`, `preload.cjs`);
/** written by the GitHub build: { token } for the GitHub API */
export const UPDATE_CONFIG = path.join(ROOT, `desktop`, `update-config.json`);

// What several modules share and change while the app runs. An ES module can't assign to a name it imported, so
// anything that more than one file writes lives on this object. Everything else stays private to its own file.
export const state = {
	/** the main BrowserWindow, null before it opens */
	win: null,
	/** the tray icon, null while it isn't made (or can't be) */
	tray: null,
	/** true once the app is on its way out: the X and the tray then stop asking */
	quitting: false,
	/** GitHub token from update-config.json (CI writes it), '' without one */
	token: ``,
	/** whether the default install folder can be written: null = not looked at yet */
	rootOk: null,
	/** the last list of apps `status()` made, for the tray menu */
	lastApps: [],
	/** the timer that watches which program is in front (use tracking), null while off */
	fgProc: null,
	/** exe name (without .exe) -> app key, null: made again on the next use */
	exeMap: null
};

// Small things more than one file needed.

/** started with --hidden (Windows startup): the window stays closed until the tray icon is used */
export const START_HIDDEN = process.argv.includes(`--hidden`);

/** Linux (the AppImage side); everything else here is Windows */
export const LNX = process.platform === `linux`;
export const OSN = LNX ? `Linux` : `Windows`;
/** how messages call the machine the app runs on */
export const THIS_MACHINE = LNX ? `computer` : `PC`;

/** "{1}" is filled with the first value, "{2}" with the second… */
export const fill = (text, ...values) => text.replace(/\{(\d)\}/g, (_m, n) => values[n - 1]);

/** @param {number} ms */
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const isFileSync = (p) => {
	try {
		return !!p && fs.statSync(p).isFile();
	} catch {
		return false;
	}
};

export const isDirSync = (p) => {
	try {
		return !!p && fs.statSync(p).isDirectory();
	} catch {
		return false;
	}
};

export const isFile = async (p) => {
	try {
		return !!p && (await fs.promises.stat(p)).isFile();
	} catch {
		return false;
	}
};

/** Runs a program without a window. Never rejects: `ok` is false when it failed or ran out of time (15 s unless told). */
export function run(file, args, options = {}) {
	return new Promise((resolve) =>
		execFile(file, args, { windowsHide: true, timeout: 15000, ...options }, (err, stdout) =>
			resolve({ ok: !err, out: String(stdout || ``) })
		)
	);
}
