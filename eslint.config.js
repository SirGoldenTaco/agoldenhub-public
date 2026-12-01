import js from '@eslint/js';
import globals from 'globals';
import svelte from 'eslint-plugin-svelte';
import ts from 'typescript-eslint';

export default ts.config(
	{
		ignores: [
			'**/node_modules/',
			'**/.svelte-kit/',
			'**/.turbo/',
			'apps/android/',
			'apps/ui/build/',
			'apps/desktop/out/',
			'apps/desktop/page/',
			'apps/desktop/dist/'
		]
	},
	js.configs.recommended,
	...ts.configs.strictTypeChecked,
	...svelte.configs['flat/recommended'],
	{
		languageOptions: {
			parserOptions: {
				projectService: {
					allowDefaultProject: [
						'*.mjs',
						'apps/*/*.mjs',
						'apps/*/*.config.ts',
						'apps/desktop/*.cjs',
						'apps/desktop/helper/*.cjs',
						'apps/desktop/scripts/*.mjs'
					]
				},
				extraFileExtensions: ['.svelte'],
				tsconfigRootDir: import.meta.dirname
			}
		},
		rules: {
			// plain strings use '…'; a backtick string is only for ${…}; joining with + becomes a template
			quotes: ['error', 'single', { avoidEscape: true, allowTemplateLiterals: false }],
			'prefer-template': 'error',
			'no-useless-concat': 'error',
			'no-restricted-syntax': [
				'error',
				{
					// quotes alone lets a multi-line backtick string with no ${…} through
					selector:
						'TemplateLiteral[expressions.length=0]:not(TaggedTemplateExpression > TemplateLiteral)',
					message: 'A backtick string needs a ${…}; use a quoted string.'
				}
			],
			'no-empty': ['error', { allowEmptyCatch: true }],
			'@typescript-eslint/restrict-template-expressions': ['error', { allowNumber: true }],
			// the settings and status tables are dictionaries keyed by app key: deleting an entry is how they shrink
			'@typescript-eslint/no-dynamic-delete': 'off'
		}
	},
	{
		files: ['**/*.svelte', '**/*.svelte.ts'],
		languageOptions: { parserOptions: { parser: ts.parser } }
	},
	{
		files: ['apps/desktop/**', '**/*.mjs', '**/*.config.*'],
		languageOptions: { globals: globals.node }
	},
	{ files: ['apps/ui/src/**'], languageOptions: { globals: globals.browser } },
	{
		files: ['**/*.cjs', '**/*.mjs', '**/*.js'],
		extends: [ts.configs.disableTypeChecked],
		rules: { '@typescript-eslint/no-require-imports': 'off' },
		languageOptions: { globals: globals.node }
	}
);
