import { pageRun } from '../core/page.js';
import fs from 'node:fs';
import path from 'node:path';
import { gh } from '../core/github.js';
function progress(key, pct, text) {
	pageRun(
		`window.hubProgress&&window.hubProgress(${JSON.stringify(key)},${pct},${JSON.stringify(text)})`
	);
}
async function download(key, url, dest) {
	// gives up when nothing arrives for 30 seconds (connecting, or in the middle), instead of hanging forever
	const stop = new AbortController();
	let idle = null;
	const alive = () => {
		clearTimeout(idle);
		idle = setTimeout(() => stop.abort(), 30000);
	};
	let out = null;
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
			res = await fetch(res.headers.get('location'), { signal: stop.signal });
		}
		if (!res.ok) throw new Error('The download failed (' + res.status + ').');
		const total = Number(res.headers.get('content-length')) || 0;
		fs.mkdirSync(path.dirname(dest), { recursive: true });
		out = fs.createWriteStream(dest);
		let done = 0,
			last = -1;
		for await (const chunk of res.body) {
			alive();
			if (!out.write(chunk)) await new Promise((r) => out.once('drain', r));
			done += chunk.length;
			const pct = total ? Math.floor((done * 100) / total) : 0;
			if (pct !== last) {
				last = pct;
				progress(key, pct, 'Downloading… ' + pct + '%');
			}
		}
		clearTimeout(idle);
		await new Promise((r, j) => out.end((e) => (e ? j(e) : r())));
	} catch (e) {
		if (out) out.destroy();
		if (stop.signal.aborted)
			throw new Error(
				'The download stopped (no answer for 30 seconds). Check the connection and try again.'
			);
		throw e;
	} finally {
		clearTimeout(idle);
	}
}

export { download, progress };
