import path from 'node:path';
import { app } from 'electron';
import { isRecord, readJson, serial, writeFileAtomic, writeFileAtomicSync } from '../base/index.js';
import type { Settings, SettingsBucket } from '../base/index.js';
const dataFile = (): string => path.join(app.getPath('userData'), 'hub.json');
const D: Settings = {
	notify: false,
	useTrack: false,
	shortcut: false,
	startup: false,
	paths: {},
	latest: {},
	checkedAt: 0,
	notified: {},
	installedVer: {}
};
/** D[name], made as an empty object the first time (the optional parts of the saved settings) */
function bucket<N extends SettingsBucket>(name: N): NonNullable<Settings[N]> {
	// the {} is the empty record of whichever part `name` is: its keys are only ever added by the caller
	return (D[name] ||= {} as NonNullable<Settings[N]>);
}
async function loadData(): Promise<void> {
	try {
		const saved = await readJson(dataFile());
		if (isRecord(saved)) Object.assign(D, saved);
	} catch {}
}
/**
 * Writes D to hub.json. Saves never overlap: one asked for while another is being written waits for it, and several
 * asked for meanwhile become one write of the newest settings. Resolves once that write is done; never rejects.
 */
const save = serial(() => writeFileAtomic(dataFile(), JSON.stringify(D)));
/** resolves once the saves asked for so far are written (the quit waits for it) */
const saved = (): Promise<void> => save.idle();
/** Writes D now, synchronously: for Windows shutting down or signing out, when 'before-quit' never comes. Never throws. */
function saveNow(): void {
	try {
		writeFileAtomicSync(dataFile(), JSON.stringify(D));
	} catch {}
}

export { D, loadData };
export { save, saved, saveNow };

export { bucket };
