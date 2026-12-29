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
	await expect(page.getByRole('alert').filter({hasText: 'Not a valid value'})).toBeVisible();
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

	for (const wrong of ['6', '0', '-1', '1.5', 'x']) {
		await go(wrong);
		await expect(selector).toContainText('5/5');
	}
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
