// Waiting, in the two shapes the app needs.

export const sleep = (ms: number): Promise<void> =>
	new Promise((resolve) => setTimeout(resolve, ms));

/** One pending timeout that starting again replaces. */
export class Timer {
	#id: ReturnType<typeof setTimeout> | undefined;

	start(callback: () => void, ms: number): void {
		this.stop();
		this.#id = setTimeout(callback, ms);
	}

	stop(): void {
		clearTimeout(this.#id);
	}
}
