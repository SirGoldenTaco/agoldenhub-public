import { APPS } from './catalog.js';
import { bucket } from './settings.js';
import { LNX, run } from '../base/index.js';
import fs from 'node:fs';
import { aghelper as AH, lnx } from '../platform/index.js';
import { save } from '../core/settings.js';
const helperStart = () => AH.start();
const helperAsk = (cmd, ms) => AH.ask(cmd, ms);
let procsAt = 0,
	procsBusy = null,
	procsLast = null;
function procNames(fresh) {
	if (!fresh && procsLast && Date.now() - procsAt < 1500) return Promise.resolve(procsLast);
	if (LNX) {
		procsLast = lnx.names();
		procsAt = Date.now();
		return Promise.resolve(procsLast);
	} // read straight from /proc (a few ms)
	if (procsBusy) return procsBusy;
	procsBusy = (async () => {
		let set = null;
		const ans = await helperAsk('ps', 3000);
		if (ans)
			set = new Set(
				ans
					.split('|')
					.map((n) => n.toLowerCase())
					.filter(Boolean)
			);
		if (!set || !set.size) {
			const { ok, out } = await run('tasklist.exe', ['/FO', 'CSV', '/NH'], {
				maxBuffer: 8 * 1024 * 1024
			});
			set = ok
				? new Set(
						out
							.split(/\r?\n/)
							.map((l) => (l.match(/^"([^"]+)"/) || [])[1])
							.filter(Boolean)
							.map((n) => n.toLowerCase().replace(/\.exe$/, ''))
					)
				: null;
		}
		if (set) {
			procsLast = set;
			procsAt = Date.now();
		}
		procsBusy = null;
		return set || new Set();
	})();
	return procsBusy;
}
// what an app can do only as administrator
const NOT_ELECTRON = new Set(['flipfuse']);
// these don't answer a second launch by showing themselves
const exeBase = (exeName) =>
	String(exeName || '')
		.toLowerCase()
		.replace(/\.(exe|appimage)$/, '');
async function fileVersions(paths) {
	const verCache = bucket('verCache');
	const out = {},
		todo = [],
		sig = {};
	await Promise.all(
		paths.map(async (p) => {
			try {
				const st = await fs.promises.stat(p);
				sig[p] = `${st.size}:${Math.round(st.mtimeMs)}`;
			} catch {
				return;
			}
			const c = verCache[p];
			if (c && c.sig === sig[p] && c.v) out[p] = c.v;
			else todo.push(p);
		})
	);
	if (todo.length) {
		const got = await psVersions(todo);
		for (const p of todo)
			if (got[p]) {
				out[p] = got[p];
				verCache[p] = { sig: sig[p], v: got[p] };
			}
		save();
	}
	return out;
}
async function psVersions(paths) {
	if (!paths.length || LNX) return {}; // an AppImage has no version stamped in it: the one aGoldenHub installed is used
	const res = {};
	for (const p of paths) {
		const v = /[\r\n|]/.test(p) ? null : await helperAsk(`ver|${p}`, 4000);
		if (v && /^\d+\.\d+\.\d+$/.test(v.trim())) res[p] = v.trim();
	}
	return res;
}

/** is a program with this exe name open right now? */
async function isRunning(exeName) {
	return (await procNames(true)).has(exeBase(exeName));
}
/** the keys of the apps that are open right now */
async function runningKeys() {
	const names = await procNames();
	return APPS.filter((a) => a.win && a.key !== 'hub' && names.has(exeBase(a.win.exe))).map(
		(a) => a.key
	);
}

export {
	NOT_ELECTRON,
	exeBase,
	fileVersions,
	helperAsk,
	helperStart,
	isRunning,
	procNames,
	runningKeys
};
