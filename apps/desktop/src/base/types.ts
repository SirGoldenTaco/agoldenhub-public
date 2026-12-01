// The shapes the desktop app passes around. Type-only: this file has no runtime code.
import type { BrowserWindow, Tray } from 'electron';
import type { ChildProcess } from 'node:child_process';

/** the file an app ships for this computer (apps/ui/static/catalog.json "win"; on Linux made from "linux") */
interface WinFile {
	exe: string;
	folder: string;
	data?: string;
	home?: string;
	/** the release gives the app's whole folder, zipped */
	zip?: string;
	/** runs as a Windows service: no stopping or moving it from here */
	service?: boolean;
}

interface LinuxFile {
	file: string;
	data: string;
	home?: string;
}

/** one entry of apps/ui/static/catalog.json */
export interface App {
	key: string;
	name: string;
	icon: string;
	desc: string;
	repo: string;
	source?: string;
	installUrl?: string;
	installHint?: string;
	win?: WinFile | null;
	linux?: LinuxFile;
	/** the Android app (read by Hub.java), false: none */
	android?: { package: string; apk: string } | false;
	/** the systems it has, for the "Windows and Android only" label (made when the catalog loads) */
	on: string[];
}

/** an app that has a file for this computer */
export type HereApp = App & { win: WinFile };

/** what GitHub last said about an app's newest release (hub.json "latest") */
export interface Latest {
	version?: string;
	url?: string;
	size?: number;
	sha?: string;
	at?: number;
	etag?: string;
	asset?: string;
	error?: string;
}

interface InstalledVersion {
	version: string;
	path: string;
	sig?: string;
}

export interface UseDay {
	min: number;
	opens: number;
}

/** hub.json: what the app remembers between runs */
export interface Settings {
	notify: boolean;
	useTrack: boolean;
	shortcut: boolean;
	startup: boolean;
	menu?: boolean;
	installDir?: string;
	paths: Record<string, string>;
	latest: Record<string, Latest>;
	checkedAt: number;
	notified: Record<string, string>;
	installedVer: Record<string, InstalledVersion>;
	admin?: Record<string, boolean>;
	use?: Record<string, Record<string, UseDay>>;
	lastOpened?: Record<string, number>;
	lastFront?: Record<string, number>;
	verCache?: Record<string, { sig: string; v: string }>;
}

/** the optional parts of Settings that are objects keyed by name */
export type SettingsBucket = 'admin' | 'use' | 'lastOpened' | 'lastFront' | 'verCache';

/** what status() tells the page and the tray menu about one app */
export interface AppStatus {
	key: string;
	name: string;
	icon: string;
	desc: string;
	repo: string;
	platforms: 'both' | 'windows' | 'android';
	onlyOn: string;
	here: boolean;
	installed: boolean;
	path: string;
	version: string;
	latest: string;
	latestError: string;
	selfUpdates: boolean;
	installUrl: string;
	installHint: string;
	fixedPlace: boolean;
	service: boolean;
	use: number;
	last: number;
	running: boolean;
	admin: boolean;
	adminCan: string[];
	/** installed here and GitHub has a newer version: the page shows this instead of comparing versions itself */
	updatable: boolean;
}

export interface Status {
	platform: 'linux' | 'windows';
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
	checkedAt: number;
	apps: AppStatus[];
}

/** What several modules share and change while the app runs (see base/index.ts) */
export interface SharedState {
	win: BrowserWindow | null;
	tray: Tray | null;
	quitting: boolean;
	token: string;
	rootOk: boolean | null;
	lastApps: AppStatus[];
	fgProc: ReturnType<typeof setInterval> | null;
	exeMap: Record<string, string> | null;
}

export type { ChildProcess };

/** the answer of run(): `ok` is false when the program failed or ran out of time */
export interface RunResult {
	ok: boolean;
	out: string;
}
