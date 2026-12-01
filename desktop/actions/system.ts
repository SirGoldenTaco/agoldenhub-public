import fs from 'node:fs';
import path from 'node:path';
import { app, shell } from 'electron';
import { lnx } from '../platform/index.js';
import { D, installable, defaultPath, findApp, findExe, selfExe } from '../core/index.js';
import { APP_ICONS, LNX, type App } from '../base/index.js';
function iconPng(key: string): Buffer | null {
	try {
		return fs.readFileSync(path.join(APP_ICONS, `${key}.png`));
	} catch {
		return null;
	}
}
function applyMenu() {
	if (!LNX) return;
	for (const a of installable()) {
		if (a.key === 'hub') continue;
		const p = findExe(a) || defaultPath(a);
		if (D.menu && findExe(a)) lnx.menuAdd(a, p, iconPng(a.key));
		else lnx.menuRemove(p);
	}
	const hub = findApp('hub');
	if (hub && selfExe) {
		if (D.menu) lnx.menuAdd(hub, selfExe, iconPng('hub'));
		else lnx.menuRemove(selfExe);
	}
}
/** Windows: where the app's Start menu shortcut is (and goes) */
export const shortcutPath = (a: App): string =>
	path.join(
		app.getPath('appData'),
		'Microsoft',
		'Windows',
		'Start Menu',
		'Programs',
		'aGolden',
		`${a.name.replace(/[<>:"/\\|?*]/g, '')}.lnk`
	);
function startMenuShortcut(a: App, target: string): void {
	if (LNX) {
		if (D.menu) lnx.menuAdd(a, target, iconPng(a.key));
		return;
	}
	try {
		const link = shortcutPath(a);
		fs.mkdirSync(path.dirname(link), { recursive: true });
		shell.writeShortcutLink(link, 'create', {
			target,
			cwd: path.dirname(target),
			description: a.name
		});
	} catch {}
}

/** "Start when I sign in" follows the setting */
function applyStartup() {
	if (LNX) {
		lnx.autostart(app.getName(), selfExe, !!D.startup, ['--hidden']);
		return;
	}
	try {
		app.setLoginItemSettings({
			openAtLogin: !!D.startup,
			path: selfExe || process.execPath,
			args: ['--hidden']
		});
	} catch {}
}

export { applyMenu, applyStartup, iconPng, startMenuShortcut };
