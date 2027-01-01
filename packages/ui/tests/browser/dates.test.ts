import type {Page} from '@playwright/test';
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

test('pickPeriod takes two days, an earlier second one is the new first', async ({page, open}) => {
	await page.clock.setFixedTime(new Date('2026-12-15T10:00:00'));
	await open('/');

	await page.getByRole('button', {name: 'Choose a period'}).click();
	const calendar = page.getByRole('dialog');

	await calendar.getByRole('button', {name: 'December 10, 2026'}).click();
	await calendar.getByRole('button', {name: 'December 9, 2026'}).click();
	await expect(calendar.getByRole('button', {name: 'December 9, 2026'})).toHaveAttribute('aria-pressed', 'true');
	await expect(calendar.getByRole('button', {name: 'December 10, 2026'})).toHaveAttribute('aria-pressed', 'false');

	await calendar.getByRole('button', {name: 'December 12, 2026'}).click();
	await expect(page.getByText('Wed Dec 09 2026 to Sat Dec 12 2026')).toBeVisible();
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

test('the month and the year in the title are chosen from twelve, and change nothing by themselves', async ({page, open}) => {
	await open('/behaviour');

	const pick = page.getByLabel('Pick');
	await pick.click();

	const calendar = page.getByRole('dialog');
	const title = calendar.getByRole('heading');
	const button = (name: string) => calendar.getByRole('button', {name, exact: true});
	const tiles = calendar.locator('button[aria-pressed]');

	// The month: another year with the arrows, then one of its months.
	await title.getByRole('button', {name: 'December'}).click();
	await expect(title).toHaveText('2026');
	await expect(tiles).toHaveCount(12);
	await expect(button('December 2026')).toHaveAttribute('aria-pressed', 'true');
	await button('Next year').click();
	await expect(title).toHaveText('2027');
	await expect(button('December 2027')).toHaveAttribute('aria-pressed', 'false');
	await button('March 2027').click();
	await expect(title).toHaveText('March 2027');

	// The year, from the days: the same month.
	await title.getByRole('button', {name: '2027'}).click();
	await expect(title).toHaveText('2023 – 2034');
	await button('Later years').click();
	await expect(title).toHaveText('2035 – 2046');
	await button('Earlier years').click();
	await button('2030').click();
	await expect(title).toHaveText('March 2030');

	// The year, from the months: back to the months.
	await title.getByRole('button', {name: 'March'}).click();
	await title.getByRole('button', {name: '2030'}).click();
	await button('2028').click();
	await expect(title).toHaveText('2028');
	await button('February 2028').click();
	await expect(title).toHaveText('February 2028');

	await expect(pick).toHaveText('12/17/26');
	expect(await takeLog(page)).toEqual([]);

	await calendar.getByRole('button', {name: 'February 29, 2028'}).click();
	await expect(pick).toHaveText('02/29/28');
	expect(await takeLog(page)).toEqual(['day Tue Feb 29 2028']);
});

test('months and years work with the keyboard, Escape goes back to the days first', async ({page, open}) => {
	await open('/behaviour');
	await page.getByLabel('Pick').press('Enter');

	const calendar = page.getByRole('dialog');
	const title = calendar.getByRole('heading');
	const button = (name: string) => calendar.getByRole('button', {name, exact: true});
	const day = (name: string) => calendar.getByRole('button', {name});

	await title.getByRole('button', {name: 'December'}).press('Enter');
	await expect(button('December 2026')).toBeFocused();
	await page.keyboard.press('ArrowRight');
	await expect(button('January 2027')).toBeFocused();
	await page.keyboard.press('ArrowDown');
	await page.keyboard.press('PageDown');
	await expect(button('April 2028')).toBeFocused();

	// Looked at, not chosen
	await page.keyboard.press('Escape');
	await expect(title).toHaveText('December 2026');
	await expect(day('December 17, 2026')).toBeFocused();

	await title.getByRole('button', {name: '2026'}).press('Enter');
	await expect(button('2026')).toBeFocused();
	await page.keyboard.press('ArrowUp');
	await page.keyboard.press('ArrowUp');
	await expect(button('2020')).toBeFocused();
	await expect(title).toHaveText('2010 – 2021');
	await page.keyboard.press('Enter');
	await expect(day('December 17, 2020')).toBeFocused();

	// Also with the cursor on none of its buttons, as after a click in Safari
	await title.getByRole('button', {name: 'December'}).click();
	await calendar.focus();
	await page.keyboard.press('Escape');
	await expect(title).toHaveText('December 2020');

	await page.keyboard.press('Escape');
	await expect(calendar).toHaveCount(0);
	await expect(page.getByLabel('Pick')).toHaveText('12/17/26');
	await expect(page.getByLabel('Pick')).toBeFocused();
	expect(await takeLog(page)).toEqual([]);
});

test('months and years outside the limits can not be chosen, today\'s are marked', async ({page, open}) => {
	await page.clock.setFixedTime(new Date('2027-01-05T10:00:00'));
	await open('/');

	// From 8 December 2026 to 20 January 2027, in Italian
	const calendar = page.getByRole('group', {name: /^Calendar/}).locator('.calendar').last();
	const title = calendar.getByRole('heading');
	const enabled = calendar.locator('button[aria-pressed]:enabled');
	const today = calendar.locator('[aria-current=date]');

	await title.getByRole('button', {name: 'dicembre'}).click();
	await expect(enabled).toHaveText(['dicembre']);
	await expect(today).toHaveCount(0);
	await expect(calendar.getByRole('button', {name: 'Previous year'})).toHaveCount(0);
	await calendar.getByRole('button', {name: 'Next year'}).click();
	await expect(enabled).toHaveText(['gennaio']);
	await expect(today).toHaveText('gennaio');
	await expect(calendar.getByRole('button', {name: 'Next year'})).toHaveCount(0);

	await enabled.click();
	await title.getByRole('button', {name: '2027'}).click();
	await expect(enabled).toHaveText(['2026', '2027']);
	await expect(today).toHaveText('2027');

	// January 2026 is outside: the first day there is, in its place
	await enabled.first().click();
	await expect(calendar.getByRole('button', {name: 'martedì 8 dicembre 2026'})).toBeFocused();
});

test('pickPeriod takes days that are years apart', async ({page, open}) => {
	await page.clock.setFixedTime(new Date('2026-12-15T10:00:00'));
	await open('/');

	await page.getByRole('button', {name: 'Choose a period'}).click();
	const calendar = page.getByRole('dialog');
	await calendar.getByRole('button', {name: 'December 20, 2026'}).click();

	await calendar.getByRole('heading').getByRole('button', {name: '2026'}).click();
	await expect(calendar.getByRole('button', {name: '2025'})).toBeEnabled(); // an earlier day is a new first one
	await calendar.getByRole('button', {name: '2028'}).click();
	await calendar.getByRole('button', {name: 'December 3, 2028'}).click();

	await expect(page.getByText('Sun Dec 20 2026 to Sun Dec 03 2028')).toBeVisible();
});

test.describe('DateSwitch for months', () => {
	const months = (page: Page) => page.getByRole('group', {name: 'Months, with arrows'});

	test('the arrows and the arrow keys go from month to month, up to the last one', async ({page, open}) => {
		await open('/');
		const value = months(page).getByRole('status');
		await expect(months(page).getByRole('button', {name: 'January 2027'})).toBeVisible();

		const width = async () => (await months(page).getByRole('button', {name: 'Next month'}).boundingBox())!.x;
		const before = await width();
		await months(page).getByRole('button', {name: 'Next month'}).click();
		await expect(value).toHaveText('Mon Feb 01 2027');
		// The arrow stays under the mouse.
		expect(await width()).toBe(before);

		await months(page).getByRole('button', {name: 'Next month'}).click();
		await expect(months(page).getByRole('button', {name: 'Next month'})).toBeDisabled();
		await months(page).getByRole('button', {name: 'Previous month'}).click();
		await expect(value).toHaveText('Mon Feb 01 2027');
	});

	test('its calendar has twelve months, and the years behind the title', async ({page, open}) => {
		await open('/');
		await months(page).getByRole('button', {name: 'January 2027'}).click();
		const calendar = page.getByRole('dialog', {name: 'Choose a month'});
		await expect(calendar.getByRole('button', {name: 'January 2027'})).toBeFocused();
		await expect(calendar.getByRole('button', {name: 'April 2027'})).toBeDisabled();

		await calendar.getByRole('button', {name: '2027', exact: true}).click();
		await calendar.getByRole('button', {name: '2025', exact: true}).click();
		await expect(calendar.getByRole('button', {name: 'January 2025'})).toBeFocused();

		// Back from the years first, then out
		await calendar.getByRole('button', {name: '2025', exact: true}).click();
		await page.keyboard.press('Escape');
		await expect(calendar.getByRole('button', {name: 'January 2025'})).toBeVisible();

		await calendar.getByRole('button', {name: 'June 2025'}).click();
		await expect(calendar).toHaveCount(0);
		await expect(months(page).getByRole('status')).toHaveText('Sun Jun 01 2025');
		await expect(months(page).getByRole('button', {name: 'June 2025'})).toBeVisible();
	});
});
