/** The regular check (when 'Tell me about updates' is on): a notification for each app with a newer version. */
import { Notification } from 'electron';
import { D, fetchLatest, needsUpdate, refreshPage, save, status, tidy } from '../core/index.js';
import { ICON } from '../base/index.js';
import { showWindow } from './window.js';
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
			fresh.map((x) => `${x.name} ${tidy(x.latest)}`).join(`, `) + `. Click to open aGoldenHub.`,
		icon: ICON
	});
	n.on(`click`, showWindow);
	n.show();
	refreshPage();
}

export { backgroundCheck };
