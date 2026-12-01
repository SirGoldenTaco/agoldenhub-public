import { stop as stopHelper } from '../platform/index.js';

/** app 'before-quit': stop the watchers and keep what use tracking noted since the last save. */
import { saveUsage, stopTracking, ulog } from '../core/index.js';
import { state } from '../base/index.js';
export function quit() {
	ulog('aGoldenHub quits');
	state.quitting = true;
	try {
		stopTracking();
		stopHelper();
	} catch {}
	saveUsage();
}
