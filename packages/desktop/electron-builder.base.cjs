/* Build time only: the electron-builder settings both desktop apps share. apps/windows and apps/linux-appimage each
 * have an electron-builder.config.cjs that spreads this and adds their own target. Not used by the app when it runs.
 * How it all fits together: docs/packaging.md. */
'use strict';
const path = require('path');

/** this package's folder: where its page/ (icons included) is */
const DESKTOP = __dirname;

/** @type {import('electron-builder').Configuration} */
const base = {
	appId: 'ca.sirgoldentaco.agoldenhub.public',
	productName: 'aGoldenHub',
	// the apps' package names are scoped (@agoldenhub/windows…); the packaged app keeps the plain name it always had,
	// which also names the Linux program and is one of the names platform/self.ts accepts as its own
	extraMetadata: { name: 'agoldenhub' },
	files: [
		// the app's own folder: its main.ts compiled, and the GitHub token CI writes (missing locally is fine)
		'out/**/*.js',
		'update-config.json',
		// workspace packages come in as production dependencies (@agoldenhub/desktop, @agoldenhub/shared): only
		// what runs. From this package: out/, preload.cjs, page/ without the parts the app doesn't load.
		'!node_modules/@agoldenhub/*/{src,.turbo,tsconfig.json,tsconfig.cjs.json,eslint.config.js,vitest.config.ts,tests,docs,scripts,README.md,electron-builder.base.cjs}',
		'!node_modules/@agoldenhub/*/**/*.{map,d.ts}',
		'!node_modules/@agoldenhub/desktop/page/{_app,icon.ico}'
	],
	directories: { output: 'dist' },
	// electron-builder never uploads; CI does
	publish: null
};

/** a file in this package's page/ (the window and app icons electron-builder needs as files) */
const pageFile = (/** @type {string} */ name) => path.join(DESKTOP, 'page', name);

module.exports = { base, pageFile };
