// The way in to this folder from outside it. Small shared pieces every other folder builds on: the state, the paths,
// helpers. Imports nothing from this app.
import fs from 'node:fs';
import path from 'node:path';
import { execFile, type ExecFileOptions } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import type { RunResult, SharedState } from './types.js';

export type * from './types.js';
export {
	argBool,
	argStr,
	createRouter,
	isInternalNavigation,
	isRecord,
	isTrustedSender,
	isWebUrl
} from './security.js';
export type { CallArgs, CallTable } from './security.js';

// Where the files the app loads from itself live, relative to the app's root folder (apps/desktop, or the asar when
// packaged). page/ is the SvelteKit page from apps/ui, copied in by scripts/copy-page.mjs (npm run build).

const ROOT = path.resolve(import.meta.dirname, '..', '..');

/** the page, what Vite copies next to it from apps/ui/static/ (shared with the Android app), and the app icons */
export const UI_BUILD = path.join(ROOT, 'page');
export const UI_INDEX = path.join(UI_BUILD, 'index.html');
/** the same page as a URL: the only sender the page's IPC channels trust */
export const UI_URL = pathToFileURL(UI_INDEX).href;
export const ICON = path.join(UI_BUILD, 'icon.png');
/** the app icons the page shows (apps/ui/src/lib/assets/apps/<key>.png), also used for the tray menu and Linux app menu */
export const APP_ICONS = path.join(UI_BUILD, 'apps');
export const PRELOAD = path.join(ROOT, 'preload.cjs');
/** where the helper program is built to when running from the source (packaged: resources/native) */
export const NATIVE_DIR = path.join(ROOT, 'native');
/** written by the GitHub build: { token } for the GitHub API */
export const UPDATE_CONFIG = path.join(ROOT, 'update-config.json');

// What several modules share and change while the app runs. An ES module can't assign to a name it imported, so
// anything that more than one file writes lives on this object. Everything else stays private to its own file.
export const state: SharedState = {
	/** the main BrowserWindow, null before it opens */
	win: null,
	/** the tray icon, null while it isn't made (or can't be) */
	tray: null,
	/** true once the app is on its way out: the X and the tray then stop asking */
	quitting: false,
	/** GitHub token from update-config.json (CI writes it), '' without one */
	token: '',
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
export const START_HIDDEN = process.argv.includes('--hidden');

/** Linux (the AppImage side); everything else here is Windows */
export const LNX = process.platform === 'linux';
export const OSN = LNX ? 'Linux' : 'Windows';
/** how messages call the machine the app runs on */
export const THIS_MACHINE = LNX ? 'computer' : 'PC';

/** "{1}" is filled with the first value, "{2}" with the second… */
export const fill = (text: string, ...values: string[]): string =>
	text.replace(/\{(\d)\}/g, (_m, n: string) => values[Number(n) - 1] ?? '');

export const sleep = (ms: number): Promise<void> =>
	new Promise((resolve) => setTimeout(resolve, ms));

/** the text of a caught error (`catch (e)` gives `unknown`) */
export const errorMessage = (e: unknown): string => (e instanceof Error ? e.message : String(e));

/** the `code` of a caught system error ('ENOENT', 'EBUSY'…), '' when it has none */
export const errorCode = (e: unknown): string =>
	typeof e === 'object' && e !== null && 'code' in e && typeof e.code === 'string' ? e.code : '';

/** a JSON file's content, as `unknown`: narrow it before use (it throws when the file is missing or isn't JSON) */
export const readJson = (file: string): unknown => JSON.parse(fs.readFileSync(file, 'utf8'));

export const isFileSync = (p: string | null | undefined): boolean => {
	try {
		return !!p && fs.statSync(p).isFile();
	} catch {
		return false;
	}
};

export const isDirSync = (p: string | null | undefined): boolean => {
	try {
		return !!p && fs.statSync(p).isDirectory();
	} catch {
		return false;
	}
};

export const isFile = async (p: string | null | undefined): Promise<boolean> => {
	try {
		return !!p && (await fs.promises.stat(p)).isFile();
	} catch {
		return false;
	}
};

/** Runs a program without a window. Never rejects: `ok` is false when it failed or ran out of time (15 s unless told). */
export function run(
	file: string,
	args: string[],
	options: ExecFileOptions = {}
): Promise<RunResult> {
	return new Promise((resolve) =>
		execFile(file, args, { windowsHide: true, timeout: 15000, ...options }, (err, stdout) => {
			resolve({ ok: !err, out: String(stdout) });
		})
	);
}
