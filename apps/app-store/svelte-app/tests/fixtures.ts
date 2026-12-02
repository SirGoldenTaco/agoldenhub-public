// Test data shared by the ui tests
import type { AppEntry } from '#lib/contract/index.js';

/** an installed, up-to-date app here, with whatever is changed */
export const app = (over: Partial<AppEntry> = {}): AppEntry => ({
	key: 'x',
	name: 'X',
	icon: '',
	desc: '',
	repo: '',
	platforms: 'both',
	onlyOn: '',
	here: true,
	installed: true,
	path: '',
	version: '1.0',
	latest: '1.0',
	latestError: '',
	selfUpdates: false,
	updatable: false,
	installUrl: '',
	installHint: '',
	fixedPlace: false,
	service: false,
	use: 0,
	last: 0,
	running: false,
	admin: false,
	adminCan: [],
	...over
});
