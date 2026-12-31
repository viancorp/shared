import type {Locator, Page} from '@playwright/test';
import {expect, finger, test} from './page.js';

const box = async (target: Locator) => (await target.boundingBox())!;
const middle = async (target: Locator) => { const {x, y, width, height} = await box(target); return [x + width / 2, y + height / 2] as const; };

const day = (page: Page, date: number, month = 0) => page.locator(`[data-day="${20270000 + month * 100 + date}"]`);
const item = (page: Page, date: number, name: string, month = 0) => day(page, date, month).locator(`[data-key="${name}"]`);
const names = (page: Page, date: number, month = 0) => day(page, date, month).locator('[data-key] .short');
const carried = (page: Page) => page.locator('.carried');
const grid = (page: Page) => page.getByRole('grid');
const scrolled = (page: Page) => page.evaluate(() => scrollY);

/** So long a finger stays on something to lift it */
const HELD = 450;

test.describe('moving with a finger', () => {
	test.beforeEach(({open}) => open('/places?page=month&menu=footer'));

	test('names are short, three fit in a day, and each day is a place for a thumb', async ({page}) => {
		await expect(names(page, 20)).toHaveText(['Hedy', 'Ada']);
		await expect(names(page, 20).first()).toBeVisible();
		await expect(item(page, 20, 'Ada Lovelace').locator('.isLong')).toBeHidden();
		const {width, height} = await box(day(page, 25));
		expect(width).toBeGreaterThanOrEqual(44);
		expect(height).toBeGreaterThanOrEqual(70);
	});

	test('a fourth name fits, and no week is higher for it', async ({page}) => {
		for (const person of ['Grace Hopper', 'Joan Clarke']) await page.evaluate(person => window.dispatchEvent(new CustomEvent('other-user', {detail: {person, day: 20, add: true}})), person);
		await expect(names(page, 20)).toHaveCount(4);

		const {y, height} = await box(day(page, 20));
		expect(height).toBe((await box(day(page, 11))).height);
		const last = await box(item(page, 20, 'Joan Clarke'));
		expect(last.y + last.height).toBeLessThanOrEqual(y + height);
		expect(last.height).toBeGreaterThanOrEqual(12);
	});

	test('held, it follows above the finger, and the page stays', async ({page}) => {
		const touch = await finger(page);
		const [x, y] = await middle(item(page, 21, 'Mary Jackson'));
		await touch.start(x, y);
		await page.waitForTimeout(200);
		await expect(carried(page)).toHaveCount(0);
		await page.waitForTimeout(HELD - 200);
		await expect(carried(page)).toHaveText('Mary Jackson');

		const [toX, toY] = await middle(day(page, 11));
		for (let step = 1; step <= 6; step++) await touch.move(x + (toX - x) * step / 6, y + (toY - y) * step / 6);
		const at = await box(carried(page));
		expect(at.y + at.height).toBeLessThan(toY - 20);
		expect(await scrolled(page)).toBe(0);
		await expect(day(page, 11)).toHaveClass(/isAgainst/);

		await touch.up();
		await expect(names(page, 11)).toHaveText(['Edith', 'Mary']);
		await page.waitForTimeout(100);
		await expect(page.getByRole('menu')).toHaveCount(0);
		expect(await page.evaluate(() => String(getSelection()))).toBe('');
	});

	test('a finger that moves sooner scrolls the page', async ({page}) => {
		const touch = await finger(page);
		const [x, y] = await middle(item(page, 21, 'Mary Jackson'));
		await touch.start(x, y);
		for (let step = 1; step <= 8; step++) {
			await touch.move(x, y - 15 * step);
			await page.waitForTimeout(16);
		}
		await page.waitForTimeout(HELD);
		await expect(carried(page)).toHaveCount(0);
		await touch.up();
		await expect.poll(() => scrolled(page)).toBeGreaterThan(50);
		await expect(names(page, 21)).toHaveText(['Mary']);
	});

	test('a finger is larger than a name: anywhere on a day takes the nearest', async ({page}) => {
		const touch = await finger(page);
		const {x, y, width, height} = await box(day(page, 20));

		for (const [top, name] of [[y + 4, 'Hedy Lamarr'], [y + height - 4, 'Ada Lovelace']] as const) {
			await touch.start(x + width - 5, top);
			await page.waitForTimeout(HELD);
			await expect(carried(page)).toContainText(name);
			await touch.up();
			await expect(carried(page)).toHaveCount(0);
		}
	});

	test('a finger that rests on an empty day is a slow tap', async ({page}) => {
		const touch = await finger(page);
		await touch.start(...await middle(day(page, 25)));
		await page.waitForTimeout(HELD);
		await expect(carried(page)).toHaveCount(0);
		await touch.up();
		await expect(page.getByRole('menu', {name: 'Add a day off'})).toBeVisible();
	});

	test('let go outside it goes back, also when the phone takes the finger away', async ({page}) => {
		const touch = await finger(page);
		for (const end of [touch.up, touch.cancel]) {
			await touch.start(...await middle(item(page, 21, 'Mary Jackson')));
			await page.waitForTimeout(HELD);
			await touch.move(200, 60);
			await touch.move(200, 20);
			await end();
			await expect(carried(page)).toHaveCount(0);
			await expect(names(page, 21)).toHaveText(['Mary']);
		}
	});

	test('held at an arrow the month turns under the finger, and the page still stays', async ({page}) => {
		const touch = await finger(page);
		await touch.start(...await middle(item(page, 21, 'Mary Jackson')));
		await page.waitForTimeout(HELD);
		await touch.move(...await middle(page.getByRole('button', {name: 'Next month'})));
		await expect(grid(page)).toHaveAccessibleName('February 2027');

		// What the finger went down on is gone by now.
		const [x, y] = await middle(day(page, 10, 1));
		await touch.move(x, y - 40);
		await touch.move(x, y);
		expect(await scrolled(page)).toBe(0);
		await touch.up();
		await expect(names(page, 10, 1)).toHaveText(['Mary']);
	});

	test('at the end of the screen the page scrolls, up to the menu', async ({page}) => {
		await page.setViewportSize({width: 360, height: 480});
		const touch = await finger(page);
		const [x, y] = await middle(item(page, 11, 'Edith Clarke'));
		await touch.start(x, y);
		await page.waitForTimeout(HELD);
		// Above the menu, which is 59 high
		await touch.move(x, 480 - 59 - 5);
		await expect.poll(() => scrolled(page)).toBeGreaterThan(100);
		await touch.move(x, 200);
		const before = await scrolled(page);
		await page.waitForTimeout(200);
		expect(await scrolled(page)).toBe(before);
		await touch.cancel();
	});

	test('a tap on a name opens its menu, a tap beside it only closes that', async ({page}) => {
		await item(page, 26, 'Mary Jackson').getByRole('button').first().tap();
		const menu = page.getByRole('menu', {name: 'Mary Jackson asked'});
		await expect(menu).toBeVisible();
		expect((await box(menu.getByRole('menuitem', {name: 'Remove'}))).height).toBe(44);

		await day(page, 28).getByRole('button').first().tap({position: {x: 5, y: 5}});
		await expect(page.getByRole('menu')).toHaveCount(0);

		// Also a little below it
		const {x, y, width, height} = await box(item(page, 26, 'Mary Jackson'));
		await page.touchscreen.tap(x + width / 2, y + height + 5);
		await menu.getByRole('menuitem', {name: 'Remove'}).tap();
		await expect(names(page, 26)).toHaveText(['Edith']);
	});
});

test('the bar with actions stands on the menu, the messages above it, and both lie over the page', async ({page, open}) => {
	await open('/places?page=ask&menu=footer');
	const before = await box(grid(page));
	await day(page, 23).getByRole('button').tap();

	const bar = page.getByRole('region', {name: 'Chosen days'});
	await expect(bar).toBeVisible();
	await page.waitForTimeout(300);
	const {y, height, width} = await box(bar);
	expect([y + height, width]).toEqual([740 - 59, 360]);
	expect(await box(grid(page))).toEqual(before);
	expect((await box(bar.getByRole('button', {name: 'Ask for'}))).height).toBe(48);
	expect((await box(bar.getByRole('button', {name: 'Close'}))).height).toBe(40);
});

test('the menu says how much waits, and nothing moves for it', async ({page, open}) => {
	await open('/places?page=month&menu=footer');
	const menu = page.getByRole('navigation', {name: 'Main'});
	await expect(menu.getByRole('button', {name: 'Days off 3'})).toHaveAttribute('aria-current', 'page');
	const widths = await menu.getByRole('button').evaluateAll(all => all.map(button => Math.round(button.getBoundingClientRect().width)));
	expect(Math.max(...widths) - Math.min(...widths)).toBeLessThanOrEqual(1);
});
