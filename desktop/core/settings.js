import path from 'node:path';
import fs from 'node:fs';
import { app } from 'electron';
const dataFile = () => path.join(app.getPath(`userData`), `hub.json`);
const D = {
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
function bucket(name) {
	return (D[name] ||= {});
}
function loadData() {
	try {
		Object.assign(D, JSON.parse(fs.readFileSync(dataFile(), `utf8`)));
	} catch {}
}
function save() {
	try {
		fs.mkdirSync(path.dirname(dataFile()), { recursive: true });
		// written beside the file, then renamed over it: a kill in the middle can't leave a half-written settings file
		const tmp = dataFile() + `.tmp`;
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
