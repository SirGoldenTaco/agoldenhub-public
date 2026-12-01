import svelte from 'eslint-plugin-svelte';
import { base, globals, ts } from '@agoldenhub/eslint-config';

export default ts.config(
	{ ignores: ['build/', '.svelte-kit/'] },
	...base(import.meta.dirname, ['*.mjs']),
	...svelte.configs['flat/recommended'],
	{
		languageOptions: { parserOptions: { extraFileExtensions: ['.svelte'] } }
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts'],
		languageOptions: { parserOptions: { parser: ts.parser } }
	},
	{ files: ['src/**'], languageOptions: { globals: globals.browser } }
);
