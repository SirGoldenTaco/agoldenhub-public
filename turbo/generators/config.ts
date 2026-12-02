// `turbo gen run app`: scaffolds a new app as apps/<name>/{android,linux-appimage,windows}, the same three platform
// folders apps/app-store has, each a minimal shell that builds and runs on its own (a window / WebView showing a
// placeholder page). Templates: templates/app/. How to use it: CLAUDE.md#starting-a-new-app.
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import type { PlopTypes } from '@turbo/gen';

/** what turbo gen adds to the answers: where the repository is */
interface TurboData {
	turbo: { paths: { root: string } };
}
const rootOf = (data: unknown): string => (data as TurboData).turbo.paths.root;

/** the versions the shells' devDependencies use: the same as packages/desktop's, so a new app never drifts */
function versionsAt(root: string): Record<string, string> {
	const pkg: unknown = JSON.parse(
		fs.readFileSync(path.join(root, 'packages', 'desktop', 'package.json'), 'utf8')
	);
	const dev = (pkg as { devDependencies?: Record<string, string> }).devDependencies ?? {};
	return dev;
}

export default function generator(plop: PlopTypes.NodePlopAPI): void {
	// "golden-notes" -> "goldennotes": Java package and app id segments allow no dashes
	plop.setHelper('flat', (s: string) => s.replace(/[^a-z0-9]/g, ''));
	// {{ver "electron"}}: that devDependency's version in packages/desktop/package.json
	plop.setHelper('ver', (name: string, options: { data: { root: unknown } }) => {
		const v = versionsAt(rootOf(options.data.root))[name];
		if (!v) throw new Error(`turbo gen app: packages/desktop has no devDependency ${name}`);
		return v;
	});

	plop.setGenerator('app', {
		description: 'A new app: apps/<name>/{android,linux-appimage,windows}, each a minimal shell',
		prompts: [
			{
				type: 'input',
				name: 'name',
				message: 'Folder and package name (kebab-case, e.g. golden-notes):',
				validate: (input: string) =>
					/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(input) && input !== 'ui'
						? true
						: 'lowercase letters, digits and single dashes, starting with a letter (not "ui")'
			},
			{
				type: 'input',
				name: 'title',
				message: 'Product name (window title, exe / AppImage name, e.g. aGoldenNotes):',
				default: (answers: { name: string }) =>
					(plop.getHelper('pascalCase') as (s: string) => string)(answers.name),
				validate: (input: string) =>
					/^[A-Za-z][A-Za-z0-9]*$/.test(input) ? true : 'letters and digits, starting with a letter'
			}
		],
		actions: [
			(answers) => {
				const dir = path.join(rootOf(answers), 'apps', (answers as { name: string }).name);
				if (fs.existsSync(dir)) throw new Error(`${dir} already exists`);
				return `apps/${(answers as { name: string }).name}/ is free`;
			},
			{
				type: 'addMany',
				destination: '{{ turbo.paths.root }}/apps/{{ name }}',
				base: 'templates/app',
				templateFiles: 'templates/app/**',
				globOptions: { dot: true },
				abortOnFail: true
			},
			// links the three new workspaces (they're found by the "apps/*/*" workspace glob)
			(answers) => {
				execSync('npm install --no-audit --no-fund', { cwd: rootOf(answers), stdio: 'inherit' });
				return 'npm install: the new workspaces are linked';
			}
		]
	});
}
