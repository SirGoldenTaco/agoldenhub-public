import type { AppEntry } from '@agoldenhub/shared';
import { expect, test } from 'vitest';
import { appStatus, listOrder } from '#lib/components/hub/model.js';

const app = (over: Partial<AppEntry>): AppEntry => ({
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

test('appStatus trusts the host’s updatable flag', () => {
	expect(appStatus(app({ updatable: true }), 'windows').kind).toBe('upd');
	expect(appStatus(app({}), 'windows').kind).toBe('ok');
	expect(appStatus(app({ installed: false }), 'windows').kind).toBe('none');
});

test('listOrder puts the hub first, then updates', () => {
	const order = listOrder(
		[app({ key: 'a' }), app({ key: 'b', updatable: true }), app({ key: 'hub' })],
		'windows',
		''
	).map((a) => a.key);
	expect(order).toEqual(['hub', 'b', 'a']);
});
