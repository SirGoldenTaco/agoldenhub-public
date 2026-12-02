import { gh, pageRun } from '../core/index.js';
import fs from 'node:fs';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
/** tells the page how far an install is (window.hubProgress, see apps/app-store/svelte-app/src/lib/components/hub/start.ts) */
function progress(key: string, pct: number, text: string): void {
	void pageRun(
		`window.hubProgress&&window.hubProgress(${JSON.stringify(key)},${pct},${JSON.stringify(text)})`
	);
}
async function download(key: string, url: string, dest: string): Promise<void> {
	// gives up when nothing arrives for 30 seconds (connecting, or in the middle), instead of hanging forever
	const stop = new AbortController();
	let idle: ReturnType<typeof setTimeout> | undefined;
	const alive = () => {
		clearTimeout(idle);
		idle = setTimeout(() => {
			stop.abort();
		}, 30000);
	};
	let out: fs.WriteStream | null = null;
	try {
		alive();
		// Not net.fetch: it sends the Authorization header on to the download host after the redirect, and it rejects
		// redirect: 'manual'. The redirect is followed by hand below, without the token.
		let res = await fetch(url, {
			headers: gh('application/octet-stream'),
			redirect: 'manual',
			signal: stop.signal
		});
		if (res.status >= 300 && res.status < 400) {
			alive();
			const next = res.headers.get('location');
			if (!next) throw new Error(`The download failed (${res.status}).`);
			res = await fetch(next, { signal: stop.signal });
		}
		if (!res.ok) throw new Error(`The download failed (${res.status}).`);
		const total = Number(res.headers.get('content-length')) || 0;
		await mkdir(path.dirname(dest), { recursive: true });
		if (!res.body) throw new Error('The download failed (no data).');
		const file = fs.createWriteStream(dest);
		out = file;
		let done = 0,
			last = -1;
		const reader = res.body.getReader();
		for (;;) {
			const next = await reader.read();
			if (next.done) break;
			const chunk: unknown = next.value;
			if (!(chunk instanceof Uint8Array)) throw new Error('The download failed (unexpected data).');
			alive();
			if (!file.write(chunk))
				await new Promise<void>((r) =>
					file.once('drain', () => {
						r();
					})
				);
			done += chunk.length;
			const pct = total ? Math.floor((done * 100) / total) : 0;
			if (pct !== last) {
				last = pct;
				progress(key, pct, `Downloading… ${pct}%`);
			}
		}
		clearTimeout(idle);
		await new Promise<void>((r, j) =>
			file.end((e?: Error | null) => {
				if (e) j(e);
				else r();
			})
		);
	} catch (e) {
		if (out) out.destroy();
		if (stop.signal.aborted)
			throw new Error(
				'The download stopped (no answer for 30 seconds). Check the connection and try again.',
				{ cause: e }
			);
		throw e;
	} finally {
		clearTimeout(idle);
	}
}

export { download, progress };
