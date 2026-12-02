// Reading the host's "status" answer: it is `unknown` when it arrives, parseHubInfo turns it into a HubInfo. The
// shapes are in @agoldenhub/types (docs: packages/types/docs/contract.md).
import type { AppEntry, HubInfo, Platform } from '@agoldenhub/types';
import { asNumber, asString, asStrings, isRecord } from './guards.js';

export const emptyHubInfo = (): HubInfo => ({
	platform: '',
	menu: false,
	installDir: '',
	installCustom: false,
	installDefault: '',
	version: '',
	hasToken: false,
	notify: false,
	useTrack: false,
	shortcut: false,
	startup: false,
	root: false,
	auto: false,
	checkedAt: 0,
	apps: []
});

function isPlatform(value: unknown): value is Platform {
	return value === 'windows' || value === 'linux' || value === 'android';
}

function parseApp(raw: unknown): AppEntry | null {
	if (!isRecord(raw) || typeof raw.key !== 'string') return null;
	const platforms = raw.platforms;
	return {
		key: raw.key,
		name: asString(raw.name),
		icon: asString(raw.icon),
		desc: asString(raw.desc),
		repo: asString(raw.repo),
		platforms: platforms === 'both' || platforms === 'windows' ? platforms : 'android',
		onlyOn: asString(raw.onlyOn),
		here: !!raw.here,
		installed: !!raw.installed,
		path: asString(raw.path),
		version: asString(raw.version),
		latest: asString(raw.latest),
		latestError: asString(raw.latestError),
		selfUpdates: !!raw.selfUpdates,
		updatable: !!raw.updatable,
		installUrl: asString(raw.installUrl),
		installHint: asString(raw.installHint),
		fixedPlace: !!raw.fixedPlace,
		service: !!raw.service,
		use: asNumber(raw.use),
		last: asNumber(raw.last),
		running: !!raw.running,
		admin: !!raw.admin,
		adminCan: asStrings(raw.adminCan)
	};
}

/** the host's answer to "status" (or the copy of it kept from last time); null when it isn't one */
export function parseHubInfo(raw: unknown): HubInfo | null {
	if (!isRecord(raw)) return null;
	const apps: AppEntry[] = [];
	if (Array.isArray(raw.apps))
		for (const entry of raw.apps) {
			const app = parseApp(entry);
			if (app) apps.push(app);
		}
	return {
		platform: isPlatform(raw.platform) ? raw.platform : '',
		menu: !!raw.menu,
		installDir: asString(raw.installDir),
		installCustom: !!raw.installCustom,
		installDefault: asString(raw.installDefault),
		version: asString(raw.version),
		hasToken: !!raw.hasToken,
		notify: !!raw.notify,
		useTrack: !!raw.useTrack,
		shortcut: !!raw.shortcut,
		startup: !!raw.startup,
		root: !!raw.root,
		auto: !!raw.auto,
		checkedAt: asNumber(raw.checkedAt),
		apps
	};
}
