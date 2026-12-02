import { base, globals, ts } from '@agoldenhub/eslint-config';

export default ts.config(
	{ ignores: ['out/', 'dist/'] },
	...base(import.meta.dirname, ['*.cjs']),
	// the Electron main process and its build config: Node
	{ languageOptions: { globals: globals.node } }
);
