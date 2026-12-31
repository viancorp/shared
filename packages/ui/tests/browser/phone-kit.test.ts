import type {Locator, Page} from '@playwright/test';
import {expect, test} from './page.js';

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
		move: (x: number, y: number) => send('touchMove', x, y),
		up: () => send('touchEnd'),
	};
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
		const card = example(page, /^ListCard/).locator('.card').first();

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
		const card = example(page, /^ListCard/).locator('.card').first();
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

		const real = example(page, /^ListCard/).locator('.card').first();
		expect(await height(cards.first())).toBeCloseTo(await height(real), 0);
		await expect.poll(() => cards.evaluateAll(all => all.map(card => Number(getComputedStyle(card).opacity).toFixed(2)))).toEqual(['1.00', '0.67', '0.33']);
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

	test('the buttons of a page stay at its top, edge to edge', async ({page}) => {
		const region = page.getByRole('region', {name: 'Page'});
		const button = region.getByRole('button', {name: 'New'});
		await region.scrollIntoViewIfNeeded();

		const before = (await button.boundingBox())!;
		await region.evaluate(element => element.scrollTo(0, 80));
		expect(await button.boundingBox()).toEqual(before);

		const [bar, box] = [(await button.locator('..').boundingBox())!, await region.evaluate(element => element.clientWidth)];
		expect(bar.width).toBe(box);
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
		await touch.down(example(page, /^ListCard/).locator('.card').first());
		await expect(page.locator('[data-pressed]')).toHaveCount(0);
		await touch.up();
	});
});
