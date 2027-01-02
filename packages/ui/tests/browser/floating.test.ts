import type {Locator, Page} from '@playwright/test';
import {expect, takeLog, test} from './page.js';

test.beforeEach(({open}) => open('/floating'));

/** Inside the screen, once it has found its place */
async function expectOnScreen(page: Page, floating: Locator) {
	const {width, height} = page.viewportSize()!;

	await expect.poll(async () => {
		const box = await floating.boundingBox();

		return box && box.x >= 0 && box.y >= 0 && box.x + box.width <= width && box.y + box.height <= height;
	}).toBe(true);
}

/** Pixels between the bottom of one and the top of the other. The border of a field is one of them. */
async function gapBelow(anchor: Locator, floating: Locator) {
	const above = (await anchor.boundingBox())!;

	return Math.round((await floating.boundingBox())!.y - above.y - above.height);
}

/** Pixels between the two, whichever is above */
async function gapBetween(anchor: Locator, floating: Locator) {
	return Math.max(await gapBelow(anchor, floating), await gapBelow(floating, anchor));
}

test.describe('Menu', () => {
	const opener = (page: Page) => page.getByRole('button', {name: 'Reset'});
	const menu = (page: Page) => page.getByRole('menu', {name: 'Reset'});

	test('an Enter that is held chooses once, and does not open it again', async ({page}) => {
		await opener(page).press('Enter');
		await page.keyboard.press('ArrowDown');
		for (let i = 0; i < 5; i++) {
			await page.keyboard.down('Enter');
			await page.waitForTimeout(40);
		}
		await page.keyboard.up('Enter');

		await expect(menu(page)).toHaveCount(0);
		await expect(opener(page)).toBeFocused();
		expect(await takeLog(page)).toEqual(['all']);

		await page.keyboard.press('Enter');
		await expect(menu(page)).toBeVisible();
	});

	test('opens and closes with its button, and does what is chosen, once', async ({page}) => {
		await expect(opener(page)).toHaveAttribute('aria-expanded', 'false');
		await opener(page).click();
		await expect(menu(page)).toBeVisible();
		await expect(opener(page)).toHaveAttribute('aria-expanded', 'true');
		expect((await menu(page).boundingBox())!.width).toBeLessThan(200);
		await opener(page).click();
		await expect(menu(page)).toHaveCount(0);

		await opener(page).click();
		await menu(page).getByRole('menuitem', {name: 'All'}).click();
		await expect(menu(page)).toHaveCount(0);
		await expect(opener(page)).toBeFocused();
		expect(await takeLog(page)).toEqual(['all']);
	});

	test('the arrows, Home and End go through it, not to what is disabled, and the page does not hear of them', async ({page}) => {
		await opener(page).press('Enter');
		await expect(menu(page)).toBeFocused();

		const item = (name: string) => menu(page).getByRole('menuitem', {name});
		for (const [key, name] of [['ArrowDown', 'All'], ['ArrowDown', 'Only summer'], ['ArrowDown', 'All'], ['ArrowUp', 'Only summer'], ['Home', 'All'], ['End', 'Only summer']]) {
			await page.keyboard.press(key);
			await expect(item(name)).toBeFocused();
		}

		await page.keyboard.press('Escape');
		await expect(menu(page)).toHaveCount(0);
		await expect(opener(page)).toBeFocused();
		expect(await takeLog(page)).toEqual([]);

		await page.keyboard.press('ArrowDown');
		expect(await takeLog(page)).toEqual(['ArrowDown on the page']);
	});

	test('a scanner chooses nothing', async ({page}) => {
		await opener(page).click();
		await page.keyboard.type('L10001');
		await page.keyboard.press('Enter');

		await expect(menu(page)).toBeVisible();
		expect(await takeLog(page)).toEqual(['code L10001']);
	});

	test('closes with a click beside it, with Tab, and when its button scrolls away', async ({page}) => {
		await opener(page).click();
		await page.getByLabel('After').click();
		await expect(menu(page)).toHaveCount(0);
		await expect(page.getByLabel('After')).toBeFocused();

		await opener(page).click();
		await page.keyboard.press('ArrowDown');
		await page.keyboard.press('Tab');
		await expect(menu(page)).toHaveCount(0);
		await expect(page.getByRole('button', {name: 'Filters'})).toBeFocused();

		await page.getByRole('button', {name: 'Long window'}).click();
		const button = page.getByRole('dialog').getByRole('button', {name: 'Do'});
		await page.waitForTimeout(450);
		await button.click();
		await expect(page.getByRole('menu')).toBeVisible();
		// On a phone the window scrolls itself.
		await page.locator('.scrim, .window').evaluateAll(elements => elements.forEach(element => element.scrollTop = 0));
		await expect(page.getByRole('menu')).toHaveCount(0);
	});

	test('a window it opens gives the focus back to its button', async ({page}) => {
		await opener(page).click();
		await menu(page).getByRole('menuitem', {name: 'Only summer'}).click();
		await expect(page.getByRole('dialog', {name: 'Only the summer?'})).toBeFocused();

		await page.keyboard.press('Escape');
		await expect(opener(page)).toBeFocused();
	});

	test('in the corner of the screen it opens upwards, stays inside and scrolls', async ({page}) => {
		await page.getByRole('button', {name: 'Corner'}).click();
		const corner = page.getByRole('menu', {name: 'Corner'});
		await expectOnScreen(page, corner);
		expect(await gapBelow(corner, page.getByRole('button', {name: 'Corner'}))).toBe(4);

		await page.keyboard.press('End');
		await expect(corner.getByRole('menuitem', {name: 'place 29'})).toBeInViewport();
		await page.keyboard.press('Enter');
		expect(await takeLog(page)).toEqual(['corner 29']);
	});
});

test('Dropdown: Tab goes through what is in it, and closes it at the end', async ({page}) => {
	await page.getByRole('button', {name: 'Filters'}).click();
	const panel = page.getByRole('dialog', {name: 'Filters'});
	await expect(panel).toBeFocused();

	await page.keyboard.press('Tab');
	await expect(panel.getByLabel('Word')).toBeFocused();
	await page.keyboard.press('Tab');
	await page.keyboard.press('Enter');
	await expect(panel).toBeVisible();
	expect(await takeLog(page)).toEqual(['filtered']);

	await page.keyboard.press('Tab');
	await expect(panel).toHaveCount(0);
});

test.describe('Autocomplete', () => {
	const options = (page: Page) => page.getByRole('listbox').getByRole('option');

	test('suggests what fits, and the mouse chooses one', async ({page}) => {
		const code = page.getByRole('combobox', {name: 'Code'});
		await code.click();
		await expect(options(page)).toHaveCount(5);

		await code.pressSequentially('ro');
		await expect(options(page)).toHaveText(['RO-5', 'RO-55']);
		await expect(page.getByLabel('Code is')).toHaveText('ro');

		await options(page).last().click();
		await expect(code).toHaveValue('RO-55');
		await expect(code).toBeFocused();
		await expect(options(page)).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['chosen RO-55']);
	});

	test('the arrows choose, and Enter takes that without sending the form', async ({page}) => {
		const code = page.getByRole('combobox', {name: 'Code'});
		await code.focus();
		await page.keyboard.press('ArrowDown');
		await page.keyboard.press('ArrowDown');
		await expect(page.getByRole('option', {name: 'AT-10'})).toHaveAttribute('aria-selected', 'true');
		expect(await code.getAttribute('aria-activedescendant')).toBe(await page.getByRole('option', {name: 'AT-10'}).getAttribute('id'));

		await page.keyboard.press('Enter');
		await expect(code).toHaveValue('AT-10');
		expect(await takeLog(page)).toEqual(['chosen AT-10']);

		await page.keyboard.press('Enter');
		expect(await takeLog(page)).toEqual(['sent']);
	});

	test('a text of its own stays with Enter, also after the arrows', async ({page}) => {
		const code = page.getByRole('combobox', {name: 'Code'});
		await code.focus();
		await page.keyboard.press('ArrowDown');
		await page.keyboard.type('at', {delay: 60});
		await expect(options(page)).toHaveCount(3);
		await page.keyboard.press('Enter');

		await expect(code).toHaveValue('at');
		await expect(options(page)).toHaveCount(0);
		await page.keyboard.press('Tab');
		await expect(page.getByLabel('Code is')).toHaveText('at');
		expect(await takeLog(page)).toEqual(['sent']);
	});

	test('up from the first suggestion leads back to the text', async ({page}) => {
		await page.getByRole('combobox', {name: 'Code'}).focus();
		await page.keyboard.press('ArrowDown');
		await page.keyboard.press('ArrowUp');
		await expect(page.locator('[aria-selected=true]')).toHaveCount(0);
		await page.keyboard.press('ArrowUp');
		await expect(options(page).last()).toHaveAttribute('aria-selected', 'true');
	});

	test('a scanner chooses the code it types, not a longer one', async ({page}) => {
		const code = page.getByRole('combobox', {name: 'Code'});
		await code.focus();
		await page.keyboard.type('at-1');
		await page.keyboard.press('Enter');
		await expect(code).toHaveValue('AT-1');

		await code.fill('');
		await page.keyboard.type('AT-111');
		await page.keyboard.press('Enter');
		await expect(code).toHaveValue('AT-111');
		expect(await takeLog(page)).toEqual(['chosen AT-1', 'sent', 'sent']);
	});

	test('takes the first suggestion with Enter if the app wants it so', async ({page}) => {
		const field = page.getByRole('combobox', {name: 'Takes the first'});
		const chosen = page.locator('[aria-selected=true]');

		await field.focus();
		await expect(chosen).toHaveText('Bent 100');
		await page.keyboard.type('r');
		await expect(chosen).toHaveText('Redster');
		await page.keyboard.press('Enter');
		await expect(field).toHaveValue('Redster');

		await field.fill('bent');
		await expect(options(page)).toHaveText(['Bent 100', 'Bent']);
		await page.keyboard.press('ArrowDown');
		await page.keyboard.press('Enter');
		await expect(field).toHaveValue('Bent');

		await field.fill('bent');
		await page.keyboard.press('ArrowUp');
		await expect(chosen).toHaveCount(0);
		await page.keyboard.press('Tab');
		await expect(field).toHaveValue('bent');

		await field.fill('b');
		await options(page).last().click();
		expect(await takeLog(page)).toEqual(['keydown Redster', 'keydown Bent', 'click Bent']);
	});

	test('Enter in a field that nobody touched chooses nothing', async ({page}) => {
		const code = page.getByRole('combobox', {name: 'Code'});
		await code.fill('AT-1');
		await code.blur();
		await code.press('Enter');

		expect(await takeLog(page)).toEqual(['sent']);
	});

	test('suggestions may arrive while someone types', async ({page}) => {
		const model = page.getByRole('combobox', {name: 'Model'});
		await model.pressSequentially('bent');
		await expect(options(page)).toHaveText(['Bent 100', 'Bent 110']);
		await expect(model).toHaveAttribute('aria-expanded', 'true');
	});

	test('the cross empties it and shows all, Escape closes the list', async ({page}) => {
		const code = page.getByRole('combobox', {name: 'Code'});
		await code.fill('ro');
		await page.getByRole('button', {name: 'Clear', exact: true}).last().click();

		await expect(code).toHaveValue('');
		await expect(code).toBeFocused();
		await expect(options(page)).toHaveCount(5);

		await page.keyboard.press('Escape');
		await expect(options(page)).toHaveCount(0);
	});

	test('in a list that scrolls the suggestions are whole, follow the field and go away with it', async ({page}) => {
		const field = page.getByRole('combobox', {name: 'In a row'});
		const rows = page.getByLabel('Rows');
		await field.click();

		const list = page.getByRole('listbox');
		await expectOnScreen(page, list);
		await expect(options(page).last()).toBeInViewport({ratio: 1});

		await rows.evaluate(element => element.scrollTop += 30);
		await expect.poll(() => gapBetween(field, list)).toBe(5);

		await rows.evaluate(element => element.scrollTop = 900);
		await expect(list).toBeHidden();
		await rows.evaluate(element => element.scrollTop = 300);
		await expect(list).toBeVisible();
	});

	test('in a window: at its place when it opens with it, and Escape closes the list first', async ({page}) => {
		await page.getByRole('button', {name: 'Long window'}).click();
		const window = page.getByRole('dialog');
		const name = window.getByRole('combobox', {name: 'Name'});
		await expect(name).toBeFocused();
		await expect(options(page)).toHaveCount(3);
		await page.waitForTimeout(450);
		expect(await gapBelow(name, page.getByRole('listbox'))).toBe(5);

		await page.keyboard.press('Escape');
		await expect(options(page)).toHaveCount(0);
		await expect(window).toBeVisible();
		expect(await takeLog(page)).toEqual([]);

		const city = window.getByRole('combobox', {name: 'City'});
		await city.click();
		await expectOnScreen(page, page.getByRole('listbox'));
		await options(page).last().click();
		expect(await takeLog(page)).toEqual(['city Turin']);

		await page.keyboard.press('Escape');
		await expect(window).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['asked']);
	});
});

test('EditableText on double click: a single one does nothing, Enter asks', async ({page}) => {
	const text = page.getByRole('button', {name: 'Edit'});
	const question = page.getByRole('dialog', {name: 'New value'});

	await text.click();
	await page.waitForTimeout(500);
	await expect(question).toHaveCount(0);

	await text.dblclick();
	await expect(question).toHaveCount(1);
	await question.getByRole('textbox').fill('new');
	await page.keyboard.press('Enter');
	await expect(question).toHaveCount(0);
	expect(await takeLog(page)).toEqual(['edited new']);

	await text.press('Enter');
	await expect(question).toHaveCount(1);
});

test('inView knows which rows of a list can be seen', async ({page}) => {
	const seen = page.getByLabel('In view');
	const rows = page.getByLabel('Rows');
	await rows.evaluate(list => list.scrollIntoView({block: 'center'}));
	await expect(seen).toHaveText(/^0 1 2 3 4( 5)?$/);

	await rows.evaluate(list => list.scrollTop = list.scrollHeight);
	await expect(seen).toHaveText(/^(24 )?25 26 27 28 29$/);
});
