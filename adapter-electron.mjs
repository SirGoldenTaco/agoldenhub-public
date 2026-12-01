// SvelteKit adapter for the desktop app: writes the static page (adapter-static does that part) and then, when a
// target is given, packages it with electron-builder. What goes into the package is set in package.json "build".
import adapterStatic from '@sveltejs/adapter-static';

// the folder desktop/main.js, android/app/build.gradle and package.json "build.files" load the page from
const UI_DIR = 'ui-build';

/** @type {Record<'win' | 'linux', { platform: 'WINDOWS' | 'LINUX'; format: string }>} */
const TARGETS = {
	win: { platform: 'WINDOWS', format: 'portable' },
	linux: { platform: 'LINUX', format: 'AppImage' }
};

/**
 * @param {{ target?: keyof typeof TARGETS }} [options] no target: only the page is built
 * @returns {import('@sveltejs/kit').Adapter}
 */
export default function adapterElectron({ target } = {}) {
	if (target && !Object.hasOwn(TARGETS, target)) {
		throw new Error(
			`adapter-electron: unknown target "${target}" (use ${Object.keys(TARGETS).join(' or ')})`
		);
	}

	return {
		name: 'adapter-electron',
		async adapt(builder) {
			await adapterStatic({ pages: UI_DIR, assets: UI_DIR }).adapt(builder);
			if (!target) return;

			// loaded only here, so a page-only build never touches electron-builder
			const { build, Platform, Arch } = await import('electron-builder');
			const { platform, format } = TARGETS[target];

			builder.log.minor(`Packaging ${format} with electron-builder`);
			const files = await build({
				targets: Platform[platform].createTarget(format, Arch.x64),
				publish: 'never'
			});
			builder.log.success(`Packaged ${files.join(', ')}`);
		}
	};
}
