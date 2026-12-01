import { sleep } from '../core/util.js';
import { forgetUsage, stopTracking } from '../core/usage.js';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import os from 'node:os';
import { app, dialog, ipcMain, shell } from 'electron';
import * as lnx from '../platform/lnx.js';
import { status } from '../core/status.js';
import { install } from './install.js';
import { ulog, ulogFile } from '../core/log.js';
import { uninstall } from './uninstall.js';
import { noteOpened, trackUse } from '../core/usage.js';
import { APPS, adminCan } from '../core/catalog.js';
import {
	C_ROOT,
	DEFAULT_ROOT,
	exeOf,
	findExe,
	findExeAsync,
	installRoot,
	lockDown
} from '../core/locations.js';
import { LNX } from '../core/util.js';
import { askClose, closeApp, isRunning, runningKeys } from './processes.js';
import { NOT_ELECTRON, exeBase, helperAsk } from '../core/procs.js';
import { D } from '../core/settings.js';
import { state } from '../core/state.js';
import { save } from '../core/settings.js';
import { applyMenu, iconPng } from './system.js';
import { applyStartup } from './watch.js';
import { OWNER, gh } from '../core/github.js';
import { OSN } from '../core/util.js';
const calls = {
	status: (a) => status(a && a.fresh),
	install: (a) => install(a.key, !!a.all),
	updateLog: (a) => {
		if (a && a.clear) {
			try {
				fs.unlinkSync(ulogFile());
			} catch {}
			return '';
		}
		if (a && a.note) {
			ulog('summary: ' + String(a.note).slice(0, 2000));
			return true;
		}
		try {
			return fs.readFileSync(ulogFile(), 'utf8').split('\n').slice(-200).join('\n');
		} catch {
			return '';
		}
	},
	uninstall: (a) => uninstall(a.key),
	open: async (a) => {
		noteOpened(a.key);
		const x = APPS.find((y) => y.key === a.key);
		const p = x && x.win ? findExe(x) : '';
		if (!p) throw new Error("It isn't installed on this " + (LNX ? 'computer' : 'PC') + '.');
		if (x.key === 'hub') return {};
		// already open: bring its window to the front instead of starting a second copy (which would only ask what to do)
		if (LNX) {
			// already open: Electron apps show their window when a second copy knocks ("--hidden" makes it leave quietly)
			if (await isRunning(path.basename(p)).catch(() => false)) {
				if (NOT_ELECTRON.has(x.key))
					return {
						note: x.name + ' is already open (look for it in the tray).'
					};
				lnx.launch(p, ['--hidden']);
				return { front: true };
			}
			lnx.launch(p);
			return {};
		}
		if (await isRunning(path.basename(p)).catch(() => false)) {
			// "1": its window is in front now. "2": it has a window but Windows wouldn't hand it the front. "0": no window (it sits in the tray).
			const front = () => helperAsk('front|' + exeBase(path.basename(p)), 3000).catch(() => null);
			const first = await front();
			if (first === '1') return { front: true }; // it had a window: raised, nothing else to do
			if (!NOT_ELECTRON.has(x.key)) {
				// In the tray: a second copy knocks ("--hidden" makes that copy leave quietly) and the open one shows its window.
				// The knock takes a moment (the .exe unpacks first), and the window it shows can't take the front by itself,
				// so the window is asked for again every half second until it is in front (10 seconds at most).
				try {
					if (first !== '2') spawn(p, ['--hidden'], { detached: true, stdio: 'ignore' }).unref();
					(async () => {
						for (let i = 0; i < 20; i++) {
							await sleep(500);
							if ((await front()) === '1') return;
						}
						ulog(`open ${x.key}: its window didn't come to the front`);
					})().catch(() => {});
					return { front: true };
				} catch {}
			} else if (first === '2') return { front: true };
		}
		// "Run as administrator" (its card, off at first): Windows' own prompt asks first, every time
		if (
			D.admin &&
			D.admin[x.key] &&
			adminCan(x.key).length &&
			x.key !== 'hub' &&
			!(x.win && x.win.service)
		) {
			const r = await helperAsk('runas|' + p, 120000).catch(() => '0');
			if (r === '1') return {};
			if (r === 'c')
				return {
					cancelled: true,
					note: "Cancelled in Windows' prompt: " + x.name + " wasn't opened."
				};
			throw new Error(x.name + " couldn't be started as administrator.");
		}
		const err = await shell.openPath(p);
		if (err) throw new Error(err);
		return {};
	},
	link: async (a) => {
		if (/^https?:\/\//.test(a.url)) shell.openExternal(a.url);
		return {};
	},
	// an installed app's card: Open folder (where it's installed) and Files (where it saves its files: the folder chosen
	// in its Settings, else beside it, else its default or an earlier default that has them)
	folder: async (a) => {
		const x = APPS.find((y) => y.key === a.key);
		if (!x || !x.win) return {};
		const exe = await findExeAsync(x);
		if (!exe) throw new Error(x.name + " isn't installed here.");
		let d = path.dirname(exe);
		if (a.kind === 'files') {
			const isDir = (q) => {
				try {
					return !!q && fs.statSync(q).isDirectory();
				} catch {
					return false;
				}
			};
			let chosen = '';
			for (const n of [x.win.data, x.win.folder, x.name].filter(Boolean)) {
				try {
					const j = JSON.parse(
						fs.readFileSync(path.join(app.getPath('appData'), n, 'savedir.json'), 'utf8')
					);
					if (j && typeof j.dir === 'string' && isDir(j.dir)) {
						chosen = j.dir;
						break;
					}
				} catch {}
			}
			const own = x.win.folder;
			d =
				chosen ||
				[
					path.join(path.dirname(exe), 'Files'),
					path.join(os.homedir(), 'aGolden', own, 'Files'),
					path.join(C_ROOT(), own, 'Files'),
					path.join(app.getPath('documents'), 'aGolden', own, 'Files')
				].find(isDir) ||
				'';
			if (!d) return { note: x.name + " hasn't saved any files yet." };
		}
		const err = await shell.openPath(d);
		if (err) throw new Error(err);
		return {};
	},
	locate: async (a) => {
		const x = APPS.find((y) => y.key === a.key);
		const r = await dialog.showOpenDialog(state.win, {
			title: `Where is ${x.win.exe}?`,
			properties: ['openFile'],
			filters: [{ name: 'Programs', extensions: [LNX ? 'AppImage' : 'exe'] }]
		});
		if (!r.canceled && r.filePaths[0]) {
			D.paths[a.key] = r.filePaths[0];
			save();
			state.exeMap = null;
			if (LNX && D.menu) lnx.menuAdd(x, r.filePaths[0], iconPng(x.key));
		}
		return {};
	},
	settings: async (a) => {
		if ('notify' in a) D.notify = !!a.notify;
		if ('startup' in a) {
			D.startup = !!a.startup;
			applyStartup();
		}
		if ('shortcut' in a) D.shortcut = !!a.shortcut;
		if ('useTrack' in a) {
			D.useTrack = !!a.useTrack;
			if (D.useTrack) trackUse();
			else {
				stopTracking();
				forgetUsage();
			}
		}
		if ('menu' in a && LNX) {
			D.menu = !!a.menu;
			save();
			applyMenu();
		}
		// an app's "Run as administrator" switch (its card): the page shows what that means first (its own pop-up) and sends
		// on only after "Turn it on"; an app that gains nothing from it has no switch
		if (a.admin && !LNX) {
			const x = APPS.find((y) => y.key === a.admin.key);
			if (!x || x.key === 'hub' || !x.win || x.win.service) return {};
			D.admin = D.admin || {};
			if (a.admin.on && adminCan(x.key).length) D.admin[x.key] = true;
			else delete D.admin[x.key];
			save();
			return { admin: !!D.admin[x.key] };
		}
		// Settings → Install new apps in: a folder you pick, or "" for the default (C:\Users\<you>\aGolden). Apps already installed stay
		// where they are and are updated there; only new installs go to the new place.
		if (a.installDir === 'pick' && !LNX) {
			const r = await dialog.showOpenDialog(state.win, {
				title: 'Where should new apps be installed?',
				defaultPath: installRoot(),
				buttonLabel: 'Install new apps here',
				properties: ['openDirectory', 'createDirectory']
			});
			if (!r.canceled && r.filePaths[0]) {
				const d = r.filePaths[0];
				D.installDir = path.resolve(d).toLowerCase() === DEFAULT_ROOT().toLowerCase() ? '' : d;
				state.rootOk = null;
				// a new, empty folder right in a drive (D:\aGolden): locked to this account like C:\aGolden
				try {
					if (
						D.installDir &&
						/^[a-z]:\\[^\\]+$/i.test(path.resolve(d)) &&
						!fs.readdirSync(d).length
					)
						lockDown(d);
				} catch {}
			}
		} else if (a.installDir === 'default') {
			D.installDir = '';
			state.rootOk = null;
		}
		save();
		return {};
	}
};
calls.changes = async (a) => {
	const repo = String(a.repo || '').replace(/[^\w.-]/g, ''),
		from = String(a.from || '').replace(/[^\w.]/g, ''),
		to = String(a.to || '').replace(/[^\w.]/g, '');
	const r = await fetch(`https://api.github.com/repos/${OWNER}/${repo}/compare/v${from}...v${to}`, {
		headers: gh('application/vnd.github+json'),
		signal: AbortSignal.timeout(15000)
	});
	if (!r.ok) throw new Error('GitHub answered ' + r.status);
	const j = await r.json();
	return {
		commits: (j.commits || [])
			.map((c) =>
				String((c.commit && c.commit.message) || '')
					.split('\n\nCo-Authored-By')[0]
					.split('\nClaude-Session')[0]
					.trim()
			)
			.filter((m) => m && !/^Merge /.test(m))
			.slice(-80)
	};
};
calls.running = async () => ({ keys: await runningKeys() });
const forceNote = (x) =>
	"It's ended right away, without saving anything it hasn't saved yet." +
	(x.key === 'flipfuse' ? " A timer that's running on this PC stops." : '');
calls.stop = async (a) => {
	const x = APPS.find((y) => y.key === a.key);
	if (!x || !x.win || x.key === 'hub') throw new Error("That can't be stopped from here.");
	if (x.win.service)
		throw new Error(x.name + ' runs as a Windows service: stop it from its own window.');
	if (!(await isRunning(exeOf(x)))) return { note: x.name + " isn't running." };
	await askClose(exeOf(x));
	for (let i = 0; i < 12; i++) {
		await sleep(500);
		if (!(await isRunning(exeOf(x)))) return { note: x.name + ' was stopped.' };
	}
	const r = await dialog.showMessageBox(state.win, {
		type: 'warning',
		title: 'Stop ' + x.name,
		noLink: true,
		defaultId: 1,
		cancelId: 1,
		message: x.name + ' is still running. Force close it?',
		detail:
			"It didn't close by itself (it may have only gone to the tray, next to the clock: quit it from there to close it the normal way). " +
			forceNote(x),
		buttons: ['Force close', 'Leave it running']
	});
	if (r.response !== 0) return { cancelled: true, note: x.name + ' is still running.' };
	await closeApp(exeOf(x));
	return {
		note: (await isRunning(exeOf(x)))
			? OSN + " couldn't stop " + x.name + ' (it may need admin).'
			: x.name + ' was force closed.'
	};
};
calls.forceClose = async (a) => {
	const x = APPS.find((y) => y.key === a.key);
	if (!x || !x.win || x.key === 'hub') throw new Error("That can't be force closed from here.");
	if (x.win.service)
		throw new Error(x.name + ' runs as a Windows service: stop it from its own window.');
	if (!(await isRunning(exeOf(x)))) return { note: x.name + " isn't running." };
	const r = await dialog.showMessageBox(state.win, {
		type: 'warning',
		title: 'Force close ' + x.name,
		noLink: true,
		defaultId: 1,
		cancelId: 1,
		message: 'Force close ' + x.name + '?',
		detail: forceNote(x),
		buttons: ['Force close', 'Cancel']
	});
	if (r.response !== 0) return { cancelled: true };
	const ok = await closeApp(exeOf(x));
	return {
		note: ok
			? x.name + ' was force closed.'
			: OSN + " couldn't close " + x.name + ' (it may need admin).'
	};
};

/** The page's calls (window.HUBW.call in desktop/preload.cjs) arrive on the "hub" channel. */
export function registerCalls() {
	ipcMain.handle('hub', async (_e, name, args) => {
		try {
			return calls[name] ? await calls[name](args || {}) : { error: 'Not found' };
		} catch (e) {
			return { error: e.message || 'Something went wrong.' };
		}
	});
}
export { calls };
