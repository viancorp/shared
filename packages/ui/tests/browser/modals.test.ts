import type {Locator, Page} from '@playwright/test';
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

	/** Keeps a key pressed: the browser repeats it. */
	async function hold(page: Page, key: string) {
		for (let i = 0; i < 6; i++) {
			await page.keyboard.down(key);
			await page.waitForTimeout(40);
		}

		await page.keyboard.up(key);
	}

	for (const name of ['Pieces counted', 'Pieces guessed']) {
		test(`an Enter that is held answers a prompt once: ${name}`, async ({page}) => {
			const text = page.getByRole('button', {name});
			const field = page.getByRole('dialog', {name: 'New value'}).getByRole('textbox');

			// It opens the prompt, and does not answer it.
			await text.focus();
			await hold(page, 'Enter');
			await expect(field).toBeFocused();
			expect(await takeLog(page)).toEqual([]);

			await page.keyboard.type('5');
			await hold(page, 'Enter');
			await expect(page.getByRole('dialog')).toHaveCount(0);
			await expect(text).toBeFocused();
			expect(await takeLog(page)).toEqual([`${name === 'Pieces counted' ? 'counted' : 'guessed'} 5`]);

			// The next one is meant.
			await page.keyboard.press('Enter');
			await expect(field).toBeFocused();
		});

		test(`Enter three times in a row keeps the number: ${name}`, async ({page}) => {
			await page.getByRole('button', {name}).press('Enter');
			await page.keyboard.type('5');
			for (let i = 0; i < 3; i++) await page.keyboard.press('Enter');

			await expect(page.getByRole('dialog')).toHaveCount(0);
			expect(await takeLog(page)).toEqual([`${name === 'Pieces counted' ? 'counted' : 'guessed'} 5`]);
		});
	}

	test('a number that is deleted in its prompt is null', async ({page}) => {
		const text = page.getByRole('button', {name: 'Pieces counted'});
		const field = page.getByRole('dialog', {name: 'New value'}).getByRole('textbox');

		await text.press('Enter');
		await page.keyboard.type('5');
		await page.keyboard.press('Enter');
		await expect(page.getByRole('dialog')).toHaveCount(0);

		await text.press('Enter');
		await expect(field).toHaveValue('5');
		await page.keyboard.press('Delete');
		await page.keyboard.press('Enter');
		expect(await takeLog(page)).toEqual(['counted 5', 'counted null']);
	});

	test('an Enter that is held presses a button in a window once, and not the one that opened it', async ({page}) => {
		await page.getByRole('button', {name: 'Confirm', exact: true}).press('Enter');
		await page.keyboard.press('Shift+Tab');
		await hold(page, 'Enter');

		await expect(page.getByRole('dialog')).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['true']);
	});

	test('an Escape that is held closes one window', async ({page}) => {
		await page.getByRole('button', {name: 'Note', exact: true}).press('Enter');
		await page.getByRole('button', {name: 'On top'}).press('Enter');
		await expect(page.getByRole('dialog', {name: 'On top?'})).toBeFocused();

		await hold(page, 'Escape');
		await expect(page.getByRole('dialog', {name: 'On top?'})).toHaveCount(0);
		await expect(page.getByRole('dialog', {name: 'A window'})).toBeVisible();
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

test.describe('a window that has just opened', () => {
	test.beforeEach(({open}) => open('/behaviour'));

	/** With the keyboard, which leaves the mouse where it is. */
	async function openQuestion(page: Page) {
		await page.getByRole('button', {name: 'Confirm', exact: true}).press('Enter');
		await expect(page.getByRole('dialog', {name: 'Sure?'})).toBeFocused();
	}

	async function getMiddle(target: Locator): Promise<[x: number, y: number]> {
		const {x, y, width, height} = (await target.boundingBox())!;

		return [x + width / 2, y + height / 2];
	}

	test('takes no click yet, a moment later it does', async ({page}) => {
		await openQuestion(page);
		await page.waitForTimeout(500);
		const yes = await getMiddle(page.getByRole('button', {name: 'Yes'}));
		await page.keyboard.press('Escape');
		await expect(page.getByRole('dialog')).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['false']);

		await openQuestion(page);
		await page.mouse.click(...yes);
		await page.waitForTimeout(500);
		await expect(page.getByRole('dialog')).toHaveCount(1);
		expect(await takeLog(page)).toEqual([]);

		await page.mouse.click(...yes);
		await expect(page.getByRole('dialog')).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['true']);
	});

	test('does not close by the second click of a double click, and keeps the cursor', async ({page}) => {
		const note = page.getByRole('button', {name: 'Note', exact: true});
		await note.scrollIntoViewIfNeeded();
		await page.mouse.dblclick(...await getMiddle(note));
		await expect(page.getByLabel('Note', {exact: true})).toBeFocused();

		await page.waitForTimeout(500);
		await expect(page.getByLabel('Note', {exact: true})).toBeFocused();
		await expect(page.getByRole('dialog')).toHaveCount(1);
		expect(await takeLog(page)).toEqual([]);
	});

	test('the same for one over another', async ({page}) => {
		await page.getByRole('button', {name: 'Note', exact: true}).click();
		await page.getByRole('button', {name: 'On top'}).dblclick();
		await page.mouse.click(2, 300);

		await page.waitForTimeout(500);
		await expect(page.getByRole('dialog', {name: 'On top?'})).toBeVisible();
	});

	test('answers the keyboard at once', async ({page}) => {
		await openQuestion(page);
		await page.keyboard.press('Shift+Tab');
		await page.keyboard.press('Enter');

		await expect(page.getByRole('dialog')).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['true']);
	});
});

test.describe('a long window', () => {
	test.beforeEach(async ({page, open}) => {
		await open('/behaviour');
		await page.getByRole('button', {name: 'Full', exact: true}).click();
		await expect(page.getByLabel('Name')).toBeFocused();
	});

	const getTop = async (target: Locator) => (await target.boundingBox())!.y;
	const getBottom = async (target: Locator) => (await target.boundingBox())!.y + (await target.boundingBox())!.height;

	test('the cross and what is in a TopBar stay where they are, the titles of a table come below', async ({page}) => {
		await page.setViewportSize({width: 1000, height: 900});
		const cross = page.getByRole('button', {name: 'Close', exact: true});
		await expect.poll(() => getTop(cross)).toBe(10); // it opens a little smaller

		await page.getByLabel('Note 30').scrollIntoViewIfNeeded();
		expect(await getTop(cross)).toBe(10);
		await expect(page.getByLabel('Name')).toBeInViewport({ratio: 1});
		expect(await getTop(page.getByRole('columnheader', {name: 'Name'}))).toBeGreaterThanOrEqual(await getBottom(page.getByLabel('Name')));

		await cross.click();
		await expect(page.getByRole('dialog')).toHaveCount(0);
	});

	test('Shift and Tab bring each field out of the TopBar', async ({page}) => {
		await page.setViewportSize({width: 1000, height: 900});
		await page.getByLabel('Note 40').focus();

		for (let row = 39; row > 0; row--) {
			await page.keyboard.press('Shift+Tab');
			const field = page.getByLabel(`Note ${row}`, {exact: true});
			await expect(field).toBeFocused();
			expect(await getTop(field)).toBeGreaterThanOrEqual(await getBottom(page.getByLabel('Name')));
		}
	});

	test('on a short screen the TopBar scrolls away, the cross stays', async ({page}) => {
		await page.setViewportSize({width: 1000, height: 400});
		await expect.poll(() => getTop(page.getByRole('alert'))).toBe(8);
		await page.getByLabel('Note 30').scrollIntoViewIfNeeded();

		await expect(page.getByLabel('Name')).not.toBeInViewport();
		await expect(page.getByRole('button', {name: 'Close', exact: true})).toBeInViewport({ratio: 1});
		expect(await getTop(page.getByRole('columnheader', {name: 'Name'}))).toBe(0);
	});
});

test('a cross with a row of its own also stays above a TopBar when the window scrolls', async ({page, open}) => {
	await page.setViewportSize({width: 1000, height: 900});
	await open('/behaviour');
	await page.getByRole('button', {name: 'Full, cross above'}).click();
	await expect(page.getByLabel('Name')).toBeFocused();
	await page.getByLabel('Note 30').scrollIntoViewIfNeeded();

	const cross = (await page.getByRole('button', {name: 'Close', exact: true}).boundingBox())!;
	const top = (await page.getByRole('dialog').getByRole('alert').boundingBox())!;
	expect(top.y).toBeGreaterThanOrEqual(cross.y + cross.height);
	expect(top.y).toBeLessThan(100);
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
		await page.mouse.move(2, 5);
		await page.mouse.up();
		await expect(page.getByRole('dialog')).toHaveCount(1);

		await page.waitForTimeout(500);
		await page.mouse.click(2, 5);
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

	test('the cross has a row of its own if the window wants it, and lies over the contents if not', async ({page}) => {
		const window = page.getByRole('dialog');
		const cross = window.getByRole('button', {name: 'Close'});
		const isAbove = () => cross.evaluate(element => element.getBoundingClientRect().bottom <= element.parentElement!.nextElementSibling!.getBoundingClientRect().top);

		await page.getByRole('button', {name: 'open, cross above'}).click();
		await expect(window).toBeFocused();
		await page.waitForTimeout(200); // it opens a little smaller
		expect(await isAbove()).toBe(true);
		await cross.click();
		await expect(window).toHaveCount(0);

		await page.getByRole('button', {name: 'open', exact: true}).click();
		await expect(window.getByLabel('Name')).toBeVisible();
		await page.waitForTimeout(200);
		expect(await isAbove()).toBe(false);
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

	await expect(field).toHaveAttribute('inputmode', 'decimal');

	for (const [text, reason] of [['many', 'Not a valid value'], ['1,55', 'At most 1 decimal'], ['11', 'At most 10']]) {
		await field.fill(text);
		await expect(prompt.locator('.error')).toHaveCount(0);
		await field.press('Enter');
		await expect(prompt.locator('.error')).toHaveText(reason);
	}

	await field.fill('1,5');
	await field.press('Enter');
	await expect(prompt).toHaveCount(0);

	await page.getByRole('button', {name: 'Ask a number'}).click();
	await field.press('Enter');
	await expect(prompt).toHaveCount(0);
	expect(await takeLog(page)).toEqual(['1.5', 'null']);
});

test('a choice starts with the value it was given, also if that is 0', async ({page, open}, {project}) => {
	await open('/behaviour');
	await page.getByRole('button', {name: 'Ask a floor'}).click();

	const question = page.getByRole('dialog', {name: 'Floor'});
	if (project.name === 'phone') await expect(question.getByRole('radio', {checked: true})).toHaveText('0');
	else await expect(question.getByRole('combobox')).toHaveValue('0');

	await question.getByRole('button', {name: 'Confirm'}).click();
	await expect(question).toHaveCount(0);
	expect(await takeLog(page)).toEqual(['0']);
});

test('a window that code closes takes its own question with it', async ({page, open}) => {
	await open('/behaviour');
	await page.getByRole('button', {name: 'Close soon'}).click();
	await page.getByRole('dialog').getByLabel('Name').fill('Ada');
	await page.keyboard.press('Escape');
	await expect(page.getByRole('dialog', {name: 'Leave without saving?'})).toBeVisible();

	await expect(page.getByRole('dialog')).toHaveCount(0, {timeout: 4000});
	expect(await takeLog(page)).toEqual(['full saved']);
});

test('a question goes away with its signal, that is a no', async ({page, open}) => {
	await open('/behaviour');
	await page.getByRole('button', {name: 'Question that goes'}).click();
	await expect(page.getByRole('dialog', {name: 'Still there?'})).toBeVisible();
	await expect(page.getByRole('dialog')).toHaveCount(0);

	expect(await takeLog(page)).toEqual(['false']);
});

test('the second click of a double click that closes a window does nothing below it', async ({page, open}) => {
	await open('/behaviour');

	// A button on the page, just where the cross will be
	await page.evaluate(() => {
		const button = Object.assign(document.createElement('button'), {textContent: 'below 0', onclick: () => button.textContent = `below ${parseInt(button.textContent.slice(6)) + 1}`});
		button.style.cssText = 'position: fixed; top: 0; right: 0; width: 200px; height: 80px';
		document.body.append(button);
	});

	const below = page.getByRole('button', {name: /^below/});
	const cross = {x: page.viewportSize()!.width - 26, y: 26};

	const openWindow = async () => {
		await page.getByRole('button', {name: 'Full', exact: true}).evaluate((button: HTMLElement) => button.click());
		await page.waitForTimeout(500);
	};

	await openWindow();
	await page.mouse.dblclick(cross.x, cross.y);
	await expect(page.getByRole('dialog')).toHaveCount(0);
	await expect(below).toHaveText('below 0');

	// Somewhere else, or later, it is meant.
	await openWindow();
	await page.mouse.click(cross.x, cross.y);
	await page.mouse.click(cross.x - 100, cross.y);
	await expect(below).toHaveText('below 1');

	await openWindow();
	await page.mouse.click(cross.x, cross.y);
	await page.waitForTimeout(500);
	await page.mouse.click(cross.x, cross.y);
	await expect(below).toHaveText('below 2');
});

test('the second tap of a double tap that closes a window does nothing below it, also where touchstart counts', async ({page, open, hasTouch}) => {
	test.skip(!hasTouch, 'needs a touchscreen');
	await open('/behaviour');

	await page.getByRole('button', {name: 'Confirm', exact: true}).tap();
	await page.waitForTimeout(600); // until it takes a tap
	const {x, y, width, height} = (await page.getByRole('dialog').getByRole('button', {name: 'Yes'}).boundingBox())!;
	const yes = [x + width / 2, y + height / 2] as const;

	// All of the page below the window
	await page.evaluate(() => {
		const below = Object.assign(document.createElement('output'), {ariaLabel: 'Touched', textContent: '0'});
		below.style.cssText = 'position: fixed; z-index: 1; top: 0; right: 0; bottom: 0; left: 0';
		below.addEventListener('touchstart', () => below.textContent = `${Number(below.textContent) + 1}`);
		document.body.append(below);
	});
	const below = page.getByLabel('Touched');

	await page.touchscreen.tap(...yes);
	await page.touchscreen.tap(...yes);
	await expect(page.getByRole('dialog')).toHaveCount(0);
	await expect(below).toHaveText('0');

	// Later, in quick succession, no window was closed by them.
	await page.waitForTimeout(500);
	await page.touchscreen.tap(...yes);
	await page.touchscreen.tap(...yes);
	await expect(below).toHaveText('2');

	// At another place it is meant.
	await page.getByRole('button', {name: 'Confirm', exact: true}).evaluate((button: HTMLElement) => button.click());
	await page.waitForTimeout(600);
	await page.touchscreen.tap(...yes);
	await page.touchscreen.tap(yes[0], yes[1] - 200);
	await expect(page.getByRole('dialog')).toHaveCount(0);
	await expect(below).toHaveText('3');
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

const ways: Record<string, (page: Page) => Promise<unknown>> = {
	'the cross': page => page.getByRole('dialog').last().getByRole('button', {name: 'Close'}).click(),
	'Escape': page => page.keyboard.press('Escape'),
	'Back': page => page.evaluate(() => history.back()),
};

test.describe('asking before closing', () => {
	test.beforeEach(async ({page, open}) => {
		await open('/other');
		await open('/behaviour');
		await page.getByRole('button', {name: 'Full', exact: true}).click();
		await expect(page.getByRole('dialog').getByLabel('Name')).toBeFocused();
	});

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

test.describe('a window that throws an error', () => {
	test.beforeEach(({open}) => open('/behaviour'));

	const takeErrors = (errors: string[]) => expect(errors.splice(0)).toEqual([expect.stringContaining('Cannot read properties of null')]);

	for (const [name, leave] of Object.entries(ways)) {
		test(`says so, and ${name} closes it without a question`, async ({page, errors}) => {
			await page.getByRole('button', {name: 'Fragile'}).click();
			const fragile = page.getByRole('dialog', {name: 'Fragile'});
			await page.waitForTimeout(500);
			await fragile.getByRole('button', {name: 'Break'}).click();
			await expect(fragile.getByRole('alert')).toHaveText('This window stopped working');
			await expect(fragile.getByLabel('Order')).toHaveCount(0);
			takeErrors(errors);

			await leave(page);
			await expect(fragile).toHaveCount(0);
			expect(await takeLog(page)).toEqual(['fragile undefined']);

			// The window below and the page work as before.
			await page.getByRole('dialog', {name: 'First'}).getByLabel('Pieces').fill('7');
			await page.keyboard.press('Escape');
			await expect(page.getByRole('dialog')).toHaveCount(0);
			expect(await takeLog(page)).toEqual(['pieces 7', 'asked', 'first closed']);
		});
	}

	test('has a cross then, also if it had none', async ({page, errors}) => {
		await page.getByRole('button', {name: 'Broken'}).click();
		await expect(page.getByRole('dialog').getByRole('alert')).toBeVisible();
		takeErrors(errors);

		await page.getByRole('dialog').getByRole('button', {name: 'Close'}).click();
		await expect(page.getByRole('dialog')).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['fragile undefined']);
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
