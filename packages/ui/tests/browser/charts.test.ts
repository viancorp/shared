import type {Page} from '@playwright/test';
import {expect, test} from './page.js';

const frame = (page: Page) => page.getByRole('region', {name: 'Songs a day'});
const chart = (page: Page) => page.getByRole('slider', {name: 'Songs a day'});
const box = (page: Page) => frame(page).locator('.box');

/** Moves the mouse over one of the seven days. */
async function hoverDay(page: Page, day: number) {
	const {width} = (await chart(page).boundingBox())!;
	const gutter = 29;

	await chart(page).hover({position: {x: gutter + (width - gutter) * (day + .5) / 7, y: 100}});
}

test('the box under the mouse has the numbers of that day, the sum first', async ({page, open}) => {
	await open('/');

	await hoverDay(page, 4);
	await expect(box(page)).toHaveText(/Friday\s*Total\s*66\s*Streamed\s*35\s*Played\s*31\s*Last week\s*60/);

	await hoverDay(page, 2);
	await expect(box(page)).toHaveText(/Wednesday\s*Closed\s*Total\s*–/);

	await page.getByRole('heading', {name: '@viancorp/ui'}).hover();
	await expect(box(page)).toHaveCount(0);
});

test('the box never leaves the chart', async ({page, open}) => {
	await open('/');
	const {x, width} = (await chart(page).boundingBox())!;

	for (const day of [0, 3, 6]) {
		await hoverDay(page, day);
		const around = (await box(page).boundingBox())!;

		expect(around.x).toBeGreaterThanOrEqual(x);
		expect(around.x + around.width).toBeLessThanOrEqual(x + width);
	}
});

test('the arrows go through the days, and a screen reader hears the numbers', async ({page, open}) => {
	await open('/');

	await chart(page).focus();
	await expect(box(page)).toHaveCount(0);
	await page.keyboard.press('ArrowLeft');
	await expect(chart(page)).toHaveAttribute('aria-valuetext', 'Sunday, Total 48, Streamed 0, Played 48, Last week 55');

	await page.keyboard.press('ArrowLeft');
	await expect(box(page)).toContainText('Saturday');
	await page.keyboard.press('Home');
	await page.keyboard.press('ArrowLeft');
	await expect(chart(page)).toHaveAttribute('aria-valuenow', '1');
	await page.keyboard.press('End');
	await expect(chart(page)).toHaveAttribute('aria-valuenow', '7');

	await page.keyboard.press('Tab');
	await expect(box(page)).toHaveCount(0);
});

test('a day is chosen with a click or Enter', async ({page, open}) => {
	await open('/');
	const chosen = page.getByRole('group', {name: 'ChartFrame with a ColumnChart'});

	await hoverDay(page, 1);
	await page.mouse.down();
	await page.mouse.up();
	await expect(chosen.getByText('Tuesday', {exact: true}).last()).toBeVisible();

	await chart(page).press('End');
	await page.keyboard.press('Enter');
	await expect(chosen.getByText('Sunday', {exact: true}).last()).toBeVisible();
});

test('nothing is drawn where there is no number', async ({page, open}) => {
	await open('/');

	// Six days with two parts, less the 0 of Sunday
	await expect(chart(page).locator('path')).toHaveCount(11);
});

test('the table takes the place of the chart, and nothing moves', async ({page, open}) => {
	await open('/');
	await frame(page).scrollIntoViewIfNeeded();
	const before = await frame(page).boundingBox();

	await frame(page).getByRole('button', {name: 'Table'}).click();
	await expect(frame(page).getByRole('row', {name: 'Friday 31 35 60'})).toBeVisible();
	await expect(chart(page)).toBeHidden();
	expect(await frame(page).boundingBox()).toEqual(before);

	await frame(page).getByRole('button', {name: 'Chart'}).click();
	await expect(chart(page)).toBeVisible();
	await expect(frame(page).getByRole('table')).toHaveCount(0);
});

test('BarList is a table with its numbers, and what is over the scale stays in it', async ({page, open}) => {
	await open('/');
	const list = page.getByRole('table', {name: 'How often'});

	await expect(list.getByRole('row', {name: 'So What 112% 98%'})).toBeVisible();
	await expect(list.getByRole('row', {name: 'Take Five – –'}).locator('.bar, .before')).toHaveCount(0);

	const longest = list.getByRole('row', {name: /So What/});
	const track = (await longest.locator('.track').boundingBox())!;
	expect((await longest.locator('.bar').first().boundingBox())!.width).toBeCloseTo(track.width, 0);
});

test('a row of a BarList is chosen once, by mouse and by keyboard', async ({page, open}) => {
	await open('/');
	const list = page.getByRole('table', {name: 'Years'});
	const row = (year: string) => list.getByRole('row', {name: year});

	await row('2024').locator('.track').click();
	await expect(row('2024')).not.toHaveClass(/muted/);
	await expect(row('2026')).toHaveClass(/muted/);

	await list.getByRole('button', {name: '2025'}).press('Enter');
	await expect(row('2025')).not.toHaveClass(/muted/);
});

test('a line goes through all points, and the box has its number', async ({page, open}) => {
	await open('/');
	const stock = page.getByRole('slider', {name: 'Stock'});
	const line = stock.locator('path.line');

	await expect(line).toHaveCount(1);
	const {width} = (await stock.boundingBox())!;
	expect((await line.boundingBox())!.width).toBeGreaterThan(width * .85);

	await stock.focus();
	await page.keyboard.press('Home');
	await expect(stock.locator('circle')).toHaveCount(1);
	await expect(stock.locator('.box')).toContainText('Stock');
});
