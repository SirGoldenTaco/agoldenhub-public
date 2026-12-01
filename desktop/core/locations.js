// Where each app is installed on this computer, and where new ones go.
import { isFile, isFileSync } from './util.js';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { app } from 'electron';
import * as lnx from '../platform/lnx.js';
import { LNX } from '../core/util.js';
import { ulog } from './log.js';
import { D } from './settings.js';
import { state } from './state.js';
import { APPS } from './catalog.js';
import { file as ownFile } from '../platform/self.js';
const assetOf = (a) => (!a.win ? '' : !LNX && a.win.zip ? a.win.zip : a.win.exe);
const exeOf = (a) => {
	const p = findExe(a);
	return p ? path.basename(p) : a.win.exe;
};
const LEGACY = () =>
	path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'Programs');
const C_ROOT = () => path.join((process.env.SystemDrive || 'C:') + '\\', 'aGolden');
// the place before (kept for apps already there)
const DEFAULT_ROOT = () => path.join(os.homedir(), 'aGolden');
// a new, empty folder you pick right in a drive (D:\aGolden) would let every account on the PC change the apps in it:
// only this account, SYSTEM and the administrators keep access (Windows' own icacls; nothing inherited from the drive)
function lockDown(d) {
	try {
		const who =
			(process.env.USERDOMAIN ? process.env.USERDOMAIN + '\\' : '') + process.env.USERNAME;
		execFileSync(
			path.join(process.env.SystemRoot || 'C:\\Windows', 'System32', 'icacls.exe'),
			[
				d,
				'/inheritance:r',
				'/grant:r',
				who + ':(OI)(CI)F',
				'*S-1-5-18:(OI)(CI)F',
				'*S-1-5-32-544:(OI)(CI)F'
			],
			{ windowsHide: true, timeout: 15000, stdio: 'ignore' }
		);
	} catch (e) {
		ulog("couldn't lock " + d + ': ' + e.message);
	}
}
function installRoot(make) {
	if (D.installDir) return D.installDir;
	const c = DEFAULT_ROOT();
	if (state.rootOk === null || (make && !state.rootOk)) {
		try {
			if (fs.statSync(c).isDirectory()) {
				fs.accessSync(c, fs.constants.W_OK);
				state.rootOk = true;
			}
		} catch (e) {
			state.rootOk = e.code === 'ENOENT' ? null : false;
		}
		if (state.rootOk === null && make) {
			try {
				fs.mkdirSync(c);
				fs.accessSync(c, fs.constants.W_OK);
				state.rootOk = true;
			} catch {
				state.rootOk = false;
			}
		}
	}
	return state.rootOk === false ? LEGACY() : c;
}
const legacyPath = (a) =>
	LNX || a.win.service ? '' : path.join(LEGACY(), a.win.folder, a.win.exe);
const cRootPath = (a) => (LNX || a.win.service ? '' : path.join(C_ROOT(), a.win.folder, a.win.exe));
// installed in C:\aGolden before
const defaultPath = (a) =>
	LNX
		? path.join(lnx.APPS_DIR, a.win.exe)
		: a.win.service
			? path.join(process.env.ProgramFiles || 'C:\\Program Files', a.win.folder, a.win.exe)
			: path.join(installRoot(), a.win.folder, a.win.exe);
let scan = { at: 0, map: null, busy: null };
async function scanFolders() {
	if (scan.map && Date.now() - scan.at < 5 * 60000) return scan.map;
	if (scan.busy) return scan.busy;
	scan.busy = (async () => {
		const want = new Set(
				APPS.filter((a) => a.win).flatMap((a) => [a.win.exe].map((x) => x.toLowerCase()))
			),
			map = {};
		const look = async (dir, deeper) => {
			let list;
			try {
				list = await fs.promises.readdir(dir, { withFileTypes: true });
			} catch {
				return;
			}
			const subs = [];
			for (const d of list) {
				const n = d.name.toLowerCase();
				if (d.isFile() && want.has(n) && !map[n]) map[n] = path.join(dir, d.name);
				else if (deeper && d.isDirectory()) subs.push(path.join(dir, d.name));
			}
			await Promise.all(subs.map((x) => look(x, false)));
		};
		await Promise.all(
			[app.getPath('desktop'), app.getPath('downloads'), app.getPath('documents')].map((b) =>
				look(b, true)
			)
		);
		scan = { at: Date.now(), map, busy: null };
		return map;
	})();
	return scan.busy;
}
const fileSig = (p) => {
	try {
		const st = fs.statSync(p);
		return st.size + ':' + Math.round(st.mtimeMs);
	} catch {
		return '';
	}
};
async function findExeAsync(a) {
	if (a.key === 'hub' && selfExe) return selfExe;
	for (const p of [D.paths[a.key], defaultPath(a), cRootPath(a), legacyPath(a)])
		if (await isFile(p)) return p;
	const m = await scanFolders(),
		p = m[a.win.exe.toLowerCase()];
	if (p && (await isFile(p))) return p;
	return '';
}
function findExe(a) {
	if (a.key === 'hub' && selfExe) return selfExe;
	for (const p of [
		D.paths[a.key],
		defaultPath(a),
		cRootPath(a),
		legacyPath(a),
		scan.map && scan.map[a.win.exe.toLowerCase()]
	]) {
		if (isFileSync(p)) return p;
	}
	return '';
}

/** this app's own file (the portable .exe or the AppImage), '' when it isn't one (run from source) */
export const selfExe = ownFile();

export {
	C_ROOT,
	DEFAULT_ROOT,
	assetOf,
	defaultPath,
	exeOf,
	fileSig,
	findExe,
	findExeAsync,
	installRoot,
	lockDown,
	scan
};
