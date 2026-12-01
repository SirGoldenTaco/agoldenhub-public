import { findApp } from './catalog.js';
import { bucket } from './settings.js';
import * as AH from '../platform/aghelper.js';
import fs from 'node:fs';
import path from 'node:path';
import { app } from 'electron';
import { D } from './settings.js';
import { APPS } from './catalog.js';
import { save } from '../core/settings.js';
import { trayMenu } from '../shell/tray-menu.js';
import { findExe } from './locations.js';
import { state } from './state.js';
import { helperAsk, helperStart } from './procs.js';
const usedCache = {};
// NOTE_USE: whether aGoldenHub keeps (saves) which apps you open and use. Off: apps opened from here this session are
// remembered in memory only (openedNow), and nothing about use is written.
const NOTE_USE = () => !!D.useTrack;
const openedNow = {};
const noted = (k) =>
	Math.max(
		openedNow[k] || 0,
		NOTE_USE()
			? Math.max((D.lastOpened && D.lastOpened[k]) || 0, (D.lastFront && D.lastFront[k]) || 0)
			: 0
	);
function lastUsed(x) {
	const hit = usedCache[x.key];
	const live = noted(x.key);
	if (hit && Date.now() - hit.at < 120000) return Math.max(hit.t, live); // the files are looked at every 2 minutes at most
	const t = lastUsedNow(x);
	usedCache[x.key] = { at: Date.now(), t };
	return t;
}
function lastUsedNow(x) {
	let t = noted(x.key); // opened from here, or last the window in front (only what's noted)
	const a = findApp(x.key);
	for (const n of a ? [a.name, a.win && a.win.folder] : []) {
		if (!n) continue;
		for (const f of ['window.json', 'tray.json']) {
			try {
				t = Math.max(t, fs.statSync(path.join(app.getPath('appData'), n, f)).mtimeMs);
			} catch {}
		}
	}
	return t;
}
function noteOpened(key) {
	openedNow[key] = Date.now();
	if (NOTE_USE()) {
		bucket('lastOpened')[key] = Date.now();
		useOf(key).opens++;
		save();
	}
	setImmediate(trayMenu);
}
const useOf = (key) => {
	const use = bucket('use');
	const day = new Date().toISOString().slice(0, 10),
		u = (use[key] ||= {});
	return (u[day] = u[day] || { min: 0, opens: 0 });
};
function useScore(key) {
	const u = (D.use || {})[key];
	if (!u) return 0;
	const cut = new Date(Date.now() - 60 * 864e5).toISOString().slice(0, 10);
	let s = 0;
	for (const [d, v] of Object.entries(u)) {
		if (d < cut) {
			delete u[d];
			continue;
		}
		s += v.min + v.opens * 5;
	}
	return Math.round(s);
}
let fgSince = {},
	fgLast = '',
	fgDirty = 0;
function exeKeys(found) {
	const m = {};
	for (const a of APPS) {
		if (!a.win || a.key === 'hub') continue;
		const p = found ? found[a.key] : findExe(a);
		if (p)
			m[
				path
					.basename(p)
					.replace(/\.exe$/i, '')
					.toLowerCase()
			] = a.key;
	}
	return (state.exeMap = m);
}
function trackUse() {
	if (process.platform !== 'win32' || state.fgProc) return;
	helperStart();
	state.fgProc = setInterval(async () => {
		const ans = await helperAsk('fg', 3000);
		if (ans === null) {
			if (!AH.available()) clearInterval(state.fgProc);
			return;
		}
		const name = ans.trim().toLowerCase();
		const key = (state.exeMap || exeKeys())[name];
		if (!key) {
			fgLast = '';
			return;
		}
		const u = useOf(key);
		u.min += 0.5;
		if (fgLast !== key && Date.now() - (fgSince[key] || 0) > 10 * 60000) u.opens++;
		fgSince[key] = Date.now();
		fgLast = key;
		const front = bucket('lastFront');
		if (front[key] < Date.now() - 60000 || !front[key]) {
			front[key] = Date.now();
			setImmediate(trayMenu);
		}
		if (++fgDirty >= 10) {
			fgDirty = 0;
			save();
		}
	}, 30000);
}

/** what use tracking noted since the last save is written (on quit) */
export function saveUsage() {
	if (fgDirty) save();
}

export { exeKeys, lastUsed, noteOpened, trackUse, useScore };

/** stops watching which program is in front */
export function stopTracking() {
	clearInterval(state.fgProc);
	state.fgProc = null;
}

/** "Sort my apps by how much I use them" is off: what was noted before is forgotten */
export function forgetUsage() {
	if (!(D.use || D.lastOpened || D.lastFront)) return;
	delete D.use;
	delete D.lastOpened;
	delete D.lastFront;
	save();
}
