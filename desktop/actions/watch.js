import { refreshPage } from '../core/page.js';
import { Notification, app } from 'electron';
import * as lnx from '../platform/lnx.js';
import { D } from '../core/settings.js';
import { fetchLatest } from '../core/github.js';
import { status } from '../core/status.js';
import { needsUpdate } from '../shell/tray-menu.js';
import { save } from '../core/settings.js';
import { tidy } from '../core/versions.js';
import { ICON } from '../core/paths.js';
import { showWindow } from '../shell/window.js';
import { LNX } from '../core/util.js';
import { selfExe } from '../core/locations.js';
async function backgroundCheck() {
	if (!D.notify) return;
	await fetchLatest();
	const s = await status(false);
	const fresh = s.apps.filter((x) => needsUpdate(x) && D.notified[x.key] !== x.latest);
	if (!fresh.length) return;
	for (const x of fresh) D.notified[x.key] = x.latest;
	save();
	const n = new Notification({
		title:
			fresh.length === 1 ? `${fresh[0].name} has an update` : `${fresh.length} apps have updates`,
		body:
			fresh.map((x) => `${x.name} ${tidy(x.latest)}`).join(', ') + '. Click to open aGoldenHub.',
		icon: ICON
	});
	n.on('click', showWindow);
	n.show();
	refreshPage();
}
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

export { applyStartup, backgroundCheck };
