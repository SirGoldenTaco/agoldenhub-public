// Small things more than one file needed.
import fs from 'node:fs';
import { execFile } from 'node:child_process';

/** Linux (the AppImage side); everything else here is Windows */
export const LNX = process.platform === `linux`;
export const OSN = LNX ? `Linux` : `Windows`;
/** how messages call the machine the app runs on */
export const THIS_MACHINE = LNX ? `computer` : `PC`;

/** "{1}" is filled with the first value, "{2}" with the second… */
export const fill = (text, ...values) => text.replace(/\{(\d)\}/g, (_m, n) => values[n - 1]);

/** @param {number} ms */
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const isFileSync = (p) => {
	try {
		return !!p && fs.statSync(p).isFile();
	} catch {
		return false;
	}
};

export const isDirSync = (p) => {
	try {
		return !!p && fs.statSync(p).isDirectory();
	} catch {
		return false;
	}
};

export const isFile = async (p) => {
	try {
		return !!p && (await fs.promises.stat(p)).isFile();
	} catch {
		return false;
	}
};

/** Runs a program without a window. Never rejects: `ok` is false when it failed or ran out of time (15 s unless told). */
export function run(file, args, options = {}) {
	return new Promise((resolve) =>
		execFile(file, args, { windowsHide: true, timeout: 15000, ...options }, (err, stdout) =>
			resolve({ ok: !err, out: String(stdout || ``) })
		)
	);
}
