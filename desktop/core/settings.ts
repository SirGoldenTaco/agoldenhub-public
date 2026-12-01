import path from 'node:path';
import fs from 'node:fs';
import { app } from 'electron';
import { isRecord, readJson } from '../base/index.js';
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
function loadData(): void {
	try {
		const saved = readJson(dataFile());
		if (isRecord(saved)) Object.assign(D, saved);
	} catch {}
}
function save(): void {
	try {
		fs.mkdirSync(path.dirname(dataFile()), { recursive: true });
		// written beside the file, then renamed over it: a kill in the middle can't leave a half-written settings file
		const tmp = `${dataFile()}.tmp`;
		fs.writeFileSync(tmp, JSON.stringify(D));
		try {
			fs.renameSync(tmp, dataFile());
		} catch {
			// Windows can refuse the rename while something (an antivirus scan) holds the file: write it directly then
			fs.writeFileSync(dataFile(), JSON.stringify(D));
			fs.rmSync(tmp, { force: true });
		}
	} catch {}
}

export { D, loadData };
export { save };

export { bucket };
