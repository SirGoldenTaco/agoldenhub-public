import { net } from 'electron';
/** whose releases are asked (github.com/<OWNER>/<repo>) */
import { sleep } from './util.js';
import { state } from './state.js';
import { OSN } from './util.js';
import { APPS } from './catalog.js';
import { D } from './settings.js';
import { assetOf } from './locations.js';
import { save } from '../core/settings.js';
export const OWNER = 'SirGoldenTaco';
/** how old GitHub's answers may get before a background check asks again */
export const CHECK_EVERY = 3 * 3600 * 1000;
const gh = (accept) => ({
	Accept: accept,
	...(state.token ? { Authorization: 'Bearer ' + state.token } : {}),
	'User-Agent': 'aGoldenHub-' + OSN,
	'X-GitHub-Api-Version': '2022-11-28'
});
let latestBusy = null;
function fetchLatest() {
	return (
		latestBusy ||
		(latestBusy = fetchLatestNow().finally(() => {
			latestBusy = null;
		}))
	);
}
async function fetchLatestNow() {
	await Promise.all(
		APPS.filter((a) => a.source !== 'self').map(async (a) => {
			try {
				// a slow or dropped answer is asked for once more before this app is marked "couldn't reach GitHub"
				// "If-None-Match": when nothing changed GitHub answers 304 with no body (faster, and doesn't use up the hourly limit)
				const prev = D.latest[a.key] || {};
				const ask = () =>
					net.fetch(`https://api.github.com/repos/${OWNER}/${a.repo}/releases/latest`, {
						headers: Object.assign(
							gh('application/vnd.github+json'),
							prev.etag &&
								prev.version &&
								prev.url &&
								a.win &&
								prev.asset === assetOf(a) &&
								prev.sha !== undefined
								? { 'If-None-Match': prev.etag }
								: {}
						),
						signal: AbortSignal.timeout(15000)
					});
				let res;
				try {
					res = await ask();
					if (res.status >= 500 || res.status === 429) throw new TypeError('retry');
				} catch (e) {
					if (e.name !== 'TimeoutError' && e.name !== 'TypeError') throw e;
					await sleep(1200);
					res = await ask();
				}
				if (res.status === 304) {
					D.latest[a.key] = Object.assign({}, prev, { at: Date.now() });
					delete D.latest[a.key].error;
					return;
				}
				if (!res.ok)
					throw new Error(
						res.status === 404 || res.status === 401 || res.status === 403
							? "GitHub couldn't find this app's releases."
							: 'GitHub answered ' + res.status
					);
				const rel = await res.json();
				const asset = a.win && (rel.assets || []).find((x) => x.name === assetOf(a));
				// asset: which file name this answer was for. The answer GitHub said was unchanged ("304") was reused even after the
				// apps' Windows file names changed, so it kept "no Windows file" for the new names: it's only reused for the same name now.
				D.latest[a.key] = {
					version: String(rel.tag_name || '').replace(/^v/, ''),
					url: asset ? asset.url : '',
					size: asset ? asset.size : 0,
					sha:
						asset && asset.digest
							? String(asset.digest)
									.replace(/^sha256:/, '')
									.toLowerCase()
							: '',
					at: Date.now(),
					etag: res.headers.get('etag') || '',
					asset: assetOf(a)
				};
			} catch (e) {
				D.latest[a.key] = Object.assign({}, D.latest[a.key], {
					error:
						e.name === 'TimeoutError' || e.name === 'TypeError'
							? "Couldn't reach GitHub."
							: e.message
				});
				return;
			}
			delete D.latest[a.key].error;
		})
	);
	D.checkedAt = Date.now();
	save();
}

export { fetchLatest, gh, latestBusy };
