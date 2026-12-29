import {expect, takeLog, test} from './page.js';

test('DatePicker says the new day once, and the same one only to take its time away', async ({page, open}) => {
	await open('/behaviour');

	const pick = page.getByLabel('Pick');
	const calendar = page.getByRole('dialog');
	await expect(pick).toHaveText('12/17/26');

	// The value is nine o'clock on that day, then midnight.
	for (const said of [['day Thu Dec 17 2026'], []]) {
		await pick.click();
		await calendar.getByRole('button', {name: 'December 17, 2026'}).click();
		await expect(calendar).toHaveCount(0);
		expect(await takeLog(page)).toEqual(said);
	}

	await pick.click();
	await calendar.getByRole('button', {name: 'Next month'}).click();
	await expect(calendar.getByRole('heading')).toHaveText('January 2027');
	await calendar.getByRole('button', {name: 'January 5, 2027'}).click();
	await expect(pick).toHaveText('01/05/27');
	expect(await takeLog(page)).toEqual(['day Tue Jan 05 2027']);
});

test('the calendar works with the keyboard', async ({page, open}) => {
	await open('/behaviour');

	const pick = page.getByLabel('Pick');
	await pick.press('Enter');

	const day = (name: string) => page.getByRole('dialog').getByRole('button', {name});
	await expect(day('December 17, 2026')).toBeFocused();

	await page.keyboard.press('ArrowRight');
	await page.keyboard.press('ArrowDown');
	await page.keyboard.press('ArrowDown');
	await expect(day('January 1, 2027')).toBeFocused();
	await expect(page.getByRole('dialog').getByRole('heading')).toHaveText('January 2027');

	await page.keyboard.press('PageUp');
	await expect(day('December 1, 2026')).toBeFocused();

	await page.keyboard.press('Enter');
	await expect(pick).toHaveText('12/01/26');
	await expect(pick).toBeFocused();
});

test('Escape closes the calendar without a change', async ({page, open}) => {
	await open('/behaviour');

	await page.getByLabel('Pick').click();
	await page.keyboard.press('Escape');

	await expect(page.getByRole('dialog')).toHaveCount(0);
	expect(await takeLog(page)).toEqual([]);
});

test('the calendar goes with its picker', async ({page, open}) => {
	await open('/behaviour');

	// As when someone else changes the list. The page is behind the window, so the mouse can't do it.
	const pressBehind = (name: string) => page.getByRole('button', {name, includeHidden: true}).evaluate((button: HTMLElement) => button.click());

	for (const change of ['Draw anew', 'Returned']) {
		await page.getByLabel('Due back').click();
		await expect(page.getByRole('dialog')).toBeVisible();

		await pressBehind(change);
		await expect(page.getByRole('dialog')).toHaveCount(0);
		expect(await takeLog(page)).toEqual([]);
	}

	await expect(page.getByLabel('Due back')).toBeDisabled();
});

test('a day that may be empty is emptied in the calendar or with a right click', async ({page, open}) => {
	await open('/');

	const day = page.getByLabel('May be empty');
	await expect(day).toHaveText('2026');

	await day.click();
	await page.getByRole('dialog').getByRole('button', {name: 'No date'}).click();
	await expect(day).toHaveText('');

	await day.click();
	await page.getByRole('dialog').locator('[tabindex="0"]').first().click();
	await expect(day).not.toHaveText('');

	await day.click({button: 'right'});
	await expect(day).toHaveText('');
});

test('pickPeriod takes two days, the second not before the first', async ({page, open}) => {
	await page.clock.setFixedTime(new Date('2026-12-15T10:00:00'));
	await open('/');

	await page.getByRole('button', {name: 'Choose a period'}).click();
	const calendar = page.getByRole('dialog');

	await calendar.getByRole('button', {name: 'December 10, 2026'}).click();
	await expect(calendar.getByRole('button', {name: 'December 9, 2026'})).toBeDisabled();
	await expect(calendar.getByRole('button', {name: 'Previous month'})).toHaveCount(0);

	await calendar.getByRole('button', {name: 'December 12, 2026'}).click();
	await expect(page.getByText('Thu Dec 10 2026 to Sat Dec 12 2026')).toBeVisible();
});

test('names come from the language, days outside the limits can not be chosen', async ({page, open}) => {
	await open('/');

	const italian = page.getByRole('group', {name: /^Calendar/}).locator('table').last();
	await expect(italian.locator('th').first()).toHaveText('lun');
	await expect(italian.getByRole('button', {name: 'lunedì 7 dicembre 2026'})).toBeDisabled();
	await expect(italian.getByRole('button', {name: 'martedì 8 dicembre 2026'})).toBeEnabled();
	await expect(italian.getByRole('button', {name: 'sabato 19 dicembre 2026'})).toHaveAttribute('aria-pressed', 'false');
	await expect(italian.getByRole('button', {name: 'martedì 22 dicembre 2026'})).toHaveAttribute('aria-pressed', 'true');
});
