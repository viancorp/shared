import type {Locator, Page} from '@playwright/test';
import {expect, test} from './page.js';

const box = async (target: Locator) => (await target.boundingBox())!;
const middle = async (target: Locator) => { const {x, y, width, height} = await box(target); return [x + width / 2, y + height / 2] as const; };

/** A day of January 2027, or of another month: `20270001` is the 1st of January. */
const day = (page: Page, date: number, month = 0) => page.locator(`[data-day="${20270000 + month * 100 + date}"]`);
const item = (page: Page, date: number, name: string, month = 0) => day(page, date, month).locator(`[data-key="${name}"]`);
const names = (page: Page, date: number, month = 0) => day(page, date, month).locator('[data-key] .label:not(.short)');
const carried = (page: Page) => page.locator('.carried');
const grid = (page: Page) => page.getByRole('grid');

/** What another user does meanwhile */
const other = (page: Page, person: string, date: number, add = false) =>
	page.evaluate(detail => window.dispatchEvent(new CustomEvent('other-user', {detail})), {person, day: date, add});

/** Takes it with the mouse and holds it over a day. */
async function drag(page: Page, from: Locator, to: Locator) {
	await page.mouse.move(...await middle(from));
	await page.mouse.down();
	await page.mouse.move(...await middle(to), {steps: 4});
}

/** Where everything on the page is but what travels */
const layout = (page: Page) => page.locator('main').evaluate(main => [...main.querySelectorAll('*')]
	.filter(element => !element.closest('.carried'))
	.map(element => { const {x, y, width, height} = element.getBoundingClientRect(); return [x, y, width, height].map(Math.round).join(' '); }));

test.describe('a month', () => {
	test.beforeEach(({open}) => open('/places?page=month&menu=side'));

	test('fills the page: six weeks, equally high, and nothing scrolls', async ({page}) => {
		await expect(grid(page).getByRole('gridcell')).toHaveCount(42);
		expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBe(0);

		const heights = await grid(page).getByRole('gridcell').evaluateAll(cells => cells.map(cell => Math.round(cell.getBoundingClientRect().height)));
		expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(1);
		expect(heights[0]).toBeGreaterThan(100);

		await page.getByRole('button', {name: 'Next month'}).click();
		await expect(grid(page)).toHaveAccessibleName('February 2027');
		expect(await grid(page).getByRole('gridcell').evaluateAll(cells => cells.map(cell => Math.round(cell.getBoundingClientRect().height)))).toEqual(heights);
	});

	test('a fourth name makes them all lower, and no week higher', async ({page}) => {
		const heights = () => page.locator('.week').evaluateAll(weeks => weeks.map(week => Math.round(week.getBoundingClientRect().height)));
		const before = await heights();
		for (const name of ['Grace Hopper', 'Joan Clarke']) await other(page, name, 20, true);

		await expect(names(page, 20)).toHaveCount(4);
		expect(await heights()).toEqual(before);
		const {y, height} = await box(day(page, 20));
		const last = await box(item(page, 20, 'Joan Clarke'));
		expect(last.y + last.height).toBeLessThanOrEqual(y + height);
	});

	test('a name that does not fit gives way to its short one', async ({page}) => {
		const seen = (date: number, name: string) => item(page, date, name).locator('.texts').evaluate(line => {
			const {top, bottom} = line.getBoundingClientRect();
			return [...line.children].filter(text => {
				const box = text.getBoundingClientRect();
				return box.width > 2 && box.top < bottom - 2 && box.bottom > top + 2;
			}).map(text => text.textContent);
		});
		const all = await page.locator('[data-key]').evaluateAll(items => items.map(item => (item as HTMLElement).dataset.key!));
		const date = Number(await page.locator(`[data-key="${all[0]}"]`).first().evaluate(item => item.closest<HTMLElement>('[data-day]')!.dataset.day!.slice(-2)));

		await page.setViewportSize({width: 1900, height: 900});
		expect(await seen(date, all[0])).toEqual([all[0]]);
		await page.setViewportSize({width: 760, height: 900});
		expect(await seen(date, all[0])).toEqual([all[0].split(' ')[0]]);
	});

	test('on a low screen the days keep room for their lines, and the page scrolls', async ({page}) => {
		await page.setViewportSize({width: 1100, height: 420});
		expect((await box(day(page, 20))).height).toBeGreaterThanOrEqual(10 + 20 + 3 * 19);
		expect(await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)).toBeGreaterThan(0);
	});

	test('while it loads all is where it will be', async ({page, open}) => {
		const cells = () => grid(page).getByRole('gridcell').evaluateAll(all => all.map(cell => JSON.stringify(cell.getBoundingClientRect())));
		const before = await cells();
		await open('/places?page=month&menu=side&loading');

		expect(await cells()).toEqual(before);
		await expect(page.locator('[data-key]')).toHaveCount(0);
		await expect(grid(page)).toHaveAttribute('aria-busy', 'true');
		// Nothing in the first moments
		await expect(page.locator('.items .loading').first()).toHaveCSS('animation-delay', '0.2s, 0.5s');
		await expect(page.locator('.items .loading').first()).toHaveCSS('animation-fill-mode', 'backwards, none');
	});

	test('the keys go from day to day and to other months, Enter opens the day, Escape leads back to it', async ({page}) => {
		const button = (date: number, month = 0) => day(page, date, month).getByRole('button').first();
		await button(18).focus();

		for (const [key, date, month] of [['ArrowRight', 19, 0], ['ArrowDown', 26, 0], ['ArrowLeft', 25, 0], ['ArrowDown', 1, 1], ['PageDown', 1, 2], ['PageUp', 1, 1], ['ArrowUp', 25, 0]] as const) {
			await page.keyboard.press(key);
			await expect(button(date, month)).toBeFocused();
		}

		// Only one of them for Tab
		await expect(grid(page).locator('[data-press=around][tabindex="0"]')).toHaveCount(1);

		await page.keyboard.press('Enter');
		await expect(page.getByRole('menu', {name: 'Add a day off'})).toBeFocused();
		await page.keyboard.press('Escape');
		await expect(page.getByRole('menu')).toHaveCount(0);
		await expect(button(25)).toBeFocused();
	});

	test('a day says what it is, and what is in it', async ({page}) => {
		await expect(day(page, 6).getByRole('button')).toHaveAccessibleName('Wednesday, January 6, 2027, No days off: Christmas');
		await expect(day(page, 18)).toHaveAttribute('aria-current', 'date');
		await expect(day(page, 26).getByRole('button').first()).toHaveAccessibleDescription(/Edith Clarke, asked.*Mary Jackson, asked/);
	});

	test('a click on the free part of a day opens the menu beside it. The next click anywhere only closes that', async ({page}) => {
		const menu = page.getByRole('menu', {name: 'Add a day off January 25'});
		const {x, y, width, height} = await box(day(page, 25));
		await page.mouse.click(x + width - 8, y + height - 8);
		await expect(menu).toBeFocused();
		// Below the day, or above it
		const at = await box(menu);
		expect(at.x).toBe(x);
		expect([Math.round(at.y - y - height), Math.round(y - at.y - at.height)]).toContain(4);

		await day(page, 28).click();
		await expect(page.getByRole('menu')).toHaveCount(0);
		await day(page, 25).click();
		await expect(menu).toBeVisible();
		await day(page, 25).click();
		await expect(page.getByRole('menu')).toHaveCount(0);

		await day(page, 25).click();
		await menu.getByRole('menuitem', {name: 'Hedy Lamarr'}).click();
		await expect(page.getByRole('menu')).toHaveCount(0);
		await expect(names(page, 25)).toHaveText(['Hedy Lamarr']);
	});

	test('the menu goes when its day does', async ({page}) => {
		await day(page, 25).click();
		await expect(page.getByRole('menu')).toBeVisible();
		// Without a click: with the arrow keys, or because the app opens another month
		await page.getByRole('button', {name: 'Next month'}).evaluate((button: HTMLElement) => button.click());
		await expect(page.getByRole('menu')).toHaveCount(0);
	});

	test('the cross of an item, and Delete', async ({page}) => {
		await expect(item(page, 21, 'Mary Jackson').locator('[data-remove]')).toBeHidden();
		await item(page, 21, 'Mary Jackson').hover();
		await item(page, 21, 'Mary Jackson').getByRole('button', {name: 'Remove: Mary Jackson'}).click();
		await expect(names(page, 21)).toHaveCount(0);
		await expect(page.getByRole('menu')).toHaveCount(0);

		await item(page, 22, 'Joan Clarke').getByRole('button').first().focus();
		await page.keyboard.press('Delete');
		await expect(names(page, 22)).toHaveCount(0);
	});
});

test.describe('moving with a mouse', () => {
	test.beforeEach(({open}) => open('/places?page=month&menu=side'));

	test('the name follows at once, the days that take it light up, and nothing moves', async ({page}) => {
		const before = await layout(page);
		await drag(page, item(page, 21, 'Mary Jackson'), day(page, 25));

		await expect(carried(page)).toHaveText('Mary Jackson');
		const [x, y] = await middle(day(page, 25));
		expect(await box(carried(page))).toMatchObject({x: x + 8, y: y + 10});
		// In the same frame
		for (const step of [30, 60, 90]) {
			await page.mouse.move(x + step, y);
			expect((await box(carried(page))).x).toBe(x + step + 8);
		}
		expect(await layout(page)).toEqual(before);

		// Its own day, and the one she has asked for already
		await expect(page.locator('.isRefused')).toHaveCount(2);
		await expect(day(page, 26)).toHaveClass(/isRefused/);
		await expect(day(page, 27)).toHaveClass(/isTarget/);
		expect(await item(page, 21, 'Mary Jackson').evaluate(element => getComputedStyle(element).opacity)).toBe('0.35');
		await page.mouse.up();
	});

	test('let go on a day, it is there', async ({page}) => {
		await drag(page, item(page, 21, 'Mary Jackson'), day(page, 25));
		await expect(day(page, 25)).toHaveClass(/isOver/);
		await page.mouse.up();

		await expect(carried(page)).toHaveCount(0);
		await expect(names(page, 25)).toHaveText(['Mary Jackson']);
		await expect(names(page, 21)).toHaveCount(0);
		// The click at the end is none.
		await expect(page.getByRole('menu')).toHaveCount(0);

		await page.getByRole('button', {name: 'Undo'}).click();
		await expect(names(page, 21)).toHaveText(['Mary Jackson']);
	});

	test('a day that speaks against it says why, and takes it', async ({page}) => {
		await drag(page, item(page, 21, 'Mary Jackson'), day(page, 20));
		await expect(day(page, 20)).toHaveClass(/isAgainst/);
		await expect(carried(page)).toContainText('Same day: Hedy Lamarr, approved');
		await expect(carried(page)).toContainText('Same day: Ada Lovelace, approved');

		await page.mouse.move(...await middle(day(page, 6)));
		await expect(carried(page)).toHaveText(/No days off: Christmas$/);
		await expect(carried(page)).not.toContainText('Same day');

		await page.mouse.move(...await middle(day(page, 20)));
		await page.mouse.up();
		await expect(names(page, 20)).toHaveText(['Hedy Lamarr', 'Ada Lovelace', 'Mary Jackson']);
	});

	test('a day that refuses, a place outside and its own day: it slides back', async ({page}) => {
		for (const to of [day(page, 26), page.getByRole('heading', {name: 'To approve'}), day(page, 21)]) {
			await drag(page, item(page, 21, 'Mary Jackson'), to);
			await expect(page.locator('.isOver')).toHaveCount(0);
			await page.mouse.up();

			await expect(page.locator('.isTarget')).toHaveCount(0);
			await expect(carried(page)).toHaveCount(0);
			await expect(names(page, 21)).toHaveText(['Mary Jackson']);
			await expect(page.getByRole('status').filter({hasText: 'Moved'})).toHaveCount(0);
		}
	});

	test('Escape gives up, and the button that goes up afterwards clicks nothing', async ({page}) => {
		await drag(page, item(page, 21, 'Mary Jackson'), day(page, 25));
		await page.keyboard.press('Escape');
		await expect(carried(page)).toHaveCount(0);
		await page.mouse.up();
		await page.waitForTimeout(100);

		await expect(names(page, 21)).toHaveText(['Mary Jackson']);
		await expect(page.getByRole('menu')).toHaveCount(0);
		// The next click is one.
		await day(page, 25).click();
		await expect(page.getByRole('menu')).toBeVisible();
	});

	test('a click that hardly moves is a click', async ({page}) => {
		const [x, y] = await middle(day(page, 25));
		await page.mouse.move(x, y);
		await page.mouse.down();
		await page.mouse.move(x + 3, y);
		await page.mouse.up();
		await expect(page.getByRole('menu')).toBeVisible();
	});

	test('held at an arrow the month turns, again and again, and Escape leads back', async ({page}) => {
		const next = page.getByRole('button', {name: 'Next month'});
		await drag(page, item(page, 21, 'Mary Jackson'), next);
		await expect(next).toHaveAttribute('data-held', '');
		await page.waitForTimeout(400);
		await expect(grid(page)).toHaveAccessibleName('January 2027');
		await expect(grid(page)).toHaveAccessibleName('February 2027');
		await expect(grid(page)).toHaveAccessibleName('March 2027');

		await page.keyboard.press('Escape');
		await expect(grid(page)).toHaveAccessibleName('January 2027');
		await expect(carried(page)).toHaveCount(0);
		await expect(next).not.toHaveAttribute('data-held');
		await page.mouse.up();
		await expect(names(page, 21)).toHaveText(['Mary Jackson']);
	});

	test('to a day of another month', async ({page}) => {
		await drag(page, item(page, 21, 'Mary Jackson'), page.getByRole('button', {name: 'Next month'}));
		await expect(grid(page)).toHaveAccessibleName('February 2027');
		await page.mouse.move(...await middle(day(page, 10, 1)));
		await page.mouse.up();

		await expect(names(page, 10, 1)).toHaveText(['Mary Jackson']);
		await expect(grid(page)).toHaveAccessibleName('February 2027');
	});

	test('the data changes under it: a day becomes taken, and the name is taken away', async ({page}) => {
		await drag(page, item(page, 21, 'Mary Jackson'), day(page, 25));
		await expect(carried(page)).toHaveText('Mary Jackson');
		await other(page, 'Hedy Lamarr', 25, true);
		await expect(carried(page)).toContainText('Same day: Hedy Lamarr, approved');
		await other(page, 'Mary Jackson', 25, true);
		await expect(day(page, 25)).toHaveClass(/isRefused/);

		await other(page, 'Mary Jackson', 21);
		await expect(carried(page)).toHaveCount(0);
		await page.mouse.up();
		await expect(names(page, 21)).toHaveCount(0);
		await expect(page.getByRole('menu')).toHaveCount(0);
	});
});

test.describe('while a move is saved', () => {
	test('it waits in its new day, and others can be moved', async ({page, open}) => {
		await open('/places?page=month&menu=side&slow=1200');
		await drag(page, item(page, 21, 'Mary Jackson'), day(page, 25));
		await page.mouse.up();

		await expect(day(page, 25).locator('.hasLanded')).toHaveText(/Mary Jackson/);
		await expect(carried(page)).toHaveCount(0);
		expect(await item(page, 21, 'Mary Jackson').evaluate(element => getComputedStyle(element).opacity)).toBe('0.35');

		// It can't be moved twice.
		await drag(page, item(page, 21, 'Mary Jackson'), day(page, 27));
		await expect(carried(page)).toHaveCount(0);
		await page.mouse.up();

		await drag(page, item(page, 22, 'Joan Clarke'), day(page, 29));
		await expect(carried(page)).toHaveText('Joan Clarke');
		await page.mouse.up();

		await expect(names(page, 25)).toHaveText(['Mary Jackson']);
		await expect(names(page, 29)).toHaveText(['Joan Clarke']);
		await expect(page.locator('.copy')).toHaveCount(0);
		await expect(names(page, 21)).toHaveCount(0);
		await expect(names(page, 22)).toHaveCount(0);
	});

	test('back to where it was, right after it was saved', async ({page, open}) => {
		await open('/places?page=month&menu=side');
		for (const [from, to] of [[21, 25], [25, 21]] as const) {
			await drag(page, item(page, from, 'Mary Jackson'), day(page, to));
			await page.mouse.up();
			await expect(names(page, to)).toHaveText(['Mary Jackson']);
			await expect(carried(page)).toHaveCount(0);
		}
		expect(await item(page, 21, 'Mary Jackson').evaluate(element => getComputedStyle(element).opacity)).toBe('1');
	});

	test('it goes back if it could not be saved', async ({page, open}) => {
		await open('/places?page=month&menu=side&slow=300&fails');
		await drag(page, item(page, 21, 'Mary Jackson'), day(page, 25));
		await page.mouse.up();
		await expect(day(page, 25).locator('.hasLanded')).toHaveCount(1);

		await expect(page.getByRole('alert')).toContainText('Not saved');
		await expect(page.locator('.copy')).toHaveCount(0);
		await expect(carried(page)).toHaveCount(0);
		await expect(names(page, 21)).toHaveText(['Mary Jackson']);
		await expect(names(page, 25)).toHaveCount(0);
		expect(await item(page, 21, 'Mary Jackson').evaluate(element => getComputedStyle(element).opacity)).toBe('1');
	});
});

test('the page is left before a move is saved: the app hears of it all the same, and nothing breaks', async ({page, open}) => {
	await open('/places?page=month&menu=side&slow=400&fails');
	await drag(page, item(page, 21, 'Mary Jackson'), day(page, 25));
	await page.mouse.up();
	// As a link of the app: kit goes there without loading the page anew.
	await page.evaluate(() => {
		const link = document.createElement('a');
		link.href = '/other';
		document.body.append(link);
		link.click();
	});

	await expect(page.getByRole('button', {name: 'Other page'})).toBeVisible();
	await expect(page.getByRole('alert')).toContainText('Not saved');
	await page.waitForTimeout(300);
});

test.describe('moving with the keys', () => {
	test.beforeEach(({open}) => open('/places?page=month&menu=side'));

	const status = (page: Page) => grid(page).getByRole('status');
	const button = (page: Page, date: number, name: string, month = 0) => item(page, date, name, month).getByRole('button').first();

	test('Space lifts it, the arrows choose the day, Enter drops it, and the focus goes along', async ({page}) => {
		await expect(button(page, 21, 'Mary Jackson')).toHaveAccessibleName('Mary Jackson, approved');
		await button(page, 21, 'Mary Jackson').press('Space');
		await expect(carried(page)).toHaveText('Mary Jackson');

		await page.keyboard.press('ArrowLeft');
		await expect(status(page)).toHaveText('Mary Jackson, Wednesday, January 20, 2027, Same day: Hedy Lamarr, approved, Same day: Ada Lovelace, approved');
		await expect(day(page, 20)).toHaveClass(/isAgainst/);
		await page.keyboard.press('ArrowDown');
		await expect(day(page, 27)).toHaveClass(/isOver/);

		await page.keyboard.press('Enter');
		await expect(names(page, 27)).toHaveText(['Mary Jackson']);
		await expect(button(page, 27, 'Mary Jackson')).toBeFocused();
		await expect(page.getByRole('menu')).toHaveCount(0);
	});

	test('a day that refuses says so and does not take it, Escape puts it back', async ({page}) => {
		await button(page, 21, 'Mary Jackson').press('Enter');
		for (const key of ['ArrowDown', 'ArrowLeft', 'ArrowLeft']) await page.keyboard.press(key);
		await expect(status(page)).toHaveText('Mary Jackson, Tuesday, January 26, 2027, Not possible');
		await page.keyboard.press('Enter');
		await expect(carried(page)).toHaveText('Mary Jackson');

		await page.keyboard.press('Escape');
		await expect(carried(page)).toHaveCount(0);
		await expect(button(page, 21, 'Mary Jackson')).toBeFocused();
	});

	test('Page down turns the month, and the arrows cross its end', async ({page}) => {
		await button(page, 28, 'Grace Hopper').press('Space');
		await page.keyboard.press('PageDown');
		await expect(grid(page)).toHaveAccessibleName('February 2027');
		await page.keyboard.press('ArrowRight');
		await expect(grid(page)).toHaveAccessibleName('March 2027');
		await page.keyboard.press('Space');
		await expect(button(page, 1, 'Grace Hopper', 2)).toBeFocused();
		await expect(names(page, 1, 2)).toHaveText(['Grace Hopper']);

		await page.keyboard.press('Space');
		await page.keyboard.press('PageUp');
		await page.keyboard.press('Escape');
		await expect(grid(page)).toHaveAccessibleName('March 2027');
		await expect(button(page, 1, 'Grace Hopper', 2)).toBeFocused();
	});

	test('Tab leaves it where it was', async ({page}) => {
		await button(page, 21, 'Mary Jackson').press('Space');
		await page.keyboard.press('ArrowRight');
		await page.keyboard.press('Tab');
		await expect(carried(page)).toHaveCount(0);
		await expect(names(page, 21)).toHaveText(['Mary Jackson']);
	});
});

test('less motion: it is back at once', async ({page, open}) => {
	await page.emulateMedia({reducedMotion: 'reduce'});
	await open('/places?page=month&menu=side');
	await drag(page, item(page, 21, 'Mary Jackson'), page.getByRole('heading', {name: 'To approve'}));
	await page.evaluate(() => {
		const seen: number[] = [];
		(window as unknown as {seen: number[]}).seen = seen;
		const look = () => { seen.push(document.querySelector('.carried')?.getAnimations().length ?? 0); requestAnimationFrame(look); };
		look();
	});
	await page.mouse.up();
	await expect(carried(page)).toHaveCount(0);
	expect(await page.evaluate(() => Math.max(...(window as unknown as {seen: number[]}).seen))).toBe(0);
});

test.describe('days that are chosen, and an ActionBar', () => {
	const bar = (page: Page) => page.getByRole('region', {name: 'Chosen days'});

	test('it comes and goes, moves nothing, and leads its cross and Escape to the app', async ({page, open}) => {
		await open('/places?page=ask&menu=side');
		const inside = () => page.locator('main .month, main .card').evaluateAll(all => all.map(element => JSON.stringify(element.getBoundingClientRect())));
		const before = await inside();

		// Also on a name: that is no button here.
		await page.mouse.click(...await middle(day(page, 19).locator('.label').first()));
		await expect(day(page, 19)).toHaveAttribute('aria-selected', 'true');
		await expect(bar(page)).toContainText('Same day: Grace Hopper, approved');
		expect(await inside()).toEqual(before);

		await day(page, 23).click();
		await expect(bar(page).getByRole('button', {name: 'Ask for 2 days'})).toBeVisible();
		await bar(page).getByRole('button', {name: 'Close'}).click();
		await expect(bar(page)).toHaveCount(0);

		await day(page, 23).click();
		await page.keyboard.press('Escape');
		await expect(bar(page)).toHaveCount(0);
		await expect(day(page, 23)).not.toHaveAttribute('aria-selected', 'true');
	});

	test('the end of the page can be scrolled above it, and does not jump when it goes', async ({page, open}) => {
		await open('/places?page=ask&menu=side&more=20');
		await day(page, 23).click();
		await expect(bar(page)).toBeVisible();
		await page.waitForTimeout(300);
		await page.evaluate(() => scrollTo(0, 1e6));

		const line = page.getByText('Line 20');
		const {y, height} = await box(line);
		expect(y + height).toBeLessThan((await box(bar(page))).y);

		await page.keyboard.press('Escape');
		await expect(bar(page)).toHaveCount(0);
		expect((await box(line)).y).toBe(y);
		await page.mouse.wheel(0, -400);
		await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--ui-action-bar'))).toBe('0px');
	});
});
