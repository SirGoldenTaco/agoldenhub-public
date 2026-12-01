// The trust boundary between the page and the machine. Nothing here touches Electron or the disk, so it is testable
// alone (test/security.test.js). Everything the page sends is untrusted input until it passed through here.

/** Only http(s) goes to the user's browser; no file:, javascript:, custom protocol handlers, or malformed URLs. */
function isWebUrl(url) {
	try {
		const { protocol } = new URL(String(url));
		return protocol === 'https:' || protocol === 'http:';
	} catch {
		return false;
	}
}

/** The page may reload itself (a new language) but never leave the app's own file:// pages. */
function isInternalNavigation(url, currentUrl) {
	const bare = (u) => String(u).split('#')[0];
	return bare(url) === bare(currentUrl) || String(url).startsWith('file://');
}

/**
 * Only the app's own window may call in: the sender's main frame must be the built page (file://…/ui-build/index.html),
 * never a page that navigated or embedded elsewhere.
 * @param {{ senderFrame?: { url?: string } | null }} event an ipcMain event
 * @param {string} pageUrl file:// URL of the built page
 */
function isTrustedSender(event, pageUrl) {
	const url = event?.senderFrame?.url;
	if (typeof url !== 'string') return false;
	const bare = (u) => u.split('#')[0].split('?')[0];
	return bare(url) === bare(pageUrl);
}

/**
 * A call table the page can reach: only its own entries (never `constructor`, `__proto__`, …), arguments are always a
 * plain object, and every failure becomes `{ error }` instead of a thrown error that leaks a stack.
 * @param {Record<string, (args: any) => any>} table
 * @returns {(name: unknown, args: unknown) => Promise<any>}
 */
function createRouter(table) {
	return async (name, args) => {
		if (typeof name !== 'string' || !Object.hasOwn(table, name)) return { error: 'Not found' };
		const plain = args && typeof args === 'object' && !Array.isArray(args) ? args : {};
		try {
			return await table[name](plain);
		} catch (e) {
			return { error: (e && e.message) || 'Something went wrong.' };
		}
	};
}

export { isWebUrl, isInternalNavigation, isTrustedSender, createRouter };
