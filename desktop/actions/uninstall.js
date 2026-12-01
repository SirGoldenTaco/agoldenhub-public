import { findApp } from '../core/catalog.js';
import { THIS_MACHINE, isDirSync } from '../core/util.js';
import { confirmBox } from '../core/confirm.js';
import { run } from '../core/util.js';
import path from 'node:path';
import fs from 'node:fs';
import { app } from 'electron';
import * as lnx from '../platform/lnx.js';
import { findExe } from '../core/locations.js';
import { LNX } from '../core/util.js';
import { state } from '../core/state.js';
import { progress } from './download.js';
import { closeApp, closeGently } from './processes.js';
import { D, save } from '../core/settings.js';
/** the settings folders an app keeps (deleted too when asked) */
function dataFolders(a) {
	if (!LNX) return [path.join(app.getPath('appData'), a.win.data || a.name)];
	return [...new Set([a.win.data, a.win.folder].filter(Boolean))].map((d) =>
		path.join(a.win.home === 'share' ? lnx.DATA_HOME : app.getPath('appData'), d)
	);
}

/** what the uninstall question says apart from its title */
function question(a, exe) {
	const timer = a.key === 'flipfuse' ? "\n\nA timer that's running stops." : '';
	const again = '\n\nYou can install it again from aGoldenHub any time.';
	if (LNX)
		return `It's closed if it's open, removed from the app menu and from starting when you sign in, and ${exe} is deleted.${timer}${again}`;
	const files = path.join(path.dirname(exe), 'Files');
	const kept = fs.existsSync(files) ? `\n\nWhat you saved with it stays, in ${files}.` : '';
	return `It's closed if it's open, removed from the Start menu and from starting with Windows, and ${exe} is deleted.${timer}${kept}${again}`;
}

/** Windows: closes it, removes its startup entry, Start menu shortcut, exe and folder (never its Files folder) */
async function removeWindows(a, exe) {
	const exeName = path.basename(exe);
	await closeApp(exeName);
	// "start with Windows": Run entries that point at this exe
	{
		const RUN_KEY = 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run';
		const { out } = await run('reg.exe', ['query', RUN_KEY]);
		const want = exeName.toLowerCase();
		const names = [];
		for (const line of out.split(/\r?\n/)) {
			const m = /^\s{4}(.+?)\s{4}REG_\w+\s{4}(.*)$/.exec(line);
			if (m && m[2].toLowerCase().includes(want)) names.push(m[1]);
		}
		await Promise.all(names.map((n) => run('reg.exe', ['delete', RUN_KEY, '/v', n, '/f'])));
	}
	// the Start menu shortcut
	try {
		fs.unlinkSync(
			path.join(
				app.getPath('appData'),
				'Microsoft',
				'Windows',
				'Start Menu',
				'Programs',
				'aGolden',
				a.name.replace(/[<>:"/\\|?*]/g, '') + '.lnk'
			)
		);
	} catch {}
	// the exe (Windows can take a moment to let go of a closed one)
	let gone = false;
	for (let i = 0; i < 20 && !gone; i++) {
		try {
			fs.unlinkSync(exe);
			gone = true;
		} catch (e) {
			if (e.code === 'ENOENT') gone = true;
			else {
				if (i === 4) await closeApp(exeName);
				await new Promise((res) => setTimeout(res, 500));
			}
		}
	}
	if (!gone)
		throw new Error(
			'Windows still has ' +
				exeName +
				" open, so it couldn't be deleted. Restart the PC and try again."
		);
	// its own folder (only the app's usual folder, never Desktop / Downloads where you may have put it yourself), but
	// never its Files folder: what you saved with the app stays (<install folder>\<app>\Files), and so does the folder then
	const dir = path.dirname(exe);
	if (path.basename(dir).toLowerCase() === a.win.folder.toLowerCase()) {
		let list = [];
		try {
			list = fs.readdirSync(dir);
		} catch {}
		for (const n of list)
			if (n.toLowerCase() !== 'files') {
				try {
					fs.rmSync(path.join(dir, n), { recursive: true, force: true });
				} catch {}
			}
		try {
			fs.rmdirSync(dir);
		} catch {}
	}
}

/** Linux: asks it to close, removes its app-menu and autostart entries, then the AppImage */
async function removeLinux(a, exe) {
	await closeGently(path.basename(exe));
	lnx.autostartRemoveFor(exe);
	lnx.menuRemove(exe);
	try {
		fs.unlinkSync(exe);
	} catch (e) {
		if (e.code !== 'ENOENT')
			throw new Error("Couldn't delete " + exe + ' (' + (e.code || e.message) + ').');
	}
}

async function uninstall(key) {
	const a = findApp(key);
	if (!a || !a.win || key === 'hub') throw new Error("That can't be uninstalled from here.");
	const exe = findExe(a);
	if (!exe) throw new Error(`${a.name} isn't installed on this ${THIS_MACHINE}.`);
	const dataDirs = dataFolders(a);
	const r = await confirmBox({
		title: `Uninstall ${a.name}`,
		message: `Uninstall ${a.name} from this ${THIS_MACHINE}?`,
		detail: question(a, exe),
		checkboxLabel: dataDirs.some(isDirSync) ? 'Also delete its settings and saved data' : undefined,
		checkboxChecked: false,
		buttons: ['Uninstall', 'Cancel']
	});
	if (r.response !== 0) return { cancelled: true };
	progress(key, 100, `Uninstalling ${a.name}…`);
	await (LNX ? removeLinux(a, exe) : removeWindows(a, exe));
	if (r.checkboxChecked)
		for (const d of dataDirs) {
			try {
				fs.rmSync(d, { recursive: true, force: true });
			} catch {}
		}
	delete D.paths[key];
	delete D.installedVer[key];
	delete D.notified[key];
	save();
	state.exeMap = null;
	return {
		note: `${a.name} is uninstalled${
			r.checkboxChecked
				? ', with its settings and data.'
				: '. Its settings are kept in case you install it again.'
		}`
	};
}

export { uninstall };
