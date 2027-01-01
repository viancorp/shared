import {existsSync, readdirSync, readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {type AST, parse} from 'svelte/compiler';
import {describe, expect, it} from 'vitest';
import {components, propsOf, readmes} from '../../scripts/readmes.js';

const files = readmes();
const all = components();
const docs = [...files.keys()].filter(file => file.startsWith('docs/'));

/** `Card` and its parts, with the name of their props: `Card.Title` has `CardTitleProps`. */
const propsNames = new Map(all.flatMap(({name, parts}) => [
	[name, `${name}Props`] as const,
	...parts.map(part => [`${name}.${part}`, name === 'MonthGrid' ? 'MonthItemProps' : `${name}${part}Props`] as const),
]));

const withoutCode = (text: string) => text.replace(/```[\s\S]*?```/g, '');

/** As GitHub names the headings of a file */
function anchorsOf(text: string): string[] {
	const seen = new Map<string, number>();

	return [...withoutCode(text).matchAll(/^#+ (.+)$/gm)].map(([, heading]) => {
		const slug = heading.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replaceAll(' ', '-');
		const count = seen.get(slug) ?? 0;
		seen.set(slug, count + 1);

		return count ? `${slug}-${count}` : slug;
	});
}

it('says what the code says: run `pnpm readmes`', () => {
	const old = [...files].filter(([file, text]) => readFileSync(file, 'utf8') !== text).map(([file]) => file);

	expect(old).toEqual([]);
});

it('has a readme for each component, and none for what is gone', () => {
	expect(all.length).toBeGreaterThan(60);

	const named = readdirSync('docs').filter(file => /^[A-Z]/.test(file)).map(file => file.replace('.md', ''));
	expect(named.sort()).toEqual(all.map(({name}) => name).sort());

	for (const {name} of all) expect(files.get('README.md')).toContain(`| [${name}](docs/${name}.md) |`);
});

it('explains every parameter', () => {
	const silent = [...propsNames.values()].flatMap(type => [...propsOf(type).members.values()].filter(({text}) => !text).map(({name}) => `${type}.${name}`));

	expect(silent).toEqual([]);
});

describe.each(all)('$name', ({name, parts}) => {
	const text = files.get(`docs/${name}.md`) ?? '';

	it('has the format of all', () => {
		expect(text).toMatch(new RegExp(`^# ${name}\n\n[^\n]+\\.\n\n## Example\n\n\`\`\`svelte\n[\\s\\S]+?\n\`\`\`\n\n## Parameters\n\n<!-- props: ${name}Props -->\n`));
		expect(text.endsWith('\n---\n\n[All components](../README.md#components)\n')).toBe(true);

		for (const part of parts) expect(text).toMatch(new RegExp(`\n## ${name}\\.${part}\n\n[^\n]+\n\n<!-- props: ${propsNames.get(`${name}.${part}`)} -->\n`));
	});
});

/** All components in a piece of code, with the names of what they are given */
function usesOf(code: string): {name: string, given: string[]}[] {
	const uses: {name: string, given: string[]}[] = [];

	(function walk(node: unknown) {
		if (Array.isArray(node)) return node.forEach(walk);
		if (!node || typeof node !== 'object') return;

		const {type, name, attributes, fragment} = node as AST.Component;

		if (type === 'Component') {
			const snippets = fragment.nodes.filter(child => child.type === 'SnippetBlock').map(child => child.expression.name);
			const named = attributes.flatMap(attribute => attribute.type === 'Attribute' || attribute.type === 'BindDirective' ? [attribute.name] : []);
			uses.push({name, given: [...named, ...snippets]});
		}

		Object.values(node).forEach(walk);
	})(parse(code, {modern: true}).fragment);

	return uses;
}

const SPACING = /^([mp][xytrbl]?|width|minWidth|maxWidth)$/;
/** Attributes of elements that the examples use */
const ATTRIBUTE = /^(aria-.+|data-.+|class|style|id|type|src|rows|disabled|placeholder|autocomplete|autofocus|onclick)$/;

it('has examples with parameters that exist', () => {
	const wrong = [...docs, 'README.md'].flatMap(file => [...files.get(file)!.matchAll(/```svelte\n([\s\S]*?)```/g)].flatMap(([, code]) => usesOf(code).flatMap(({name, given}) => {
		const type = propsNames.get(name);
		// An icon or a menu of the app
		if (!type) return [];

		const {members, hasSpacing, hasRest} = propsOf(type);

		return given
			.filter(prop => !members.has(prop) && !(hasSpacing && SPACING.test(prop)) && !(hasRest && ATTRIBUTE.test(prop)) && prop !== 'aria-label')
			.map(prop => `${file}: ${name} ${prop}`);
	})));

	expect(wrong).toEqual([]);
});

it('has a title for each column', () => {
	const empty = [...files].flatMap(([file, text]) => [...text.matchAll(/^(\|.*\|)\n\|(?: -+ \|)+$/gm)].filter(([, titles]) => /\|\s*\|/.test(titles)).map(([, titles]) => `${file}: ${titles}`));

	expect(empty).toEqual([]);
});

it('has links that lead somewhere', () => {
	const broken = [...files].flatMap(([file, text]) => [...withoutCode(text).matchAll(/\]\((?!https?:)([^)#]*)(?:#([^)]+))?\)/g)].flatMap(([link, path, anchor]) => {
		const target = path ? join(dirname(file), path) : file;
		const isThere = existsSync(target) && (!anchor || anchorsOf(files.get(target) ?? readFileSync(target, 'utf8')).includes(anchor));

		return isThere ? [] : [`${file}: ${link}`];
	}));

	expect(broken).toEqual([]);
});
