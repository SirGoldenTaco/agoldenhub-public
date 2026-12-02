// npm start: build and run the desktop app for this computer's system (apps/app-store/windows on Windows, apps/app-store/linux-appimage
// elsewhere). Both run the same @agoldenhub/desktop code; only their packaging differs.
import { spawnSync } from 'node:child_process';

const app =
	process.platform === 'win32'
		? '@agoldenhub/app-store-windows'
		: '@agoldenhub/app-store-linux-appimage';
const { status } = spawnSync('npx', ['turbo', 'run', 'start', `--filter=${app}`], {
	stdio: 'inherit',
	shell: process.platform === 'win32'
});
process.exit(status ?? 1);
