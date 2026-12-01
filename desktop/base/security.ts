// The trust boundary between the page and the machine. Nothing here touches Electron or the disk, so it is testable
// alone (test/security.test.js). Everything the page sends is untrusted input until it passed through here.

/** Only http(s) goes to the user's browser; no file:, javascript:, custom protocol handlers, or malformed URLs. */
function isWebUrl(url: unknown): boolean {
	try {
		const { protocol } = new URL(String(url));
		return protocol === 'https:' || protocol === 'http:';
	} catch {
		return false;
	}
}

/** The page may reload itself (a new language) but never leave the app's own file:// pages. */
function isInternalNavigation(url: string, currentUrl: string): boolean {
	const bare = (u: string) => u.split('#')[0];
	return bare(url) === bare(currentUrl) || url.startsWith('file://');
}

/**
 * Only the app's own window may call in: the sender's main frame must be the built page (file://…/ui-build/index.html),
 * never a page that navigated or embedded elsewhere.
 * @param event an ipcMain event
 * @param pageUrl file:// URL of the built page
 */
function isTrustedSender(
	event: { senderFrame?: { url?: string } | null },
	pageUrl: string
): boolean {
	const url = event.senderFrame?.url;
	if (typeof url !== 'string') return false;
	const bare = (u: string) => u.split('#')[0]?.split('?')[0];
	return bare(url) === bare(pageUrl);
}

/** What the page sends with a call: untrusted, so every value is `unknown` until a helper below narrows it. */
type CallArgs = Record<string, unknown>;
type CallTable = Record<string, (args: CallArgs) => unknown>;

/** a string argument, '' when it is missing or isn't a string */
const argStr = (args: CallArgs, name: string): string => {
	const v = args[name];
	return typeof v === 'string' ? v : '';
};
/** a boolean argument: true only for `true` */
const argBool = (args: CallArgs, name: string): boolean => args[name] === true;

const isRecord = (v: unknown): v is Record<string, unknown> =>
	typeof v === 'object' && v !== null && !Array.isArray(v);

/**
 * A call table the page can reach: only its own entries (never `constructor`, `__proto__`, …), arguments are always a
 * plain object, and every failure becomes `{ error }` instead of a thrown error that leaks a stack.
 */
function createRouter(table: CallTable): (name: unknown, args: unknown) => Promise<unknown> {
	return async (name, args) => {
		if (typeof name !== 'string' || !Object.hasOwn(table, name)) return { error: 'Not found' };
		const handler = table[name];
		if (!handler) return { error: 'Not found' };
		try {
			return await handler(isRecord(args) ? args : {});
		} catch (e) {
			return { error: e instanceof Error && e.message ? e.message : 'Something went wrong.' };
		}
	};
}

export { isWebUrl, isInternalNavigation, isTrustedSender, createRouter, argStr, argBool, isRecord };
export type { CallArgs, CallTable };
