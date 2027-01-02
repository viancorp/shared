import {expect, takeLog, test} from './page.js';

test.beforeEach(({open}) => open('/behaviour'));

test.describe('NumberInput', () => {
	test('says a typed number once, when the user has finished', async ({page}) => {
		const discount = page.getByLabel('Discount');

		await discount.fill('');
		await discount.pressSequentially('35');
		await expect(discount).toBeFocused();
		await expect(discount).toHaveValue('35');
		expect(await takeLog(page)).toEqual([]);

		await discount.press('Tab');
		expect(await takeLog(page)).toEqual(['discount 35']);
	});

	test('takes Enter, and says nothing again on leaving', async ({page}) => {
		const discount = page.getByLabel('Discount');

		await discount.fill('20');
		await discount.press('Enter');
		await discount.blur();

		expect(await takeLog(page)).toEqual(['discount 20']);
	});

	test('keeps what it refused when something else changes', async ({page}) => {
		const field = page.getByLabel('Of a store');

		await field.fill('a lot');
		await field.blur();
		await page.getByRole('button', {name: 'Discount 50'}).click();
		await expect(page.getByLabel('Discount', {exact: true})).toHaveValue('50');

		await expect(field).toHaveValue('a lot');
		await expect(field).toHaveAttribute('aria-invalid', 'true');
	});

	test('says nothing if the number is as before', async ({page}) => {
		const discount = page.getByLabel('Discount');

		await discount.focus();
		await discount.blur();
		await discount.fill('10');
		await discount.blur();

		expect(await takeLog(page)).toEqual([]);
	});

	test('does not take what is not allowed, says why, and keeps it to be corrected', async ({page}) => {
		const discount = page.getByLabel('Discount');
		const refused = page.locator('.error');

		for (const [text, reason] of [['12,5', 'Whole numbers only'], ['150', 'At most 100'], ['-5', 'At least 0'], ['abc', 'Not a valid value']]) {
			await discount.fill(text);
			await expect(refused).toHaveCount(0);
			await discount.blur();
			await expect(refused).toHaveText(reason);
			await expect(discount).toHaveValue(text);
			await expect(discount).toHaveAccessibleDescription(reason);
		}

		expect(await takeLog(page)).toEqual([]);

		await discount.fill('12');
		await discount.press('Enter');
		await expect(refused).toHaveCount(0);
		expect(await takeLog(page)).toEqual(['discount 12']);
	});

	test('forgets a refused entry when it steps and when the app has another number', async ({page}) => {
		const discount = page.getByLabel('Discount');
		const refused = page.locator('.error');

		const refuse = async () => {
			await discount.fill('12,5');
			await discount.blur();
			await expect(refused).toHaveCount(1);
		};

		await refuse();
		await discount.press('ArrowUp');
		await expect(discount).toHaveValue('15');
		await expect(refused).toHaveCount(0);

		await refuse();
		await page.getByRole('button', {name: 'Discount 50'}).click();
		await expect(discount).toHaveValue('50');
		await expect(refused).toHaveCount(0);
	});

	test('refuses to be emptied, unless it had no number', async ({page}) => {
		const discount = page.getByLabel('Discount', {exact: true});
		const seats = page.getByLabel('Seats');
		const refused = page.locator('.error');
		const check = page.getByRole('button', {name: 'Check'});

		await seats.focus();
		await seats.blur();
		await seats.fill('4');
		await seats.fill('');
		await seats.blur();
		await expect(refused).toHaveCount(0);

		for (const empty of ['', ' ']) {
			await discount.fill(empty);
			await discount.blur();
			await expect(discount).toHaveValue(empty);
			await expect(refused).toHaveText('Not a valid value');
		}

		await check.click();
		await expect(discount).toBeFocused();
		expect(await takeLog(page)).toEqual(['valid false']);

		await discount.fill('10');
		await discount.blur();
		await expect(refused).toHaveCount(0);
		await check.click();
		expect(await takeLog(page)).toEqual(['valid true']);

		await seats.fill('4');
		await seats.blur();
		await seats.fill('');
		await seats.blur();
		await expect(refused).toHaveText('Not a valid value');
	});

	test('fieldsAreValid finds a refused entry and puts the cursor there', async ({page}) => {
		const discount = page.getByLabel('Discount');

		await page.getByRole('button', {name: 'Check'}).click();
		await discount.fill('12,5');
		await page.getByRole('button', {name: 'Check'}).click();

		await expect(discount).toBeFocused();
		expect(await takeLog(page)).toEqual(['valid true', 'valid false']);
	});

	test('fieldsAreValid lets the browser say what is wrong, where the field does not', async ({page}) => {
		const check = page.getByRole('button', {name: 'Check'});
		const discount = page.getByLabel('Discount', {exact: true});
		const bare = page.getByLabel('Bare');

		// The browser's message is not in the page. It asks for this event first.
		await page.evaluate(() => document.addEventListener('invalid', ({target}) => {
			document.documentElement.dataset.told = (target as HTMLElement).ariaLabel ?? 'another';
		}, true));
		const told = () => page.evaluate(() => document.documentElement.dataset.told);

		await discount.fill('12,5');
		await check.click();
		await expect(discount).toBeFocused();
		expect(await told()).toBeUndefined();

		await discount.fill('10');
		await bare.pressSequentially('-');
		await check.click();
		await expect(bare).toBeFocused();
		expect(await told()).toBe('Bare');
	});

	test('steps with the arrows and the keys, once per press however long', async ({page}) => {
		const discount = page.getByLabel('Discount');
		const field = discount.locator('..');

		await field.locator('button').first().click({delay: 800});
		expect(await takeLog(page)).toEqual(['discount 15']);

		await field.locator('button').last().click();
		await discount.focus();
		await page.keyboard.down('ArrowDown');
		await page.keyboard.down('ArrowDown');
		await page.keyboard.up('ArrowDown');
		expect(await takeLog(page)).toEqual(['discount 10', 'discount 5']);

		await page.getByLabel('Rate').press('ArrowUp');
		expect(await takeLog(page)).toEqual(['rate 0.3']);
	});

	test('steps from what is typed', async ({page}) => {
		const discount = page.getByLabel('Discount');

		await discount.fill('40');
		await discount.press('ArrowUp');
		await expect(discount).toHaveValue('45');
		expect(await takeLog(page)).toEqual(['discount 45']);
	});

	test('works with bind:value', async ({page}) => {
		await page.getByLabel('Year', {exact: true}).fill('2027');
		await expect(page.getByLabel('Year is')).toHaveText('2026');

		await page.getByLabel('Year', {exact: true}).blur();
		await expect(page.getByLabel('Year is')).toHaveText('2027');
	});

	test('writes decimals as the language does, all of them, and may be empty', async ({page}) => {
		const deposit = page.getByLabel('Deposit');
		await expect(deposit).toHaveValue('12,50');

		await deposit.focus();
		await deposit.blur();
		expect(await takeLog(page)).toEqual([]);

		await deposit.fill('1234,5');
		await deposit.blur();
		await expect(deposit).toHaveValue('1234,50');

		await deposit.fill('');
		await deposit.blur();
		await expect(deposit).toHaveValue('');
		expect(await takeLog(page)).toEqual(['deposit 1234.5', 'deposit null']);
	});

	test('brings up a keyboard with numbers, and one with a minus only where it is needed', async ({page}) => {
		await expect(page.getByLabel('Discount')).toHaveAttribute('inputmode', 'numeric');
		await expect(page.getByLabel('Year', {exact: true})).toHaveAttribute('inputmode', 'numeric');
		await expect(page.getByLabel('Rate')).toHaveAttribute('inputmode', 'decimal');
		await expect(page.getByLabel('Offset')).toHaveAttribute('inputmode', 'text');
	});

	test('does not change when it is read only', async ({page}) => {
		await page.getByLabel('Read only').press('ArrowUp');
		await expect(page.getByLabel('Read only')).toHaveValue('5');
		await expect(page.getByLabel('Read only').locator('..').locator('button')).toHaveCount(0);
	});

	test('large: a number on the page between two wide buttons, which can also be typed', async ({page, open}) => {
		await open('/');
		const hours = page.getByRole('spinbutton', {name: 'Hours'});
		const field = page.locator('.large').filter({has: hours});

		await expect(hours).toHaveValue('1.5');
		await expect(hours).toHaveCSS('font-size', '38px');
		await field.getByRole('button', {name: 'More'}).click();
		await expect(hours).toHaveValue('2.0');

		// A click takes all of it.
		const type = async (text: string) => {
			await hours.click();
			await page.waitForTimeout(50);
			await page.keyboard.type(text);
			await page.keyboard.press('Enter');
		};
		await type('7.75');
		await field.getByRole('button', {name: 'More'}).click();
		await expect(hours).toHaveValue('8.0');
		await expect(field.getByRole('button', {name: 'More'})).toBeDisabled();

		await type('9');
		await expect(page.getByText('At most 8')).toBeVisible();

		// The buttons reach the ends of the field.
		const [all, less, more] = await Promise.all([field, field.getByRole('button', {name: 'Less'}), field.getByRole('button', {name: 'More'})].map(part => part.boundingBox()));
		expect(less!.x).toBe(all!.x);
		expect(more!.x + more!.width).toBeCloseTo(all!.x + all!.width, 0);
		expect([less!.width, less!.height]).toEqual([64, 60]);
	});

	test('with buttons on the sides stops at the limits', async ({page, open}) => {
		await open('/');

		const field = page.getByRole('group', {name: 'NumberInput'}).getByRole('spinbutton').nth(6);
		const more = page.getByRole('group', {name: 'NumberInput'}).getByRole('button', {name: 'More'}).first();

		for (let i = 0; i < 6; i++) await more.click();
		await expect(field).toHaveValue('4');
	});

	test('without buttons the arrow keys do not step', async ({page, open}) => {
		await open('/');

		const field = page.getByLabel('Without buttons', {exact: true});
		await expect(page.locator('.frame', {has: field}).locator('button')).toHaveCount(0);
		await field.press('ArrowUp');
		await expect(field).toHaveValue('5');
	});
});

test.describe('NativeSelect', () => {
	test('goes back to its value if the choice is refused', async ({page}) => {
		const status = page.getByLabel('Status');

		await status.selectOption('busy');
		await expect(status).toHaveValue('free');
		await page.getByRole('dialog').getByRole('button', {name: 'No'}).click();
		await expect(page.getByRole('dialog')).toHaveCount(0);
		await expect(status).toHaveValue('free');

		await status.selectOption('busy');
		await page.getByRole('dialog').getByRole('button', {name: 'Yes'}).click();
		await expect(status).toHaveValue('busy');
	});

	test('shows its value before and after the options have it', async ({page}) => {
		const status = page.getByLabel('Status');
		const shown = () => status.evaluate((select: HTMLSelectElement) => select.selectedOptions[0].textContent);

		await page.getByRole('button', {name: 'Away'}).click();
		await expect.poll(shown).toBe('away');

		await page.getByRole('button', {name: 'More options'}).click();
		await expect.poll(shown).toBe('away');
		await expect(status.locator('option')).toHaveCount(3);
	});

	test('has room for something in place of its arrows', async ({page}) => {
		await page.goto('/');

		const frame = page.locator('.frame', {has: page.getByLabel('With something in place of the arrows')});
		await expect(frame.locator('.end')).toHaveText('12');
		await expect(frame.locator('svg')).toHaveCount(0);
	});
});

test('values may be numbers, and the same one twice', async ({page}) => {
	const floor = page.getByLabel('Floor');
	await floor.selectOption({index: 3});
	expect(await takeLog(page)).toEqual(['floor number 3']);

	await page.getByLabel('Chip 1').check();
	await page.getByLabel('Chip 2', {exact: true}).check();
	await expect(page.getByLabel('Chip 2 again')).toBeChecked();
	await page.getByLabel('Chip 2 again').uncheck();
	expect(await takeLog(page)).toEqual(['chips [1]', 'chips [1,2]', 'chips [1]']);
});

test('a field is as wide as it is told, and a day not as wide as it is written', async ({page, open}) => {
	await open('/');
	const widthOf = async (label: string) => (await page.getByLabel(label).locator('..').boundingBox())!.width;

	expect(await widthOf('Empty, 160 wide')).toBe(160);
	expect(await widthOf('May be empty')).toBe(128);
});

test('a narrow field gives its padding to the text, and a number has no arrows of the browser', async ({page, open}) => {
	await open('/');

	const paddingOf = (width: string) => page.getByLabel(width, {exact: true}).evaluate(input => {
		const {paddingLeft, paddingRight} = getComputedStyle(input);

		return [parseFloat(paddingLeft), parseFloat(paddingRight)];
	});

	expect(await paddingOf('19.5')).toEqual([0, 0]);
	expect(await paddingOf('22')).toEqual([1, 1]);
	expect(await paddingOf('24')).toEqual([2, 2]);
	expect(await paddingOf('29.5')).toEqual([4.75, 2]);
	expect(await paddingOf('44')).toEqual([12, 2]);
	expect(await paddingOf('80')).toEqual([12, 2]);

	// One digit, which fits in any font as long as nothing stands beside it
	const narrow = page.getByLabel('24', {exact: true});
	await narrow.fill('1');
	expect(await narrow.evaluate(input => input.scrollWidth - input.clientWidth)).toBe(0);

	await narrow.press('ArrowUp');
	await expect(narrow).toHaveValue('2');
});

test('a field without a width keeps its padding in the width it asks for', async ({page, open}) => {
	await open('/');

	const [width, text] = await page.getByLabel('Name', {exact: true}).evaluate(input => {
		const frame = input.parentElement!;
		frame.style.width = 'max-content';
		const width = frame.getBoundingClientRect().width;
		input.style.padding = '0';

		return [width, frame.getBoundingClientRect().width];
	});

	expect(width - text).toBe(14);
});

test('RadioGroup goes back to its value if the choice is refused', async ({page}) => {
	const group = page.getByRole('radiogroup', {name: 'Fixed'});
	await expect(group).toHaveAttribute('id', 'fixed');

	await group.getByText('Radio B').click();
	await expect(group.getByLabel('Radio A')).toBeChecked();
	expect(await takeLog(page)).toEqual(['radio b']);
});

test('text fields tell the text once, when the user has finished', async ({page}) => {
	await page.getByRole('button', {name: 'Note', exact: true}).click();

	const window = page.getByRole('dialog', {name: 'A window'});

	await window.getByLabel('Note').fill('new');
	await window.getByLabel('Note').press('Enter');
	await window.getByLabel('Remarks').fill('one line');
	await window.getByLabel('Note').focus();

	expect(await takeLog(page)).toEqual(['note new', 'remarks one line']);
});

test.describe('Checkbox and Switch', () => {
	test('write only when they are clicked, and once', async ({page}) => {
		expect(await takeLog(page)).toEqual([]);

		await page.getByLabel('Insured', {exact: true}).check();
		await expect(page.getByLabel('Insured too')).toBeChecked();
		expect(await takeLog(page)).toEqual(['write 1: true']);

		await page.getByLabel('Insured too').press('Space');
		await expect(page.getByLabel('Insured', {exact: true})).not.toBeChecked();
		expect(await takeLog(page)).toEqual(['write 2: false']);
	});

	test('stay as they are if the click is refused', async ({page}) => {
		await page.getByText('Never', {exact: true}).click();

		await expect(page.getByLabel('Never')).not.toBeChecked();
		expect(await takeLog(page)).toEqual(['refused']);
	});
});

test('RadioGroup, SegmentedControl and ChipGroup follow the keyboard and each other', async ({page, open}) => {
	await open('/');

	const choices = page.getByRole('group', {name: 'RadioGroup and ChipGroup'});
	const radios = choices.getByRole('radiogroup', {name: 'One of these'});

	await radios.getByLabel('Today').focus();
	await page.keyboard.press('ArrowRight');
	await expect(radios.getByLabel('Tomorrow')).toBeChecked();
	await expect(page.getByRole('group', {name: 'SegmentedControl'}).getByRole('button', {name: 'Tomorrow'}).first()).toHaveAttribute('aria-pressed', 'true');

	const chips = choices.getByRole('group', {name: 'Any of these'});
	await chips.getByLabel('Code 39').press('Space');
	await expect(chips.getByLabel('Code 39')).toBeChecked();
	await expect(chips.getByLabel('QR code')).toBeChecked();
});

test('PasswordInput shows and hides what is typed', async ({page, open}) => {
	await open('/');

	const password = page.getByLabel('PasswordInput');
	await expect(password).toHaveAttribute('type', 'password');

	await page.getByRole('button', {name: 'Show password'}).click();
	await expect(password).toHaveAttribute('type', 'text');
	await expect(password).toHaveValue('secret');
});
