import { stop as stopHelper } from '../platform/aghelper.js';

/** app 'before-quit': stop the watchers and keep what use tracking noted since the last save. */
import { ulog } from '../core/log.js';
import { state } from '../core/state.js';
import { saveUsage, stopTracking } from '../core/usage.js';
export function quit() {
	ulog('aGoldenHub quits');
	state.quitting = true;
	try {
		stopTracking();
		stopHelper();
	} catch {}
	saveUsage();
}
