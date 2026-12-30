import type {Page} from '@playwright/test';
import {expect, takeLog, test} from './page.js';

/** As fast as a scanner. A person: `keyboard.type(text, {delay: 90})` */
async function scan(page: Page, code: string) {
	await page.keyboard.type(code);
	await page.keyboard.press('Enter');
}

test.beforeEach(({open}) => open('/behaviour'));

test.describe('on the page', () => {
	test('a code is told, and does not press the button that has the focus', async ({page}) => {
		await page.getByRole('button', {name: 'Confirm', exact: true}).focus();
		await scan(page, 'L10001');

		await expect(page.getByRole('dialog')).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['code L10001']);
	});

	test('with the cursor in a field it goes there', async ({page}) => {
		await page.getByLabel('Scan').focus();
		await scan(page, 'L10001');

		expect(await takeLog(page)).toEqual(['scan L10001']);
	});
});

test.describe('in a window', () => {
	test.beforeEach(async ({page}) => {
		await page.getByRole('button', {name: 'Note', exact: true}).click();
		await expect(page.getByLabel('Note', {exact: true})).toBeFocused();
	});

	test('presses no button', async ({page}) => {
		await page.getByRole('button', {name: 'Ask in here'}).focus();
		await scan(page, 'L10001');

		await expect(page.getByRole('dialog')).toHaveCount(1);
		expect(await takeLog(page)).toEqual([]);
	});

	test('leaves a field as it was, with the cursor', async ({page}) => {
		const note = page.getByLabel('Note', {exact: true});
		await note.press('End');
		await page.keyboard.type('er', {delay: 90});
		await page.waitForTimeout(100);
		await page.keyboard.press('ArrowLeft');
		await scan(page, 'L10001');

		await expect(note).toHaveValue('older');
		await page.keyboard.type('X', {delay: 90});
		await expect(note).toHaveValue('oldeXr');

		const remarks = page.getByLabel('Remarks');
		await remarks.focus();
		await scan(page, 'L10001');
		await expect(remarks).toHaveValue('two lines');

		const pieces = page.getByLabel('Pieces');
		await pieces.focus();
		await scan(page, '123');
		await expect(pieces).toHaveValue('1');
		await pieces.blur();
		expect(await takeLog(page)).toEqual(['note oldeXr']);
	});

	test('chooses nothing in a list, where a person can', async ({page}) => {
		const length = page.getByLabel('Length');
		await length.focus();
		await scan(page, '3001');
		await page.waitForTimeout(200);
		await expect(length).toHaveValue('2 days');
		expect(await takeLog(page)).toEqual([]);

		await page.waitForTimeout(1000); // until the browser forgets the letters
		await page.keyboard.press('3');
		await expect.poll(() => takeLog(page)).toEqual(['length 3 days']);
		await expect(length).toHaveValue('3 days');
	});

	test('goes into a field that asks for a code', async ({page}) => {
		await page.getByLabel('Serial number').focus();
		await scan(page, 'WSBC1234');

		await expect(page.getByLabel('Serial number')).toHaveValue('WSBC1234');
	});

	test('what a person types fast stays, with its Enter', async ({page}) => {
		const note = page.getByLabel('Note', {exact: true});
		await note.fill('');
		await page.keyboard.type('Marco', {delay: 45});
		await page.waitForTimeout(45);
		await page.keyboard.press('Enter');

		await expect(note).toHaveValue('Marco');
	});
});

test('questions: a code goes only where one is asked for', async ({page}) => {
	await page.getByRole('button', {name: 'Edit the text'}).click();
	const text = page.getByRole('dialog').getByRole('textbox');
	await expect(text).toBeFocused();
	await scan(page, 'L10001');
	await expect(text).toHaveValue('scratched');
	await page.keyboard.press('Escape');
	await expect(page.getByRole('dialog')).toHaveCount(0);

	await page.getByRole('button', {name: 'Edit the code'}).click();
	await expect(text).toBeFocused();
	await scan(page, 'L10001');
	await expect(page.getByRole('dialog')).toHaveCount(0);
	expect(await takeLog(page)).toEqual(['edited L10001']);
});

test('a code whose keys go to two places is left in neither', async ({page}) => {
	const scanned = page.getByLabel('Scan');
	await scanned.focus();
	await page.getByRole('button', {name: 'Note', exact: true}).evaluate((button: HTMLElement) => setTimeout(() => button.click(), 60));
	await page.keyboard.type('L1000123456', {delay: 12});
	await page.keyboard.press('Enter');

	await expect(page.getByLabel('Note', {exact: true})).toHaveValue('old');
	await expect(scanned).toHaveValue('');
});

test.describe('a page that hears of refused codes', () => {
	test.beforeEach(({open}) => open('/scan'));

	const dialogs = (page: Page) => page.getByRole('dialog');

	test('behind a message it may take the code and close the message', async ({page}) => {
		await scan(page, 'X11');
		await expect(page.getByRole('dialog', {name: 'Not found'})).toBeFocused();

		await scan(page, 'L10001');
		await expect(dialogs(page)).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['refused L10001: message', 'code L10001']);
	});

	test('the next message takes the place of the last one', async ({page}) => {
		await scan(page, 'X11');
		await expect(page.getByRole('dialog', {name: 'Not found'})).toBeFocused();

		await scan(page, 'X22');
		await expect(dialogs(page)).toHaveCount(1);
		await expect(dialogs(page)).toContainText('X22');
		await expect(dialogs(page)).toBeFocused();
	});

	for (const [button, kind] of [['Confirm', 'question'], ['Ask', 'question'], ['Choose', 'question'], ['Period', 'question'], ['Day', 'question'], ['Window', 'window']]) {
		test(`"${button}" opens a ${kind}, which stays unanswered`, async ({page}) => {
			await page.getByLabel(button, {exact: true}).or(page.getByRole('button', {name: button, exact: true})).click();
			await expect(dialogs(page)).toHaveCount(1);
			await scan(page, 'L10001');

			await expect(dialogs(page)).toHaveCount(1);
			expect(await takeLog(page)).toEqual([`refused L10001: ${kind}`]);
		});
	}

	test('hears of it once the field is as it was', async ({page}) => {
		await page.getByRole('button', {name: 'Ask', exact: true}).click();
		await expect(dialogs(page).getByRole('textbox')).toBeFocused();
		await scan(page, 'L10001');

		await expect(dialogs(page).getByRole('textbox')).toHaveValue('Ada');
		expect(await takeLog(page)).toEqual(['refused L10001: question']);
	});

	test('sees a question below a message in $modals', async ({page}) => {
		await page.getByRole('button', {name: 'Message over a question'}).click();
		await expect(page.getByRole('dialog', {name: 'One moment'})).toBeFocused();
		await scan(page, 'L10001');

		await expect(dialogs(page)).toHaveCount(2);
		expect(await takeLog(page)).toEqual(['refused L10001: message']);
	});

	test('hears nothing of a code that a field takes', async ({page}) => {
		await page.getByLabel('Scan').focus();
		await scan(page, 'L10001');
		await expect(page.getByLabel('Scan')).toHaveValue('L10001');

		await page.getByRole('button', {name: 'Ask a code'}).click();
		await expect(dialogs(page).getByRole('textbox')).toBeFocused();
		await scan(page, 'L10002');
		await expect(dialogs(page)).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['L10002']);
	});
});
