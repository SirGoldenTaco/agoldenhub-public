/** `reg query` output as one row per value: the key it sits under, its name and its data. reg.exe separates the columns with four spaces. */
export function parseRegQuery(out) {
	const rows = [];
	let key = '';
	for (const line of String(out).split(/\r?\n/)) {
		if (/^HKEY_/i.test(line)) {
			key = line.trim();
			continue;
		}
		const m = /^\s{4}(.+?)\s{4}REG_\w+\s{4}(.*)$/.exec(line);
		if (m) rows.push({ key, name: m[1], data: m[2] });
	}
	return rows;
}
