import type {Locator, Page} from '@playwright/test';
import {expect, takeLog, test} from './page.js';

/** A finger that goes down, moves and lifts. `tap()` does all of it at once. */
async function finger(page: Page) {
	const session = await page.context().newCDPSession(page);
	const send = (type: string, x?: number, y?: number) =>
		session.send('Input.dispatchTouchEvent', {type, touchPoints: x === undefined ? [] : [{x, y}]} as Parameters<typeof session.send<'Input.dispatchTouchEvent'>>[1]);

	return {
		async down(target: Locator) {
			await target.scrollIntoViewIfNeeded();
			const {x, y, width, height} = (await target.boundingBox())!;
			const place = [x + width / 2, y + height / 2] as const;
			await send('touchStart', ...place);

			return place;
		},
		start: (x: number, y: number) => send('touchStart', x, y),
		move: (x: number, y: number) => send('touchMove', x, y),
		up: () => send('touchEnd'),
	};
}

/** Pulls the window on top down by its handle. Slowly: by how far it goes, not by its speed. */
async function pullDown(page: Page, pixels: number, {lift = true} = {}) {
	const touch = await finger(page);
	const {x, y, width} = (await page.getByRole('dialog').last().boundingBox())!;

	await touch.start(x + width / 2, y + 10);
	for (let step = 1; step <= 5; step++) await touch.move(x + width / 2, y + 10 + pixels * step / 5);
	await page.waitForTimeout(150);

	if (lift) await touch.up();
	return touch;
}

const height = async (target: Locator) => (await target.boundingBox())!.height;
const example = (page: Page, name: string | RegExp) => page.getByRole('group', {name});
const last = (page: Page) => page.getByText(/^Last: /);

test.describe('on a phone', () => {
	test.beforeEach(({open}) => open('/'));

	test('buttons and fields are higher, large ones less so', async ({page}) => {
		const sizes = example(page, 'Button sizes');

		expect(await height(sizes.getByRole('button', {name: 'sm'}).first())).toBe(40);
		expect(await height(sizes.getByRole('button', {name: 'md'}).first())).toBe(44);
		expect(await height(sizes.getByRole('button', {name: 'lg'}).first())).toBe(48);
		expect(await height(page.getByLabel('Name', {exact: true}).locator('..'))).toBe(40);
		expect(await height(page.locator('label.checkbox').filter({hasText: 'Yellow'}))).toBe(40);
	});

	test('a number has a button at each side, its label above and the reason below', async ({page}) => {
		const field = page.getByLabel('0 to 100, steps of 5');
		const row = field.locator('xpath=ancestor::*[contains(@class, "field")]');
		const [less, more] = [row.getByRole('button', {name: 'Less'}), row.getByRole('button', {name: 'More'})];

		await less.tap();
		await expect(field).toHaveValue('0');
		await expect(less).toBeDisabled();

		await field.fill('120');
		await field.press('Enter');
		await expect(page.getByText('At most 100')).toBeVisible();
		await expect(field).toHaveValue('120');

		const [button, frame] = [(await more.boundingBox())!, (await field.locator('..').boundingBox())!];
		expect([button.y, button.height]).toEqual([frame.y, frame.height]);

		await field.fill('100');
		await field.press('Enter');
		await expect(more).toBeDisabled();
	});

	test('a card opens with a tap anywhere but on its actions', async ({page}) => {
		const card = example(page, /^ListCard, with/).locator('.card').first();

		await card.getByText('1957').tap();
		await expect(last(page)).toHaveText('Last: opened Blue Train');

		await card.getByRole('button', {name: 'Copy Blue Train'}).tap();
		await expect(last(page)).toHaveText('Last: copied Blue Train');

		// Between the two, once they have stopped moving
		await expect(page.locator('[data-pressed]')).toHaveCount(0);
		const [copy, remove] = [(await card.getByRole('button', {name: 'Copy'}).boundingBox())!, (await card.getByRole('button', {name: 'Remove'}).boundingBox())!];
		expect(copy.height).toBe(40);
		await page.touchscreen.tap(copy.x + copy.width / 2, (copy.y + copy.height + remove.y) / 2);
		await expect(last(page)).toHaveText(/copied|removed/);

		await card.getByRole('button', {name: /^Blue Train/}).focus();
		await page.keyboard.press('Enter');
		await expect(last(page)).toHaveText('Last: opened Blue Train');
	});

	test('what is touched answers at once, and lets go when the finger moves on', async ({page}) => {
		const card = example(page, /^ListCard, with/).locator('.card').first();
		const touch = await finger(page);

		const [x, y] = await touch.down(card.getByText('1957'));
		await expect(card).toHaveAttribute('data-pressed', 'in');
		await touch.move(x, y + 30);
		await expect(card).not.toHaveAttribute('data-pressed', 'in');
		await touch.up();
		await expect(page.locator('[data-pressed]')).toHaveCount(0);
		await expect(last(page)).toHaveText('Last: nothing yet');

		await touch.down(card.getByRole('button', {name: 'Copy'}));
		await expect(card.getByRole('button', {name: 'Copy'})).toHaveAttribute('data-pressed', 'in');
		await expect(card).not.toHaveAttribute('data-pressed');
		await touch.up();
		await expect(last(page)).toHaveText('Last: copied Blue Train');
	});

	test('a field, its label and what is disabled don\'t answer to a finger, a checkbox does', async ({page}) => {
		const touch = await finger(page);

		for (const target of [page.getByLabel('Name', {exact: true}), page.getByText('Name', {exact: true}), page.getByRole('button', {name: 'Disabled'}).first()]) {
			await touch.down(target);
			await expect(page.locator('[data-pressed]')).toHaveCount(0);
			await touch.up();
		}

		await touch.down(page.locator('label.checkbox').filter({hasText: 'Yellow'}));
		await expect(page.locator('label[data-pressed=in]')).toHaveCount(1);
		await touch.up();
	});

	test('cards that load are as high as those that come, and fade', async ({page}) => {
		const cards = page.locator('[aria-hidden=true].card');
		await page.locator('label', {hasText: 'Loading cards'}).tap();

		// Nothing in the first moments
		expect(await cards.first().evaluate(card => card.getAnimations()[0].effect!.getTiming())).toMatchObject({delay: 200, fill: 'backwards'});

		const real = example(page, /^ListCard, with/).locator('.card').first();
		expect(await height(cards.first())).toBeCloseTo(await height(real), 0);
		await expect.poll(() => cards.evaluateAll(all => all.map(card => Number(getComputedStyle(card).opacity).toFixed(2)))).toEqual(['1.00', '0.67', '0.33']);
	});

	test('low rows that load are as high as those that come', async ({page}) => {
		const rows = example(page, /^ListCard, a low row/);
		await rows.locator('label', {hasText: 'Loading rows'}).tap();

		expect(await rows.locator('[aria-hidden=true].card').evaluateAll(all => all.map(card => card.getBoundingClientRect().height))).toEqual([48, 48, 48]);
	});

	test('a loading button is as large as before, without a word of it to be seen', async ({page, open}) => {
		await open('/behaviour');
		const send = page.getByRole('button', {name: 'Send'});
		const size = async () => { const {width, height} = (await send.boundingBox())!; return {width, height}; };
		const before = await size();
		await expect(send.locator('svg')).toHaveCount(0);

		await page.getByRole('button', {name: 'Toggle loading'}).tap();
		expect(await size()).toEqual(before);
		await expect(send).toHaveCSS('color', 'rgba(0, 0, 0, 0)');

		// The ring is in its middle.
		const [button, ring] = [(await send.boundingBox())!, (await send.locator('.ring').boundingBox())!];
		expect([ring.x + ring.width / 2, ring.y + ring.height / 2]).toEqual([button.x + button.width / 2, button.y + button.height / 2]);
	});

	test('the menu lights one page, and also leads back to it', async ({page}) => {
		const menu = page.getByRole('navigation', {name: 'Main'});
		const [albums, artists] = [menu.getByRole('button', {name: 'Albums'}), menu.getByRole('button', {name: 'Artists'})];

		await expect(albums).toHaveAttribute('aria-current', 'page');
		await albums.tap();
		await expect(last(page)).toHaveText('Last: menu albums');
		await artists.tap();
		await expect(menu.locator('[aria-current]')).toHaveText('Artists');
		expect(await height(artists)).toBeGreaterThanOrEqual(44);
	});

	test('low rows: one line each, their names below one another, the code is a button of its own', async ({page}) => {
		const rows = example(page, /^ListCard, a low row/).locator('.card');
		expect(await Promise.all([rows.nth(0), rows.nth(2)].map(height))).toEqual([48, 48]);
		expect(await height(rows.nth(1))).toBeGreaterThan(48);

		const row = rows.nth(1);
		await row.scrollIntoViewIfNeeded();
		const start = (await row.locator('.start').boundingBox())!;
		expect([start.width, start.height]).toEqual([48, await height(row)]);

		// Also close to its edge
		await page.touchscreen.tap(start.x + 3, start.y + 3);
		await expect(last(page)).toHaveText('Last: code 7');
		await row.getByText('Freddie').tap();
		await expect(last(page)).toHaveText('Last: opened Freddie Freeloader');
		await row.getByRole('button', {name: 'Copy'}).tap();
		await expect(last(page)).toHaveText('Last: copied Freddie Freeloader');

		await expect(page.locator('[data-pressed]')).toHaveCount(0);
		const [copy, remove] = [(await row.getByRole('button', {name: 'Copy'}).boundingBox())!, (await row.getByRole('button', {name: 'Remove'}).boundingBox())!];
		expect([copy.y, copy.x + copy.width + 4]).toEqual([remove.y, remove.x]);
	});

	test('a start that is only a text opens its row', async ({page}) => {
		const row = example(page, /^ListCard, a low row/).locator('.card', {hasText: 'Milestones'});
		await expect(row.getByRole('button')).toHaveCount(2);
		await row.scrollIntoViewIfNeeded();

		const {x, y, height: high} = (await row.boundingBox())!;
		await page.touchscreen.tap(x + 3, y + high / 2);
		await expect(last(page)).toHaveText('Last: opened Milestones');
		await row.getByRole('button', {name: 'Copy'}).tap();
		await expect(last(page)).toHaveText('Last: copied Milestones');
	});

	test('a finger held on a row does what it is for, and letting go nothing more', async ({page}) => {
		const row = example(page, /^ListCard, a low row/).locator('.card').first();
		const touch = await finger(page);

		for (const target of [row.locator('.main'), row.locator('.start button')]) {
			await row.getByRole('button', {name: 'Copy'}).tap();
			await touch.down(target);
			await page.waitForTimeout(300);
			await expect(last(page)).toHaveText('Last: copied So What');
			await expect(last(page)).toHaveText('Last: held So What');

			await touch.up();
			await page.waitForTimeout(100);
			await expect(last(page)).toHaveText('Last: held So What');
			expect(await page.evaluate(() => String(getSelection()))).toBe('');
		}
	});

	test('a finger that slides, or is held on an action, is no held row', async ({page}) => {
		const row = example(page, /^ListCard, a low row/).locator('.card').first();
		const touch = await finger(page);
		await row.getByRole('button', {name: 'Copy'}).tap();

		const [x, y] = await touch.down(row.locator('.main'));
		await touch.move(x, y - 30);
		await page.waitForTimeout(700);
		await touch.up();
		await expect(last(page)).toHaveText('Last: copied So What');

		await touch.down(row.getByRole('button', {name: 'Remove'}));
		await page.waitForTimeout(700);
		await expect(last(page)).toHaveText('Last: copied So What');
		await touch.up();
	});

	test('the day changes with the arrows and in the calendar, up to the last one', async ({page}) => {
		const days = example(page, 'DateSwitch');
		const [previous, next] = [days.getByRole('button', {name: 'Previous day'}), days.getByRole('button', {name: 'Next day'})];

		await next.tap();
		await expect(days).toContainText('03/01/27');
		await next.tap();
		await expect(next).toBeDisabled();
		await previous.tap();
		await expect(next).toBeEnabled();

		// All of the room between the arrows
		const {x, width, y, height} = (await previous.boundingBox())!;
		await page.touchscreen.tap(x + width + 5, y + height - 5);
		await page.waitForTimeout(500);
		await page.getByRole('dialog').locator('button').filter({hasText: /^1$/}).first().tap();
		await expect(days).toContainText('03/01/27');
	});
});

test.describe('windows on a phone', () => {
	test.beforeEach(({open}) => open('/behaviour'));

	const sheet = (page: Page) => page.getByRole('dialog').last();
	const top = async (page: Page) => (await sheet(page).boundingBox())!.y;

	async function openSheet(page: Page, button: string) {
		await page.getByRole('button', {name: button, exact: true}).tap();
		// It has arrived, and takes taps.
		await page.waitForTimeout(500);
	}

	test('lie at the bottom, as wide as the screen, with answers of half its width', async ({page}) => {
		await openSheet(page, 'Confirm');

		const {x, y, width, height: high} = (await sheet(page).boundingBox())!;
		expect([x, width, y + high]).toEqual([0, 360, 740]);

		const [no, yes] = [await sheet(page).getByRole('button', {name: 'No'}).boundingBox(), await sheet(page).getByRole('button', {name: 'Yes'}).boundingBox()];
		expect(no).toMatchObject({width: 159, height: 48});
		expect(yes).toMatchObject({width: 159, height: 48, y: no!.y});
	});

	test('follow a finger down, and come back or go', async ({page}) => {
		await openSheet(page, 'Confirm');
		const place = await top(page);

		const touch = await pullDown(page, 50, {lift: false});
		expect(await top(page)).toBeCloseTo(place + 50, 0);
		await touch.up();
		await expect.poll(() => top(page)).toBe(place);

		await pullDown(page, 100);
		await expect(page.getByRole('dialog')).toHaveCount(0);
	});

	test('one that asks before it closes comes back for the question', async ({page}) => {
		await openSheet(page, 'Something to lose');
		const place = await top(page);

		await pullDown(page, 120);
		const question = page.getByRole('dialog', {name: 'Leave without saving?'});
		await page.waitForTimeout(500);
		expect((await page.getByRole('dialog', {name: 'Unsaved'}).boundingBox())!.y).toBe(place);

		await question.getByRole('button', {name: 'No'}).tap();
		await expect(question).toHaveCount(0);
		await expect(page.getByRole('dialog', {name: 'Unsaved'})).toBeVisible();
	});

	test('a long one scrolls below the cross, and only goes when it is at its start', async ({page, open}) => {
		await open('/floating');
		await openSheet(page, 'Long window');
		const place = await top(page);
		expect(place).toBe(40);

		await sheet(page).evaluate(element => element.scrollTop = 300);
		const cross = await sheet(page).getByRole('button', {name: 'Close'}).boundingBox();
		expect(cross).toMatchObject({width: 40, height: 40, y: place + 16});

		await pullDown(page, 200);
		await page.waitForTimeout(400);
		await expect(page.getByRole('dialog')).toHaveCount(1);
		expect(await top(page)).toBe(place);
	});

	test('stay above the keyboard', async ({page}) => {
		await page.evaluate(() => Object.defineProperty(visualViewport, 'height', {get: () => innerHeight - 300}));
		await openSheet(page, 'Ask a number');

		const {y, height: high} = (await sheet(page).boundingBox())!;
		expect(y + high).toBe(440);
	});

	test('all choices are in view, one below the other', async ({page}) => {
		await openSheet(page, 'Ask a floor');

		const choices = sheet(page).getByRole('radio');
		await expect(choices).toHaveText(['2', '1', '0']);
		// From one side of the screen to the other
		expect((await choices.first().boundingBox())!.width).toBe(360);
		await choices.first().tap();
		await expect(choices.first()).toBeChecked();
		await sheet(page).getByRole('button', {name: 'Confirm'}).tap();

		expect(await takeLog(page)).toEqual(['2']);
	});

	test('the top of a whole screen shares a line with the cross', async ({page}) => {
		await openSheet(page, 'Full');

		const field = (await sheet(page).getByLabel('Name', {exact: true}).boundingBox())!;
		const cross = (await sheet(page).getByRole('button', {name: 'Close'}).boundingBox())!;
		expect(field.x + field.width).toBeLessThanOrEqual(cross.x);
		expect(cross).toMatchObject({x: 316, y: 16, width: 40, height: 40});
		expect(await page.locator('.scrim').evaluate(element => element.scrollWidth)).toBe(360);
	});
});

test.describe('on a wide touch screen, a till for example', () => {
	test.use({viewport: {width: 1024, height: 740}});
	test.beforeEach(({open}) => open('/'));

	test('everything is as on a desktop', async ({page}) => {
		const sizes = example(page, 'Button sizes');
		expect(await height(sizes.getByRole('button', {name: 'sm'}).first())).toBe(36);
		expect(await height(sizes.getByRole('button', {name: 'lg'}).first())).toBe(50);
		expect(await height(page.getByLabel('Name', {exact: true}).locator('..'))).toBe(36);

		const field = page.getByLabel('0 to 100, steps of 5');
		await expect(field.locator('xpath=ancestor::*[contains(@class, "field")]').getByRole('button', {name: 'More'})).toHaveCount(0);
		await expect(field.locator('..').locator('.arrows button')).toHaveCount(2);

		const touch = await finger(page);
		await touch.down(example(page, /^ListCard, with/).locator('.card').first());
		await expect(page.locator('[data-pressed]')).toHaveCount(0);
		await touch.up();
	});

	test('a window is in the middle', async ({page}) => {
		await page.getByRole('button', {name: 'confirm', exact: true}).tap();
		await page.waitForTimeout(500);

		const {x, y, height: high} = (await page.getByRole('dialog').boundingBox())!;
		expect(x).toBeGreaterThan(200);
		expect(Math.abs(y + high / 2 - 370)).toBeLessThanOrEqual(1);
	});
});
