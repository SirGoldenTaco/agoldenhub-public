/* Build time only: electron-builder settings for aGoldenTest's AppImage. desktopBase() is what every desktop app
 * shares (packages/desktop/electron-builder.base.cjs). */
'use strict';
const { desktopBase } = require('@agoldenhub/desktop/electron-builder');

/** @type {import('electron-builder').Configuration} */
module.exports = {
	...desktopBase({
		appId: 'ca.sirgoldentaco.goldentest',
		productName: 'aGoldenTest',
		name: 'golden-test',
		files: ['page/**']
	}),
	linux: {
		target: [{ target: 'AppImage', arch: ['x64'] }],
		category: 'Utility',
		artifactName: 'aGoldenTest.AppImage',
		syncDesktopName: true
	}
};
