import { describe, expect, test } from 'vitest';
import { compareVersions, needsUpdate, tidyVersion } from '../src/versions.js';

describe('compareVersions', () => {
	test.each([
		['1.10.0', '1.9.0', 1],
		['v1.2', '1.2.0', 0],
		['1.2', '1.2.1', -1]
	])('%s vs %s', (a, b, expected) => {
		expect(compareVersions(a, b)).toBe(expected);
	});
});

test('tidyVersion drops the v and trailing .0 past the second part', () => {
	expect(tidyVersion('v1.2.0')).toBe('1.2');
	expect(tidyVersion('1.0.0.0')).toBe('1.0');
	expect(tidyVersion(undefined)).toBe('');
});

test('needsUpdate only for installed apps here with a newer release', () => {
	const app = { here: true, installed: true, selfUpdates: false, latest: '1.3', version: '1.2' };
	expect(needsUpdate(app)).toBe(true);
	expect(needsUpdate({ ...app, selfUpdates: true })).toBe(false);
	expect(needsUpdate({ ...app, latest: '' })).toBe(false);
});
