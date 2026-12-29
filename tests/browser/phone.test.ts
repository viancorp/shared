import {expect, test} from './page.js';

test.beforeEach(({open}) => open('/'));

test('nothing is wider than the screen', async ({page}) => {
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
});

test('a small icon answers within 44 pixels', async ({page}) => {
	const icon = page.getByRole('group', {name: /^ActionIcon/}).getByRole('button', {name: 'hover'}).first();
	await icon.scrollIntoViewIfNeeded();

	// Not to its right: the next one is only 10 pixels away, and they share the gap.
	const {x, y, width, height} = (await icon.boundingBox())!;
	expect([width, height]).toEqual([28, 28]);

	const hits = await icon.evaluate((element, [left, top]) => [
		document.elementFromPoint(left + 14, top - 7),
		document.elementFromPoint(left + 14, top + 28 + 7),
		document.elementFromPoint(left - 7, top + 14),
	].map(hit => element.contains(hit)), [x, y]);
	expect(hits).toEqual([true, true, true]);
});

test('icons that stand close don\'t answer for their neighbour', async ({page}) => {
	const wrong = await page.evaluate(() => [...document.querySelectorAll<HTMLElement>('button')].filter(button => {
		button.scrollIntoView({block: 'center'});
		const {x, y, width, height} = button.getBoundingClientRect();
		const hit = document.elementFromPoint(x + width / 2, y + height / 2);

		return width > 0 && !button.matches(':disabled, [inert] *') && hit?.closest('button') !== null && hit?.closest('button') !== button;
	}).map(button => button.outerHTML.slice(0, 120)));

	expect(wrong).toEqual([]);
});

test('the calendar fits', async ({page}) => {
	await page.getByLabel('Day', {exact: true}).tap();

	const table = page.getByRole('dialog').locator('table');
	await expect(table).toBeVisible();
	await page.waitForTimeout(200);

	const {x, width} = (await table.boundingBox())!;
	expect(x).toBeGreaterThanOrEqual(0);
	expect(x + width).toBeLessThanOrEqual(360);
});

test('notifications stay above a bar at the bottom', async ({page}) => {
	await page.evaluate(() => document.documentElement.style.setProperty('--ui-bottom-bar', '70px'));
	await page.getByRole('button', {name: 'with an action'}).tap();

	const undo = page.getByRole('status').getByRole('button', {name: 'Undo'});
	await expect(undo).toBeVisible();
	await page.waitForTimeout(300);

	const {y, height} = (await undo.boundingBox())!;
	expect(y + height).toBeLessThanOrEqual(740 - 70);
	expect(height).toBeGreaterThanOrEqual(44);
});
