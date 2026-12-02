#!/usr/bin/env node
// Checks every relative link in the repo's tracked Markdown files: the target file or folder exists, and a #anchor
// into a Markdown file matches one of its headings (GitHub's slug rules). External links (http, mailto) are skipped.
// Usage: node .claude/skills/update-docs/scripts/check-links.mjs [file.md ...]   (default: all tracked *.md)
// Exit code 1 and one "file:line → target (reason)" line per broken link.
// Links that climb above the repo root are GitHub web routes (../../issues) and are skipped. Templates of
// `turbo gen app` (turbo/generators/templates/app/…) are checked from where they land: apps/<name>/….
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const root = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
const files = process.argv.length > 2
	? process.argv.slice(2).map((f) => path.resolve(f))
	: execFileSync('git', ['ls-files', '-z', '--', '*.md'], { cwd: root, encoding: 'utf8' })
			.split('\0')
			.filter(Boolean)
			.map((f) => path.join(root, f))
			.filter((f) => fs.existsSync(f));

/** GitHub heading slug: lower case, drop punctuation except - and _, spaces to - */
const slug = (heading) =>
	heading
		.trim()
		.toLowerCase()
		.replace(/`/g, '')
		.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/[^\p{L}\p{N}\s_-]/gu, '')
		.replace(/\s/g, '-');

const TEMPLATES = path.join(root, 'turbo', 'generators', 'templates', 'app');
/** the folder a file's relative links resolve from: a generator template's is its future place under apps/<name>/ */
const baseDir = (file) =>
	file.startsWith(TEMPLATES + path.sep)
		? path.join(root, 'apps', '_new-app', path.dirname(path.relative(TEMPLATES, file)))
		: path.dirname(file);

const NEW_APP = path.join(root, 'apps', '_new-app');
/** does the link target exist? inside the future app, a template (maybe with .hbs) stands in for the file */
function exists(dest) {
	if (fs.existsSync(dest)) return true;
	if (!dest.startsWith(NEW_APP + path.sep)) return false;
	const template = path.join(TEMPLATES, path.relative(NEW_APP, dest));
	return fs.existsSync(template) || fs.existsSync(`${template}.hbs`);
}

const anchorCache = new Map();
function anchorsOf(file) {
	if (!anchorCache.has(file)) {
		const seen = new Map();
		const set = new Set();
		let fence = false;
		for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
			if (/^\s*(```|~~~)/.test(line)) fence = !fence;
			const m = !fence && /^#{1,6}\s+(.*?)\s*#*\s*$/.exec(line);
			if (!m) continue;
			const base = slug(m[1]);
			const n = seen.get(base) ?? 0;
			seen.set(base, n + 1);
			set.add(n ? `${base}-${n}` : base);
		}
		anchorCache.set(file, set);
	}
	return anchorCache.get(file);
}

const broken = [];
const linkRe = /!?\[(?:[^\]\\]|\\.)*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g;
for (const file of files) {
	let fence = false;
	fs.readFileSync(file, 'utf8')
		.split('\n')
		.forEach((line, i) => {
			if (/^\s*(```|~~~)/.test(line)) fence = !fence;
			if (fence) return;
			const text = line.replace(/`[^`]*`/g, '');
			for (const [, raw] of text.matchAll(linkRe)) {
				if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) continue; // http:, mailto:, …
				const [target, anchor] = raw.split('#');
				const dest = target ? path.resolve(baseDir(file), decodeURI(target)) : file;
				if (path.relative(root, dest).startsWith('..')) continue; // a GitHub web route
				const where = `${path.relative(root, file)}:${i + 1} → ${raw}`;
				if (!exists(dest)) {
					broken.push(`${where} (no such file)`);
				} else if (anchor && dest.endsWith('.md') && fs.existsSync(dest) && !anchorsOf(dest).has(anchor.toLowerCase())) {
					broken.push(`${where} (no heading #${anchor})`);
				}
			}
		});
}

if (broken.length) {
	console.log(broken.join('\n'));
	console.log(`\n${broken.length} broken link(s) in ${files.length} file(s)`);
	process.exit(1);
}
console.log(`ok: links in ${files.length} file(s) resolve`);
