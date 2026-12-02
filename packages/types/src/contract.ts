// What the host (packages/desktop/src/core/status.ts, or the Android app's Hub.java) sends back for "status". The
// answer is `unknown` when it arrives; parseHubInfo in @agoldenhub/svelte-components/utils turns it into these.

export type Platform = 'windows' | 'linux' | 'android';

export interface AppEntry {
	key: string;
	name: string;
	/** an emoji, shown when the app has no icon file of its own */
	icon: string;
	desc: string;
	/** the GitHub repo of the app */
	repo: string;
	/** which devices have a version of it */
	platforms: 'both' | 'windows' | 'android';
	/** Linux: "X only" when only some systems have it, else "" */
	onlyOn: string;
	/** has this device a version of it? */
	here: boolean;
	installed: boolean;
	path: string;
	version: string;
	/** the newest version on GitHub, "" when unknown (or for apps that update themselves) */
	latest: string;
	latestError: string;
	selfUpdates: boolean;
	/** installed, and GitHub has a newer version (the host compares the versions) */
	updatable: boolean;
	installUrl: string;
	installHint: string;
	fixedPlace: boolean;
	service: boolean;
	/** how much it is used, to sort by */
	use: number;
	/** when it was last opened (ms), 0: never */
	last: number;
	running: boolean;
	/** "Run as administrator" is on */
	admin: boolean;
	/** what the app gains from running as administrator */
	adminCan: string[];
}

export interface HubInfo {
	/** '' before the first answer */
	platform: Platform | '';
	menu: boolean;
	installDir: string;
	installCustom: boolean;
	installDefault: string;
	version: string;
	hasToken: boolean;
	notify: boolean;
	useTrack: boolean;
	shortcut: boolean;
	startup: boolean;
	root: boolean;
	auto: boolean;
	/** when GitHub was last asked (ms), 0: never */
	checkedAt: number;
	apps: AppEntry[];
}

/** the switches of Settings that the host keeps (and `settings` saves) */
export type BooleanSetting =
	'notify' | 'startup' | 'useTrack' | 'shortcut' | 'menu' | 'root' | 'auto';

export interface InstallProgress {
	pct: number;
	text: string;
}

export interface InstallResult {
	ok: boolean;
	skipped?: boolean;
	note: string;
}

/** what the desktop app's status() answers: HubInfo without the Android-only switches */
export type DesktopStatus = Omit<HubInfo, 'platform' | 'root' | 'auto'> & {
	platform: 'windows' | 'linux';
};
