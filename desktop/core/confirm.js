import { dialog } from 'electron';
import { state } from '../base/index.js';

/**
 * A warning pop-up over the window with the safe answer (the second button) preselected.
 * @param {Electron.MessageBoxOptions} options
 * @returns {Promise<Electron.MessageBoxReturnValue>} `response` is 0 for the first button
 */
export function confirmBox(options) {
	return dialog.showMessageBox(state.win, {
		type: 'warning',
		noLink: true,
		defaultId: 1,
		cancelId: 1,
		...options
	});
}
