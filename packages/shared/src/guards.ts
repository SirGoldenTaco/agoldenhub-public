// Checks for what comes over the bridge: the host's answers are `unknown` until they have been looked at here.

export function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/** what an error says (a thrown value is not always an Error) */
export function errorMessage(error: unknown): string {
	return error instanceof Error ? error.message : String(error);
}

export const asString = (value: unknown, fallback = ''): string =>
	typeof value === 'string' ? value : fallback;

export const asNumber = (value: unknown, fallback = 0): number =>
	typeof value === 'number' && Number.isFinite(value) ? value : fallback;

export const asStrings = (value: unknown): string[] =>
	Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string') : [];
