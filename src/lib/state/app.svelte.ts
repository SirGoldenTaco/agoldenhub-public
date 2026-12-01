// What the features of the page share with each other.
import { read, write } from '#lib/storage.js';

const inBrowser = typeof window !== 'undefined';

export const isFrench = inBrowser && /^fr/i.test(document.documentElement.lang || '');

const INSTALL_NOW_KEY = 'ag-upd-now';
class Updates {
	/** Settings → Updates → "Install right away when I press Check for updates" */
	installNow = $state(inBrowser && read(INSTALL_NOW_KEY) === '1');

	setInstallNow(on: boolean): void {
		this.installNow = on;
		write(INSTALL_NOW_KEY, on ? '1' : '0');
	}
}
export const updates = new Updates();
