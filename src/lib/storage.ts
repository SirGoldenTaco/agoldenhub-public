// What this device remembers (localStorage). Storage can be missing or full, so nothing here ever throws:
// a failed read gives the fallback, a failed write is ignored.

/** @param {string} key @param {string | null} [fallback] */
export function read(key, fallback = null) {
	try {
		return localStorage.getItem(key) ?? fallback;
	} catch {
		return fallback;
	}
}

/** @param {string} key @param {string | number} value */
export function write(key, value) {
	try {
		localStorage.setItem(key, String(value));
	} catch {}
}

/** @param {string} key */
export function remove(key) {
	try {
		localStorage.removeItem(key);
	} catch {}
}

/** @param {string} key @returns {any} the stored value, or null when there is none or it can't be read */
export function readJson(key) {
	try {
		return JSON.parse(read(key) || 'null');
	} catch {
		return null;
	}
}

/** @param {string} key @param {unknown} value */
export function writeJson(key, value) {
	try {
		write(key, JSON.stringify(value));
	} catch {}
}
