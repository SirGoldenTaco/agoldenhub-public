import type { AppStatus } from '../base/index.js';

const nums = (v: string | null | undefined): number[] =>
	String(v || '')
		.replace(/^v/, '')
		.split('.')
		.map((n) => parseInt(n, 10) || 0);
function cmp(a: string, b: string): number {
	const x = nums(a),
		y = nums(b);
	for (let i = 0; i < Math.max(x.length, y.length); i++)
		if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0) ? 1 : -1;
	return 0;
}
const tidy = (v: string | null | undefined): string => {
	const p = String(v || '')
		.trim()
		.split('.');
	while (p.length > 2 && p[p.length - 1] === '0') p.pop();
	return p.join('.');
};
/** an app entry from status() that has a newer version to install */
const needsUpdate = (x: AppStatus): boolean =>
	x.here &&
	x.installed &&
	!x.selfUpdates &&
	!!x.latest &&
	!!x.version &&
	cmp(x.latest, x.version) > 0;

export { cmp, needsUpdate, tidy };
