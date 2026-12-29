import {expect, takeLog, test} from './page.js';

test('EditableText asks with the text it has, and refuses what is no number', async ({page, open}) => {
	await open('/');
	const row = page.getByRole('group', {name: 'Table and EditableText'}).locator('tbody tr').first();

	await row.getByRole('button', {name: 'Click to change'}).click();
	await expect(page.getByRole('dialog').getByRole('textbox')).toHaveValue('Click to change');
	await page.keyboard.type(' changed ');
	await page.keyboard.press('Enter');
	await expect(row.getByRole('button', {name: 'changed'})).toBeVisible();

	await row.getByRole('button', {name: '3', exact: true}).press('Enter');
	await page.keyboard.type('many');
	await page.keyboard.press('Enter');
	await expect(page.getByRole('dialog').getByText('Not a valid value')).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(page.getByRole('dialog')).toHaveCount(0);
	await expect(row.getByRole('button', {name: '3', exact: true})).toBeVisible();

	await row.getByRole('button', {name: 'M', exact: true}).click();
	await page.getByRole('dialog').getByRole('combobox').selectOption('L');
	await page.getByRole('dialog').getByRole('button', {name: 'Confirm'}).click();
	await expect(row.getByRole('button', {name: 'L', exact: true})).toBeVisible();
});

test('PageSelector goes to a page that exists', async ({page, open}) => {
	await open('/');
	const selector = page.getByRole('group', {name: 'PageSelector'});
	const go = async (text: string) => {
		await selector.getByRole('button', {name: /^Page/}).click();
		await page.keyboard.type(text);
		await page.keyboard.press('Enter');
		await expect(page.getByRole('dialog')).toHaveCount(0);
	};

	await expect(selector.getByRole('button', {name: 'Previous page'})).toBeDisabled();

	await go('5');
	await expect(selector).toContainText('5/5');
	await expect(selector.getByRole('button', {name: 'Next page'})).toBeDisabled();

	await selector.getByRole('button', {name: /^Page/}).click();

	for (const [wrong, reason] of [['6', 'At most 5'], ['0', 'At least 1'], ['1.5', 'Whole numbers only']]) {
		await page.getByRole('dialog').getByRole('textbox').fill(wrong);
		await page.keyboard.press('Enter');
		await expect(page.getByRole('dialog').getByText(reason)).toBeVisible();
	}

	await page.keyboard.press('Escape');
	await expect(selector).toContainText('5/5');
});

test('a notification can be undone, also over a window', async ({page, open}) => {
	await open('/behaviour');

	await page.getByRole('button', {name: 'Return', exact: true}).click();
	await page.getByRole('button', {name: 'Undo'}).click();
	await expect(page.getByRole('button', {name: 'Undo'})).toHaveCount(0);
	expect(await takeLog(page)).toEqual(['undone']);

	await page.getByRole('button', {name: 'Return', exact: true}).click();
	await page.getByRole('button', {name: 'Confirm', exact: true}).click();
	await page.getByRole('button', {name: 'Undo'}).click();
	expect(await takeLog(page)).toEqual(['undone']);
	await expect(page.getByRole('dialog')).toHaveCount(1);
});

test('Accordion opens with the keyboard, Tooltip with the focus', async ({page, open}) => {
	await open('/');

	const accordion = page.getByRole('group', {name: 'Accordion'}).locator('details').first();
	await accordion.locator('summary').press('Enter');
	await expect(accordion).toHaveAttribute('open', '');

	const tooltip = page.getByRole('tooltip', {name: 'By Ada'});
	await expect(tooltip).toHaveCount(0);
	await page.getByRole('button', {name: 'Under the mouse'}).focus();
	await expect(tooltip).toBeInViewport();
});

test('a loading Button is not pressed, also not with the keyboard', async ({page, open}) => {
	await open('/behaviour');

	await page.getByRole('button', {name: 'Busy'}).press('Enter');
	expect(await takeLog(page)).toEqual([]);
});

test('a loading Button does not send its form, by click or by Enter', async ({page, open}) => {
	await open('/behaviour');

	await page.getByRole('button', {name: 'Send'}).click();
	expect(await takeLog(page)).toEqual(['sent']);

	await page.getByRole('button', {name: 'Toggle loading'}).click();
	await page.getByLabel('In a form').press('Enter');
	await page.getByRole('button', {name: 'Send'}).dispatchEvent('click');
	expect(await takeLog(page)).toEqual([]);
});

test('every colour a component asks for is in the theme, dark and light', async ({page, open}) => {
	await open('/');

	const missing = () => page.evaluate(() => {
		const root = getComputedStyle(document.documentElement);
		const asked = [...document.styleSheets].flatMap(sheet => [...sheet.cssRules]).flatMap(rule => rule.cssText.match(/var\(--ui-[\w-]+\)/g) ?? []);
		const inline = [...document.querySelectorAll('[style]')].flatMap(element => element.getAttribute('style')!.match(/var\(--ui-[\w-]+\)/g) ?? []);

		return [...new Set([...asked, ...inline])].map(name => name.slice(4, -1)).filter(name => !root.getPropertyValue(name));
	});

	expect(await missing()).toEqual([]);

	await page.getByRole('switch', {name: 'Light', exact: true}).check();
	await expect(page.locator('html')).toHaveCSS('color-scheme', 'light');
	await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
	expect(await missing()).toEqual([]);
});

test('a colour with a name can be read in the browser too', async ({page, open}) => {
	await open('/');

	const colours = page.getByRole('group', {name: /^Any CSS colour/});
	await expect(colours.getByRole('button', {name: 'white'}).first()).toHaveCSS('color', 'rgb(16, 17, 19)');
	await expect(colours.getByRole('button', {name: 'black'}).first()).toHaveCSS('color', 'rgb(255, 255, 255)');
	await expect(colours.getByRole('button', {name: 'Tomato'}).nth(1)).toHaveCSS('background-color', 'rgba(255, 99, 71, 0.35)');
});

test('a short notification is as wide as the others', async ({page, open}) => {
	await open('/behaviour');
	await page.getByRole('button', {name: 'Return', exact: true}).click();

	const notification = page.locator('.notification', {hasText: 'Returned'});
	await expect.poll(async () => (await notification.boundingBox())?.width).toBe(300);
});

test('a small window has 440 pixels for its contents', async ({page, open}) => {
	await open('/behaviour');
	await page.getByRole('button', {name: 'Confirm', exact: true}).click();

	const contents = page.getByRole('dialog', {name: 'Sure?'}).locator('> div');
	await expect.poll(async () => (await contents.boundingBox())?.width).toBe(440);
});
