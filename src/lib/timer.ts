// Waiting, in the two shapes the app needs.

/** @param {number} ms @returns {Promise<void>} */
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** One pending timeout that starting again replaces. */
export class Timer {
	#id;

	/** @param {() => void} callback @param {number} ms */
	start(callback, ms) {
		this.stop();
		this.#id = setTimeout(callback, ms);
	}

	stop() {
		clearTimeout(this.#id);
	}
}
