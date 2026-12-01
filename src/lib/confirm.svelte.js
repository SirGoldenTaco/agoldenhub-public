// "Press again to be sure": a button that only acts on its Nth press, each one within `windowMs` of the last.
import { Timer } from './timer.js';

export class PressToConfirm {
	#needed;
	#windowMs;
	#timer = new Timer();
	/** presses still missing */
	left = $state(0);

	/** @param {number} needed presses in all @param {number} windowMs how long a press waits for the next */
	constructor(needed, windowMs) {
		this.#needed = needed;
		this.#windowMs = windowMs;
		this.left = needed;
	}

	/** at least one press is in, and the rest are awaited */
	get isArmed() {
		return this.left < this.#needed;
	}

	/** @returns {boolean} true on the last press (and it starts over) */
	press() {
		this.left--;
		if (this.left > 0) {
			this.#timer.start(() => this.disarm(), this.#windowMs);
			return false;
		}
		this.disarm();
		return true;
	}

	disarm() {
		this.#timer.stop();
		this.left = this.#needed;
	}
}
