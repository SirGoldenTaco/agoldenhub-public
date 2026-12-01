import { base, globals, ts } from '@agoldenhub/eslint-config';

export default ts.config(
	{ ignores: ['out/', 'page/', 'dist/'] },
	...base(import.meta.dirname, ['*.cjs', '*.config.ts', 'helper/*.cjs', 'scripts/*.mjs']),
	// the Electron main process and its tests: Node
	{ languageOptions: { globals: globals.node } }
);
