import type {Locator, Page} from '@playwright/test';
import {expect, test} from './page.js';

const HEIGHT = 740;
const MENU = 59;

const box = async (target: Locator) => (await target.boundingBox())!;
const bottom = async (target: Locator) => { const {y, height} = await box(target); return y + height; };
const button = (page: Page, name: string) => page.getByRole('button', {name, exact: true});

test('the buttons of a page are 16 from the top and the side, 8 while it scrolls', async ({page, open}) => {
	await open('/places?page=long&menu=footer');
	const create = button(page, 'New');
	expect(await box(create)).toMatchObject({y: 16, height: 40});
	expect((await box(create)).x + (await box(create)).width).toBe(360 - 16);

	await page.evaluate(() => scrollTo(0, 400));
	expect((await box(create)).y).toBe(8);
	// Right below the bar, that has 8 below its buttons
	expect((await box(page.getByRole('columnheader', {name: 'Note'}))).y).toBe(8 + 40 + 8);
});

test('the end of a page is above the menu', async ({page, open}) => {
	await open('/places?page=long&menu=footer');
	await page.evaluate(() => scrollTo(0, 1e6));

	expect(await bottom(page.getByRole('table'))).toBeLessThan(HEIGHT - MENU - 15);
	expect(await bottom(page.getByRole('navigation', {name: 'Main'}))).toBe(HEIGHT);
	expect((await box(page.getByRole('navigation', {name: 'Main'}))).height).toBe(MENU);
});

test('a list that scrolls goes below the menu, and its last row comes out above it', async ({page, open}) => {
	await open('/places?page=list&menu=footer');
	const list = page.locator('main .scrollable');
	expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(HEIGHT);
	expect(await bottom(list)).toBe(HEIGHT);

	await list.evaluate(element => element.scrollTop = 1e6);
	expect(await bottom(page.getByRole('table'))).toBe(HEIGHT - MENU - 16);
	// No room beside it for a scrollbar
	expect((await box(page.getByRole('table'))).width).toBe(360 - 2 * 16);
});

test('totals that stay are above the menu, and nothing passes between the two', async ({page, open}) => {
	await open('/places?page=hours&menu=footer');
	await page.locator('main .scrollable').evaluate(element => element.scrollTo(100, 200));
	const total = await box(page.locator('tfoot th', {hasText: 'Total'}));
	expect(total.y + total.height).toBeCloseTo(HEIGHT - MENU - 16, 0);

	const passing = await page.evaluate(([from, to]) => {
		const found = [];
		for (let y = from; y < to; y += 3) for (const x of [4, 60, 200, 350]) if (document.elementFromPoint(x, y)?.closest('tbody')) found.push([x, y]);
		return found;
	}, [total.y + 1, HEIGHT - MENU]);
	expect(passing).toEqual([]);
});

test('an empty page', async ({page, open}) => {
	await open('/places?page=empty&menu=footer');
	expect((await box(page.getByRole('heading', {name: 'No songs'}))).y).toBeCloseTo(16 + HEIGHT * .3, 0);
});

test('a line that stays has the others above it', async ({page, open}) => {
	await open('/places?page=empty&menu=footer&line');
	const {x, y, width, height} = await box(page.getByRole('alert'));

	expect(y + height).toBe(HEIGHT - MENU - 20);
	expect([x, x + width]).toEqual([20, 360 - 20]);
});

test('a field takes the line beside a button', async ({page, open}) => {
	await open('/places?page=search&menu=footer');
	const [field, add] = [await box(page.locator('main .frame')), await box(button(page, 'Add'))];

	expect(field).toMatchObject({x: 16, y: 16, height: 40});
	expect([field.x + field.width + 8, add.y]).toEqual([add.x, field.y]);
	expect(add.x + add.width).toBe(360 - 16);
});

test('what a bar `stacks` is a line of its own, and its parts share the width', async ({page, open}) => {
	await open('/places?page=report&menu=footer');
	const month = await box(page.locator('main .switch'));
	const field = await box(page.locator('main .end .frame'));
	const create = await box(button(page, 'Export'));

	expect(month).toMatchObject({x: 16, width: 328});
	expect(field).toMatchObject({x: 16, y: month.y + 40 + 8, width: 160, height: 40});
	expect(create).toMatchObject({x: 184, y: field.y, width: 160, height: 40});
});

test('fields give way to a PageSelector beside them', async ({page, open}) => {
	await open('/places?page=list&above=fields&menu=footer');
	const next = await box(button(page, 'Next page'));

	expect(next.x + next.width).toBe(360 - 16);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});

test('notifications stand above the keyboard, and at the menu again when it goes', async ({page, open}) => {
	await open('/places?page=search&menu=footer&line');
	await button(page, 'So What').tap();
	const line = page.getByRole('alert'), saved = page.getByRole('status').last();
	const places = () => Promise.all([bottom(line), bottom(saved)]);
	const hide = (hidden: number) =>
		page.evaluate(hidden => {
			Object.defineProperty(visualViewport, 'height', {configurable: true, get: () => innerHeight - hidden});
			visualViewport!.dispatchEvent(new Event('resize'));
		}, hidden);

	const [atMenu, above] = await places();
	expect(atMenu).toBe(HEIGHT - MENU - 20);

	// 40 is lower than the menu, a bar of the browser for example.
	for (const [hidden, higher] of [[300, 300 - MENU], [40, 0], [0, 0]]) {
		await hide(hidden);
		await expect.poll(places).toEqual([atMenu - higher, above - higher]);
	}
});

test.describe('windows', () => {
	async function openWindow(page: Page, open: (path: string) => Promise<void>, name: string, query = '') {
		await open(`/places?page=windows&menu=footer${query}`);
		await page.getByRole('button', {name}).tap();
		await page.waitForTimeout(500);
	}

	const inWindow = (page: Page, name: string) => page.getByRole('dialog').getByRole('button', {name, exact: true});

	test('the whole screen: the button and the cross are on one line, as on a page', async ({page, open}) => {
		await openWindow(page, open, 'The whole screen');
		expect(await box(inWindow(page, 'Close'))).toEqual({x: 316, y: 16, width: 40, height: 40});
		expect(await box(inWindow(page, 'Save'))).toMatchObject({y: 16, height: 40});
		expect(await bottom(page.getByRole('region', {name: 'List'}))).toBe(HEIGHT);
	});

	test('a button in the middle is in the middle of the screen', async ({page, open}) => {
		await openWindow(page, open, 'With a button in the middle');
		const {x, width} = await box(inWindow(page, 'Save'));
		expect(x + width / 2).toBeCloseTo(180, 0);
	});

	test('a window at the bottom is as high as what is in it, and scrolls as a whole', async ({page, open}) => {
		await openWindow(page, open, 'A smaller window', '&rows=3');
		const sheet = page.getByRole('dialog');
		expect(await bottom(sheet)).toBe(HEIGHT);
		expect(await sheet.evaluate(element => element.scrollHeight - element.clientHeight)).toBe(0);
		expect((await box(inWindow(page, 'Save'))).y).toBe((await box(sheet)).y + 16);
		expect((await box(inWindow(page, 'Close'))).y).toBe((await box(sheet)).y + 16);

		await openWindow(page, open, 'A smaller window', '&rows=60');
		await sheet.evaluate(element => element.scrollTop = 400);
		expect((await box(inWindow(page, 'Save'))).y).toBe((await box(sheet)).y + 16);
		expect((await box(inWindow(page, 'Close'))).y).toBe((await box(sheet)).y + 16);
	});

	test('the handle of a window at the bottom lies over its bar', async ({page, open}) => {
		await openWindow(page, open, 'A smaller window', '&rows=3');

		const window = page.getByRole('dialog');
		const bar = Number(await window.locator('.bar').evaluate(element => getComputedStyle(element).zIndex));
		expect(Number(await window.evaluate(element => getComputedStyle(element, '::before').zIndex))).toBeGreaterThan(bar);
	});
});
