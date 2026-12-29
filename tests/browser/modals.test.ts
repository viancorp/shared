import {expect, takeLog, test} from './page.js';


test.describe('focus', () => {
	test.beforeEach(({open}) => open('/behaviour'));

	test('a question takes the focus itself, so an Enter does not answer it', async ({page}) => {
		await page.getByRole('button', {name: 'Confirm', exact: true}).click();

		const question = page.getByRole('dialog', {name: 'Sure?'});
		await expect(question).toBeFocused();

		await page.keyboard.press('Enter');
		await expect(question).toBeVisible();
		expect(await takeLog(page)).toEqual([]);

		await page.keyboard.press('Tab');
		await expect(question.getByRole('button', {name: 'No'})).toBeFocused();
	});

	test('a prompt has the cursor in its field with the text selected', async ({page, open}) => {
		await open('/');
		await page.getByRole('button', {name: 'prompt', exact: true}).click();

		const code = page.getByRole('dialog', {name: 'New code'}).getByLabel('Code');
		await expect(code).toBeFocused();

		await page.keyboard.type('B7');
		await expect(code).toHaveValue('B7');

		await page.keyboard.press('Enter');
		await expect(page.getByText('B7', {exact: true})).toBeVisible();
	});

	test('the Enter that answers a prompt does not press the button that opened it', async ({page}) => {
		await page.getByRole('button', {name: 'Ask', exact: true}).click();
		await page.keyboard.type('A12');
		await page.keyboard.press('Enter');

		await expect(page.getByRole('dialog')).toHaveCount(0);
		await expect(page.getByRole('button', {name: 'Ask', exact: true})).toBeFocused();
		expect(await takeLog(page)).toEqual(['opened', 'A12']);
	});

	test('a scanner does not open an alert again, nor type behind it', async ({page}) => {
		await page.getByLabel('Scan').focus();
		await page.keyboard.type('111');
		await page.keyboard.press('Enter');
		await expect(page.getByRole('dialog', {name: 'Not found'})).toBeFocused();

		await page.keyboard.type('222');
		await page.keyboard.press('Enter');
		await expect(page.getByRole('dialog')).toHaveCount(1);
		expect(await takeLog(page)).toEqual(['scan 111']);

		await page.keyboard.press('Escape');
		await expect(page.getByLabel('Scan')).toBeFocused();
		await expect(page.getByLabel('Scan')).toHaveValue('');
	});

	test('a barcode read by the camera answers the prompt', async ({page}) => {
		await page.getByRole('button', {name: 'Ask the camera'}).click();

		await expect(page.getByRole('listitem').filter({hasText: 'C3'})).toBeVisible();
		await expect(page.getByRole('dialog')).toHaveCount(0);
	});

	test('nothing behind a window takes the focus', async ({page}) => {
		await page.getByLabel('Greedy').focus();
		await page.getByRole('button', {name: 'Ask', exact: true}).evaluate((element: HTMLElement) => element.click());

		const code = page.getByRole('dialog').getByRole('textbox');
		await expect(code).toBeFocused();
		await page.waitForTimeout(200);
		await expect(code).toBeFocused();
	});

	test('Tab stays inside', async ({page}) => {
		await page.getByRole('button', {name: 'Confirm', exact: true}).click();
		const question = page.getByRole('dialog');
		await expect(question).toBeFocused();

		for (const name of ['No', 'Yes', 'No']) {
			await page.keyboard.press('Tab');
			await expect(question.getByRole('button', {name})).toBeFocused();
		}

		for (const name of ['Yes', 'No']) {
			await page.keyboard.press('Shift+Tab');
			await expect(question.getByRole('button', {name})).toBeFocused();
		}
	});
});

test.describe('stacking', () => {
	test.beforeEach(({open}) => open('/'));

	test('Escape closes the one on top, and the focus goes back step by step', async ({page}) => {
		await page.getByRole('button', {name: 'open', exact: true}).click();
		await page.getByRole('button', {name: 'Another one'}).click();
		await expect(page.getByRole('heading', {name: 'Window 2'})).toBeVisible();

		await page.keyboard.press('Escape');
		await expect(page.getByRole('heading', {name: 'Window 2'})).toHaveCount(0);
		await expect(page.getByRole('button', {name: 'Another one'})).toBeFocused();

		await page.keyboard.press('Escape');
		await expect(page.getByRole('dialog')).toHaveCount(0);
		await expect(page.getByRole('button', {name: 'open', exact: true})).toBeFocused();
	});

	test('a click beside closes, a drag that ends beside does not', async ({page}) => {
		await page.getByRole('button', {name: 'open', exact: true}).click();
		const field = page.getByRole('dialog').getByLabel('Name');
		await field.fill('some text');

		const box = (await field.boundingBox())!;
		await page.mouse.move(box.x + 60, box.y + 10);
		await page.mouse.down();
		await page.mouse.move(2, 600);
		await page.mouse.up();
		await expect(page.getByRole('dialog')).toHaveCount(1);

		await page.mouse.click(2, 600);
		await expect(page.getByRole('dialog')).toHaveCount(0);
	});

	test('the cross lies above what the content puts there', async ({page}) => {
		await page.getByRole('button', {name: 'full', exact: true}).click();

		const cross = page.getByRole('dialog').getByRole('button', {name: 'Close'});
		await expect.poll(() => cross.evaluate(element => {
			const {x, y, width, height} = element.getBoundingClientRect();
			return element.contains(document.elementFromPoint(x + width / 2, y + height / 2));
		})).toBe(true);

		await cross.click();
		await expect(page.getByRole('dialog')).toHaveCount(0);
	});

	test('closing without an answer is a no, or undefined where anything can be the answer', async ({page}) => {
		for (const name of ['confirm', 'prompt', 'select']) {
			await page.getByRole('button', {name, exact: true}).click();
			await expect(page.getByRole('dialog')).toHaveCount(1);
			await page.keyboard.press('Escape');
			await expect(page.getByRole('dialog')).toHaveCount(0);
			await expect(page.getByRole('group', {name: 'modals'}).getByText(name === 'confirm' ? 'false' : 'undefined', {exact: true})).toBeVisible();
		}
	});
});

test('a prompt for a number does not close with anything else', async ({page, open}) => {
	await open('/behaviour');
	await page.getByRole('button', {name: 'Ask a number'}).click();

	const prompt = page.getByRole('dialog', {name: 'Number'});
	const field = prompt.getByRole('textbox');

	for (const text of ['', 'many']) {
		await field.fill(text);
		await field.press('Enter');
		await expect(prompt.getByText('Not a valid value')).toBeVisible();
	}

	await field.fill('1,5');
	await expect(prompt.getByText('Not a valid value')).toHaveCount(0);
	await field.press('Enter');
	await expect(prompt).toHaveCount(0);
	expect(await takeLog(page)).toEqual(['1.5']);
});

test('closeAll closes them from the top, without asking', async ({page, open}) => {
	await open('/behaviour');
	await page.getByRole('button', {name: 'Close all'}).click();
	await expect(page.getByRole('dialog', {name: 'Second'})).toBeVisible();

	await expect(page.getByRole('dialog')).toHaveCount(0);
	expect(await takeLog(page)).toEqual(['second closed', 'first closed']);
});

test.describe('Back', () => {
	test('closes one window at a time, then goes back a page', async ({page, open}) => {
		await open('/other');
		await open('/');
		await page.getByRole('button', {name: 'open', exact: true}).click();
		await page.getByRole('button', {name: 'Another one'}).click();
		await expect(page.getByRole('heading', {name: 'Window 2'})).toBeVisible();

		await page.goBack();
		await expect(page.getByRole('heading', {name: 'Window 2'})).toHaveCount(0);
		await expect(page.getByRole('heading', {name: 'Window 1'})).toBeVisible();

		await page.goBack();
		await expect(page.getByRole('dialog')).toHaveCount(0);
		await expect(page).toHaveURL('/');

		await page.goBack();
		await expect(page).toHaveURL('/other');
	});

	test('closes only the calendar, not the window below', async ({page, open}) => {
		await open('/behaviour');
		await page.getByRole('button', {name: 'Note', exact: true}).click();
		await page.getByLabel('Note').fill('typed');
		await page.getByRole('dialog').getByLabel('Day').click();
		await expect(page.locator('table')).toBeVisible();

		await page.goBack();
		await expect(page.locator('table')).toHaveCount(0);
		await expect(page.getByLabel('Note')).toHaveValue('typed');
	});

	test('passes over windows that were closed in another way', async ({page, open}) => {
		await open('/other');
		await open('/');

		for (let i = 0; i < 3; i++) {
			await page.getByRole('button', {name: 'confirm', exact: true}).click();
			await page.getByRole('dialog').getByRole('button', {name: 'Leave'}).click();
			await expect(page.getByRole('dialog')).toHaveCount(0);
		}

		await page.evaluate(() => history.back());
		await expect(page).toHaveURL('/other');
	});

	test('does not get in the way of a navigation that starts while a window closes', async ({page, open}) => {
		await open('/behaviour');
		await page.getByRole('button', {name: 'Close and go'}).click();

		await expect(page).toHaveURL('/other');
		await expect(page.getByRole('dialog')).toHaveCount(0);

		await page.goBack();
		await expect(page).toHaveURL('/behaviour');
	});
});

test('windows stay open when the page changes, and Back goes back a page first', async ({page, open}) => {
	await open('/behaviour');
	await page.getByRole('button', {name: 'Open and go'}).click();
	await expect(page).toHaveURL('/other');
	await expect(page.getByRole('dialog', {name: 'Second'})).toBeVisible();

	await page.goBack();
	await expect(page).toHaveURL('/behaviour');
	await expect(page.getByRole('dialog', {name: 'Second'})).toBeVisible();

	await page.goBack();
	await expect(page.getByRole('dialog', {name: 'Second'})).toHaveCount(0);
	await expect(page.getByRole('dialog', {name: 'First'})).toBeVisible();
	await expect(page).toHaveURL('/behaviour');
});

test.describe('asking before closing', () => {
	test.beforeEach(async ({page, open}) => {
		await open('/other');
		await open('/behaviour');
		await page.getByRole('button', {name: 'Full', exact: true}).click();
		await expect(page.getByRole('dialog').getByLabel('Name')).toBeFocused();
	});

	const ways: Record<string, (page: import('@playwright/test').Page) => Promise<unknown>> = {
		'the cross': page => page.getByRole('dialog').getByRole('button', {name: 'Close'}).click(),
		'Escape': page => page.keyboard.press('Escape'),
		'Back': page => page.evaluate(() => history.back()),
	};

	for (const [name, leave] of Object.entries(ways)) {
		test(`${name} asks, and only if something was typed`, async ({page}) => {
			await page.keyboard.type('Ada');

			await leave(page);
			const question = page.getByRole('dialog', {name: 'Leave without saving?'});
			await question.getByRole('button', {name: 'No'}).click();
			await expect(question).toHaveCount(0);
			await expect(page.getByLabel('Name')).toHaveValue('Ada');

			await leave(page);
			await question.getByRole('button', {name: 'Yes'}).click();
			await expect(page.getByRole('dialog')).toHaveCount(0);
			await expect(page).toHaveURL('/behaviour');
			expect(await takeLog(page)).toEqual(['full undefined']);

			await page.getByRole('button', {name: 'Full', exact: true}).click();
			await expect(page.getByRole('dialog').getByLabel('Name')).toBeFocused();
			await leave(page);
			await expect(page.getByRole('dialog')).toHaveCount(0);
		});
	}

	test('saving does not ask', async ({page}) => {
		await page.keyboard.type('Ada');
		await page.getByRole('button', {name: 'Save'}).click();

		await expect(page.getByRole('dialog')).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['full Ada']);
	});
});

test.describe('fields in a window that closes', () => {
	test.beforeEach(async ({page, open}) => {
		await open('/behaviour');
		await page.getByRole('button', {name: 'Note', exact: true}).click();
		await expect(page.getByLabel('Note')).toBeFocused();
	});

	test('tell what was typed, on Back', async ({page}) => {
		await page.keyboard.type('new');
		await page.goBack();

		await expect(page.getByRole('dialog')).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['note new', 'asked', 'closed']);
	});

	test('tell what was typed, on Escape', async ({page}) => {
		await page.getByLabel('Pieces').fill('7');
		await page.keyboard.press('Escape');

		await expect(page.getByRole('dialog')).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['pieces 7', 'asked', 'closed']);
	});

	test('say nothing if nothing was typed', async ({page}) => {
		await page.keyboard.press('Escape');

		await expect(page.getByRole('dialog')).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['asked', 'closed']);
	});
});

test('hotkeys belong to the window on top, and may work in a field', async ({page, open}) => {
	await open('/behaviour');

	await page.getByLabel('Scan').focus();
	await page.keyboard.press('F2');
	await page.keyboard.press('F4');
	expect(await takeLog(page)).toEqual(['F2 on the page']);

	await page.getByRole('button', {name: 'Confirm', exact: true}).focus();
	await page.keyboard.press('F4');
	await page.keyboard.press('Control+k');
	expect(await takeLog(page)).toEqual(['F4 on the page', 'ctrl+k']);

	await page.getByRole('button', {name: 'Note', exact: true}).click();
	await expect(page.getByLabel('Note')).toBeFocused();
	await page.keyboard.press('F2');
	expect(await takeLog(page)).toEqual(['F2 in the window']);

	// What is typed counts before the key does.
	await page.keyboard.type('new');
	await page.keyboard.press('F2');
	expect(await takeLog(page)).toEqual(['note new', 'F2 in the window']);
	await expect(page.getByLabel('Note')).toBeFocused();

	await page.getByRole('button', {name: 'On top'}).click();
	await page.keyboard.press('F2');
	expect(await takeLog(page)).toEqual([]);
});
