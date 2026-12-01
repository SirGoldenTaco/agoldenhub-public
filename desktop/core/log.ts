import path from 'node:path';
import fs from 'node:fs';
import { app } from 'electron';
const ulogFile = (): string => path.join(app.getPath('userData'), 'update-log.txt');
function ulog(m: string): void {
	try {
		const line = `${new Date().toISOString().replace('T', ' ').slice(0, 19)}  ${m}\n`;
		fs.appendFileSync(ulogFile(), line);
		const L = fs.readFileSync(ulogFile(), 'utf8').split('\n');
		if (L.length > 560) fs.writeFileSync(ulogFile(), L.slice(-501).join('\n')); // only the last 500 lines are kept
	} catch {}
}

export { ulog, ulogFile };
