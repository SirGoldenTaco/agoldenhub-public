// The rules every workspace shares. An app's eslint.config.js spreads `base(import.meta.dirname, …)` and adds its own
// parts (Svelte for apps/ui, Node globals for apps/desktop).
import js from '@eslint/js';
import globals from 'globals';
import ts from 'typescript-eslint';

export { globals, ts };

/**
 * @param {string} tsconfigRootDir the app's own folder (import.meta.dirname of its eslint.config.js)
 * @param {string[]} [allowDefaultProject] files outside every tsconfig that still get type-aware linting
 * @returns {import('typescript-eslint').ConfigArray}
 */
export function base(tsconfigRootDir, allowDefaultProject = []) {
	return ts.config(
		{ ignores: ['node_modules/', '.turbo/'] },
		js.configs.recommended,
		...ts.configs.strictTypeChecked,
		{
			languageOptions: {
				parserOptions: { projectService: { allowDefaultProject }, tsconfigRootDir }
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
			// config files and build scripts: Node, and no type information
			files: ['**/*.cjs', '**/*.mjs', '**/*.js'],
			extends: [ts.configs.disableTypeChecked],
			rules: { '@typescript-eslint/no-require-imports': 'off' },
			languageOptions: { globals: globals.node }
		}
	);
}
