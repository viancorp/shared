import type {Locator, Page} from '@playwright/test';
import {expect, test} from './page.js';

const box = async (target: Locator) => (await target.boundingBox())!;
const bottom = async (target: Locator) => { const {y, height} = await box(target); return y + height; };
const list = (page: Page, name = 'List') => page.getByRole('region', {name});
const scroll = (target: Locator, to: number) => target.evaluate((element, to) => element.scrollTop = to, to);
const bar = (page: Page) => page.locator('main .bar').first();

/** How far something can be scrolled */
const hidden = (target: Locator) => target.evaluate(element => element.scrollHeight - element.clientHeight);
const pageHides = (page: Page) => page.evaluate(() => document.documentElement.scrollHeight - document.documentElement.clientHeight);

/** Buttons and fields in view whose middle belongs to something else. `below`: what is higher up is behind the titles of its table. */
const covered = (page: Page, below = 0) => page.evaluate(below => {
	const scope = [...document.querySelectorAll('[role=dialog]')].pop() ?? document.body;

	return [...scope.querySelectorAll('button, input')].filter(control => {
		const {x, y, width, height} = control.getBoundingClientRect();
		// What its list has scrolled away is not in view.
		const list = control.closest('.scrollable');
		const area = list?.getBoundingClientRect() ?? new DOMRect(0, 0, innerWidth, innerHeight);
		const titles = control.closest('table')?.querySelector('thead')?.offsetHeight ?? 0;
		const [left, top] = [x + width / 2, y + height / 2];
		const isAway = titles > 0 && top < area.top + titles + (list ? 0 : below);

		return width > 0 && !isAway && top < Math.min(area.bottom, innerHeight) && !control.contains(document.elementFromPoint(left, top));
	}).map(control => control.outerHTML.slice(0, 80));
}, below);

test.use({viewport: {width: 1100, height: 700}});

test.describe('what stands below one another on a page', () => {
	/** From the edge of the page or the menu above it to the letters or the frame of the first thing, and from its lower edge to the table */
	const distances = async (page: Page, menu: number) => {
		const edges = await page.locator('main :is(label, .frame, button, h3):not(.scrollable *)').evaluateAll(all => all.map(each => each.getBoundingClientRect()).map(({top, bottom}) => ({top, bottom})));
		const table = (await box(page.getByRole('columnheader', {name: 'Note'}))).y;

		return [Math.min(...edges.map(({top}) => top)) - menu, table - Math.max(...edges.map(({bottom}) => bottom))].map(Math.round);
	};

	for (const [menu, height] of [['side', 0], ['header', 70]] as const) {
		for (const above of ['fields', 'buttons', 'title', 'bar', '']) {
			test(`${above || 'a bar with a button'}, menu at the ${menu}: as much above it as below it`, async ({page, open}) => {
				await open(`/places?page=list&menu=${menu}&above=${above}`);
				expect(await distances(page, height)).toEqual([16, 16]);
			});
		}
	}

	test('something between them has the same distance to both, and nothing is added to a bar in a column', async ({page, open}) => {
		await open('/places?page=list&above=buttons&alert&below');
		const [buttons, alert, list, next] = [await box(page.getByRole('button', {name: 'Print'})), await box(page.getByRole('alert')), await box(page.locator('main .scrollable')), await box(page.getByRole('button', {name: 'Next page'}))];
		expect([alert.y - buttons.y - buttons.height, list.y - alert.y - alert.height, next.y - list.y - list.height]).toEqual([16, 16, 16]);

		await open('/places?page=long');
		expect((await box(page.getByRole('columnheader', {name: 'Note'}))).y).toBe(68);
	});

	test('labels of one line are on one line, and the page number in the middle beside the fields', async ({page, open}) => {
		await open('/places?page=list&above=fields');
		const tops = await page.locator('main label').evaluateAll(all => all.map(label => label.getBoundingClientRect()).map(({top, bottom}) => [top, bottom]));
		expect(tops).toEqual([tops[0], tops[0], tops[0]]);

		const [frame, number] = [await box(page.locator('main .frame').first()), await box(page.getByRole('button', {name: 'Page 1/3'}))];
		expect(number.y + number.height / 2).toBe(frame.y + frame.height / 2);
	});
});

test.describe('a page that scrolls', () => {
	for (const [menu, top, left] of [['side', 0, 180], ['header', 70, 0]] as const) {
		test(`${menu}: the bar reaches to its edges and stays, the titles of the table and what stays come right below it`, async ({page, open}) => {
			await open(`/places?page=long&menu=${menu}`);
			const width = await page.evaluate(() => document.documentElement.clientWidth);
			expect(await box(bar(page))).toEqual({x: left, y: top, width: width - left, height: 68});
			await expect(page.getByRole('heading', {name: 'Songs'})).toBeInViewport({ratio: 1});
			expect((await box(page.getByText('Preview'))).x).toBeGreaterThan(left + 200);

			await page.evaluate(() => scrollTo(0, 500));
			expect((await box(bar(page))).y).toBe(top);
			expect((await box(page.getByRole('columnheader', {name: 'Note'}))).y).toBe(top + 68);
			expect(await box(page.getByText('Preview').locator('xpath=ancestor-or-self::*[contains(@class, "stays")]'))).toMatchObject({y: top + 60});
			expect(await covered(page, top + 68)).toEqual([]);
		});
	}

	test('the titles stay below a bar that takes two lines', async ({page, open}) => {
		await open('/places?page=long&fields=4');
		const {height} = await box(bar(page));
		expect(height).toBe(68 + 36 + 12);

		await page.evaluate(() => scrollTo(0, 500));
		expect((await box(page.getByRole('columnheader', {name: 'Note'}))).y).toBe(height);
	});

	test('Shift and Tab bring each field out of the bar', async ({page, open}) => {
		await open('/places?page=long');
		await page.getByLabel('Note 40').focus();

		for (let row = 39; row > 0; row--) {
			await page.keyboard.press('Shift+Tab');
			const field = page.getByLabel(`Note ${row}`, {exact: true});
			await expect(field).toBeFocused();
			expect((await box(field)).y).toBeGreaterThanOrEqual(64);
		}
	});

	test('on a short screen the bar scrolls away', async ({page, open}) => {
		await page.setViewportSize({width: 1100, height: 240});
		await open('/places?page=long');
		await page.evaluate(() => scrollTo(0, 500));

		await expect(bar(page)).not.toBeInViewport();
		expect((await box(page.getByRole('columnheader', {name: 'Note'}))).y).toBe(0);
	});
});

test.describe('a page on which only the list scrolls', () => {
	const scrollable = (page: Page) => page.locator('main .scrollable');

	for (const alert of ['', '&alert']) {
		test(`it takes what is left, the end of the page is at its end${alert && ', also below something else'}`, async ({page, open}) => {
			await open(`/places?page=list&rows=60${alert}`);
			const title = page.getByRole('columnheader', {name: 'Note'});
			const before = await box(title);

			expect(await pageHides(page)).toBe(0);
			expect(await bottom(scrollable(page))).toBe(700);
			expect((await box(scrollable(page))).y + (await box(scrollable(page))).height).toBe(700);
			// Its scrollbar is at the edge of the screen, and it is as wide as the bar.
			expect((await box(scrollable(page))).x + (await box(scrollable(page))).width).toBe(1100);
			expect((await box(page.getByRole('table'))).x + (await box(page.getByRole('table'))).width).toBe((await box(page.getByRole('button', {name: 'New', exact: true}))).x + (await box(page.getByRole('button', {name: 'New', exact: true}))).width);

			await scroll(scrollable(page), 1e6);
			expect(await box(title)).toEqual(before);
			expect(await bottom(page.getByRole('table'))).toBeCloseTo(700 - 16, -.3);
			expect(await covered(page)).toEqual([]);
		});
	}

	test('with two rows nothing scrolls, and the columns are as wide as with sixty', async ({page, open}) => {
		await open('/places?page=list&rows=60');
		const {width} = await box(page.getByRole('table'));
		await open('/places?page=list&rows=2');

		expect(await pageHides(page)).toBe(0);
		expect(await hidden(scrollable(page))).toBe(0);
		expect((await box(page.getByRole('table'))).width).toBe(width);
	});

	test('a table wider than the page moves sideways up to the edge, its last column comes into view, and the page stays', async ({page, open}) => {
		await open('/places?page=list&rows=60&wide=1200');
		const [title, song] = [page.getByRole('columnheader', {name: 'Song'}), page.getByRole('cell', {name: 'Song 5', exact: true})];
		const before = (await box(song)).x;
		expect(before).toBe((await box(scrollable(page))).x + 16);

		await scrollable(page).evaluate(element => element.scrollTo(1e6, 40));
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
		for (const cell of [title, song]) expect((await box(cell)).x).toBe((await box(scrollable(page))).x);

		const last = await box(page.getByLabel('Note 5', {exact: true}));
		expect(last.x + last.width).toBeLessThan(1100 - 16);
		expect(await covered(page)).toEqual([]);
	});

	test('what lies over a row, the reason below a refused number for example, scrolls with it', async ({page, open}) => {
		await open('/places?page=list&rows=60');
		const row = page.getByRole('cell').nth(38);
		await row.evaluate(cell => cell.insertAdjacentHTML('beforeend', '<div style="position: absolute">Reason</div>'));
		const getGap = async () => (await box(page.getByText('Reason'))).y - (await box(row)).y;
		const gap = await getGap();

		await scroll(scrollable(page), 200);
		expect(await getGap()).toBe(gap);
	});

	test('something can stand below it', async ({page, open}) => {
		await open('/places?page=list&rows=60&below');
		expect(await pageHides(page)).toBe(0);
		expect(await bottom(page.getByRole('button', {name: 'Next page'}))).toBe(700 - 16);
		expect(await bottom(scrollable(page))).toBe(700 - 16 - 36 - 16);
	});

	test('on a low screen it keeps a least height, and the page scrolls too', async ({page, open}) => {
		await page.setViewportSize({width: 1100, height: 160});
		await open('/places?page=list&rows=60');
		expect((await box(scrollable(page))).height).toBe(120);
		expect(await pageHides(page)).toBeGreaterThan(0);
	});
});

test.describe('a list that fills its page does what the page did', () => {
	const scrollable = (page: Page) => page.locator('main .scrollable');
	const top = (target: Locator) => target.evaluate(element => Math.round(element.scrollTop));
	const menu = (page: Page, name: string) => page.getByRole('navigation').getByRole('button', {name});
	const rows = (page: Page) => page.getByRole('row');
	/** Without loading the app again */
	const visit = (page: Page, path: string, attribute = 'data-to') => page.evaluate(([path, attribute]) => {
		const link = document.body.appendChild(document.createElement('a'));
		link.href = path;
		link.setAttribute(attribute, '');
		link.click();
		link.remove();
	}, [path, attribute]);
	/** Until nothing moves any more */
	const rest = (page: Page) => page.waitForTimeout(400);

	test('after Back and Forward it is where it was, once its rows are there. A new visit begins at the top', async ({page, open}) => {
		await open('/places?page=list&rows=200&later');
		await expect(rows(page)).toHaveCount(201);
		await scroll(scrollable(page), 1500);
		await menu(page, 'Columns').click();
		await scroll(list(page, 'Many'), 700);

		await page.goBack();
		await expect(rows(page)).toHaveCount(1);
		await expect(rows(page)).toHaveCount(201);
		expect(await top(scrollable(page))).toBe(1500);

		await page.goForward();
		expect(await top(list(page, 'Many'))).toBe(700);
		expect(await top(list(page, 'Few'))).toBe(0);

		await menu(page, 'List').click();
		expect(await top(scrollable(page))).toBe(0);
	});

	test('the same when the page is loaded again, and when one leaves before the rows are there', async ({page, open}) => {
		await open('/places?page=list&rows=200&later');
		await expect(rows(page)).toHaveCount(201);
		await scroll(scrollable(page), 1500);

		await page.reload();
		await expect(rows(page)).toHaveCount(201);
		expect(await top(scrollable(page))).toBe(1500);

		await menu(page, 'Columns').click();
		await page.goBack();
		await expect(rows(page)).toHaveCount(1);
		await page.goForward();
		await expect(list(page, 'Many')).toBeVisible();
		await page.goBack();
		await expect(rows(page)).toHaveCount(201);
		expect(await top(scrollable(page))).toBe(1500);
	});

	test('who does something meanwhile is not taken elsewhere', async ({page, open}) => {
		await open('/places?page=list&rows=200&later');
		await expect(rows(page)).toHaveCount(201);
		await scroll(scrollable(page), 1500);
		await menu(page, 'Columns').click();
		await page.goBack();
		await expect(rows(page)).toHaveCount(1);
		await page.keyboard.press('Shift');

		await expect(rows(page)).toHaveCount(201);
		expect(await top(scrollable(page))).toBe(0);
	});

	test('later rows leave it alone', async ({page, open}) => {
		await open('/places?page=list&rows=200');
		await scroll(scrollable(page), 1500);
		await menu(page, 'Columns').click();
		await page.goBack();
		await expect.poll(() => top(scrollable(page))).toBe(1500);

		await scroll(scrollable(page), 300);
		await page.locator('tbody').evaluate(body => body.append(document.createElement('tr')));
		await rest(page);
		expect(await top(scrollable(page))).toBe(300);
	});

	test('a page that asks before it is left does not take the place of the one before', async ({page, open}) => {
		await open('/places?page=list&rows=200');
		await scroll(scrollable(page), 1500);
		await visit(page, '/places?page=columns&few=40&asks');
		await scroll(list(page, 'Few'), 200);

		await page.evaluate(() => history.back());
		await rest(page);
		await expect(list(page, 'Few')).toBeVisible();

		await page.evaluate(() => history.back());
		await expect.poll(() => top(scrollable(page).first())).toBe(1500);
	});

	test('a page in place of another, in the same entry, begins at the top', async ({page, open}) => {
		await open('/places?page=list&rows=200');
		await scroll(scrollable(page), 1500);
		await menu(page, 'Columns').click();
		await page.goBack();
		await expect.poll(() => top(scrollable(page).first())).toBe(1500);

		await visit(page, '/places?page=columns&few=40', 'data-sveltekit-replacestate');
		await expect(list(page, 'Few')).toBeVisible();
		expect(await top(list(page, 'Few'))).toBe(0);
	});

	test('the wheel moves it from the menu, the bar and beside it, and once where it is itself', async ({page, open}) => {
		await open('/places?page=list&rows=200&alert&below');
		const {y, height} = await box(scrollable(page));
		let moved = 0;

		for (const [x, from] of [[90, 500], [500, 30], [500, y - 20], [190, 400], [500, y + height + 20], [500, y + 200]]) {
			await page.mouse.move(x, from);
			await page.mouse.wheel(0, 100);
			await page.mouse.wheel(0, 20);
			await expect.poll(() => top(scrollable(page)), `from ${x}, ${from}`).toBe(moved += 120);
			await rest(page);
			expect(await top(scrollable(page))).toBe(moved);
		}

		await page.mouse.move(90, 500);
		await page.mouse.wheel(0, -5000);
		await expect.poll(() => top(scrollable(page))).toBe(0);
	});

	test('with two lists it moves the one in the column under the mouse, and none from the menu', async ({page, open}) => {
		await open('/places?page=columns&bar&few=40');
		const [few, many] = [list(page, 'Few'), list(page, 'Many')];
		const title = await box(page.getByRole('heading', {name: 'All'}));

		await page.mouse.move(title.x + 20, title.y + 5);
		await page.mouse.wheel(0, 100);
		await expect.poll(() => top(many)).toBe(100);

		for (const [x, y] of [[90, 500], [500, 20]]) {
			await page.mouse.move(x, y);
			await page.mouse.wheel(0, 100);
			await rest(page);
			expect([await top(few), await top(many)]).toEqual([0, 100]);
		}
	});

	test('a page that scrolls is left to the browser, and so is what scrolls in the menu', async ({page, open}) => {
		await open('/places?page=long');
		await page.mouse.move(90, 500);
		await page.mouse.wheel(0, 100);
		await rest(page);
		expect(await page.evaluate(() => scrollY)).toBe(100);

		// So low that the page scrolls, too
		await page.setViewportSize({width: 1100, height: 200});
		await open('/places?page=list&rows=200&alert');
		expect(await pageHides(page)).toBeGreaterThan(30);
		await page.mouse.move(500, 30);
		await page.mouse.wheel(0, 30);
		await rest(page);
		expect([await page.evaluate(() => scrollY), await top(scrollable(page))]).toEqual([30, 0]);

		await page.setViewportSize({width: 1100, height: 300});
		await open('/places?page=list&rows=200');
		const items = page.getByRole('navigation').locator('.menu');
		expect(await hidden(items)).toBeGreaterThan(60);
		await page.mouse.move(90, 200);
		await page.mouse.wheel(0, 60);
		await rest(page);
		expect([await top(items), await top(scrollable(page))]).toEqual([60, 0]);
	});
});

test.describe('columns with a list each', () => {
	for (const [name, query, top] of [['alone', '', 16], ['below a bar', '&bar', 68]] as const) {
		test(`${name}: as high as there is room`, async ({page, open}) => {
			await open(`/places?page=columns${query}`);
			expect(await pageHides(page)).toBe(0);
			expect((await box(page.getByRole('heading', {name: 'All'}))).y).toBe(top);
			expect(await bottom(list(page, 'Many'))).toBe(700 - 16);
			expect(await hidden(list(page, 'Few'))).toBe(0);
			expect(await hidden(list(page, 'Many'))).toBeGreaterThan(1000);
			expect(await covered(page)).toEqual([]);
		});
	}
});

test.describe('windows with a list', () => {
	async function openWindow(page: Page, open: (path: string) => Promise<void>, name: string, query = '') {
		await open(`/places?page=windows${query}`);
		await page.getByRole('button', {name}).click();
		await page.waitForTimeout(500); // it opens a little smaller, and takes no clicks yet
	}

	const dialog = (page: Page) => page.getByRole('dialog');
	const middle = async (target: Locator) => { const {y, height} = await box(target); return y + height / 2; };

	test('a smaller window is as high as three rows', async ({page, open}) => {
		await openWindow(page, open, 'A smaller window', '&rows=3');
		expect(await hidden(list(page))).toBe(0);
		expect(await bottom(dialog(page))).toBe(await bottom(page.getByRole('table')) + 16);
	});

	test('with sixty it ends on the screen, and only its list scrolls', async ({page, open}) => {
		await openWindow(page, open, 'A smaller window', '&rows=60');
		expect(await box(dialog(page))).toMatchObject({y: 20, height: 660});
		expect(await hidden(page.locator('.scrim'))).toBe(0);
		expect(await hidden(list(page))).toBeGreaterThan(1000);

		const title = page.getByRole('columnheader', {name: 'Note'});
		const before = await box(title);
		await scroll(list(page), 1e6);
		expect(await box(title)).toEqual(before);
		expect(await covered(page)).toEqual([]);
	});

	for (const name of ['A smaller window', 'The whole screen']) {
		test(`${name}: title, buttons and cross are on one line`, async ({page, open}) => {
			await openWindow(page, open, name);
			const cross = dialog(page).getByRole('button', {name: 'Close'});
			const save = dialog(page).getByRole('button', {name: 'Save'});

			expect(await middle(cross)).toBe(await middle(save));
			expect((await box(save)).x + (await box(save)).width + 12).toBe((await box(cross)).x);
			expect((await box(save)).y).toBe((await box(dialog(page))).y + 8);
		});
	}

	test('one of the whole screen: only the list scrolls', async ({page, open}) => {
		await openWindow(page, open, 'The whole screen');
		expect(await hidden(page.locator('.scrim'))).toBe(0);
		expect(await bottom(list(page))).toBe(700);
		expect((await box(list(page))).y).toBe(56);
	});

	test('a button in the middle is in the middle of the screen', async ({page, open}) => {
		await openWindow(page, open, 'With a button in the middle');
		const {x, width} = await box(dialog(page).getByRole('button', {name: 'Save'}));
		expect(x + width / 2).toBeCloseTo(1100 / 2, 0);
	});

	test('below few songs the buttons to add have all the room that is left', async ({page, open}) => {
		await openWindow(page, open, 'A list that gives way');
		expect(await hidden(page.locator('.scrim'))).toBe(0);
		expect(await hidden(list(page, 'Songs'))).toBe(0);
		expect(await bottom(list(page, 'Songs'))).toBeCloseTo(await bottom(page.getByRole('table')), 0);
		expect(await bottom(list(page, 'Add'))).toBe(700);
		expect(await covered(page)).toEqual([]);
	});

	test('below many songs they give way, down to what the app says, then the songs scroll', async ({page, open}) => {
		await openWindow(page, open, 'A list that gives way', '&songs=40');
		expect((await box(list(page, 'Add'))).height).toBe(200);
		expect(await bottom(list(page, 'Add'))).toBe(700);
		expect(await hidden(list(page, 'Songs'))).toBeGreaterThan(100);

		// Closed it is one line, as high as that.
		await page.getByRole('button', {name: 'Add songs'}).click();
		expect((await box(list(page, 'Add'))).height).toBe(60);
		expect(await hidden(list(page, 'Add'))).toBe(0);
	});

	test('a button stays under the mouse while the list above it grows', async ({page, open}) => {
		await openWindow(page, open, 'A list that gives way', '&songs=5');
		await scroll(list(page, 'Add'), 100);
		const button = page.getByRole('button', {name: 'Add number 30', exact: true});
		const {y} = await box(button);

		for (let songs = 6; songs < 10; songs++) {
			await button.click();
			await expect(page.getByRole('cell', {name: `Song ${songs}`})).toBeVisible();
			await page.waitForTimeout(50);
			expect((await box(button)).y).toBeCloseTo(y, 0);
		}
	});
});

test('one line of an empty page, and what loads it, stand at the same height', async ({page, open}) => {
	await open('/places?page=empty');
	const top = 16 + 700 * .4;
	expect((await box(page.getByRole('heading', {name: 'No songs'}))).y).toBeCloseTo(top, 0);

	await open('/places?page=empty&loading');
	const {x, y, width} = (await page.locator('main .loader').evaluate(element => {
		const {x, y, width} = element.parentElement!.getBoundingClientRect();
		const own = getComputedStyle(element);
		return {x: x + parseFloat(own.marginLeft), y: y + 16 + parseFloat(own.marginTop), width: width - parseFloat(own.marginLeft) - parseFloat(own.marginRight)};
	}));
	expect(y).toBeCloseTo(top, 0);
	expect(x).toBeGreaterThan(180);
	expect(width).toBeGreaterThan(0);
});

test('a new version is told over all of it, a line that stays in the middle at the bottom', async ({page, open}) => {
	await open('/places?page=windows&menu=header&banner&line');
	await page.getByRole('button', {name: 'The whole screen'}).click();
	await page.waitForTimeout(500);

	const version = page.getByText('New version');
	expect(await version.evaluate(element => { const {x, y, width, height} = element.getBoundingClientRect(); return element.contains(document.elementFromPoint(x + width / 2, y + height / 2)); })).toBe(true);

	const {x, y, width, height} = await box(page.getByRole('alert').filter({hasText: 'The list is not live'}));
	expect(x + width / 2).toBeCloseTo(550, 0);
	expect(y + height).toBeCloseTo(700 - 20, 0);
});

test('the corner between two scrollbars has the colour of the page', async ({page, open}) => {
	await open('/');
	const both = page.getByRole('group', {name: 'Table: wider than its place'}).locator('.scrollable');
	await both.scrollIntoViewIfNeeded();
	const {x, y, width, height} = await box(both);
	const at = (left: number, top: number) => page.screenshot({clip: {x: left, y: top, width: 2, height: 2}});

	expect(await at(x + width - 5, y + height - 5)).toEqual(await at(x + width + 3, y + height - 5));
});

test.describe('totals that stay', () => {
	const total = (page: Page, name: string) => page.locator('tfoot th', {hasText: name});

	for (const [name, query] of [['a list that fills the page', ''], ['a page that scrolls', '&sheet']] as const) {
		test(`${name}: at the end of it, where they also are after the last row`, async ({page, open}) => {
			await open(`/places?page=hours&columns=5${query}`);
			const [first, last] = [total(page, 'Approved'), total(page, 'Total')];
			const before = [await box(first), await box(last)];
			expect(before[1].y + before[1].height).toBe(700 - 16);
			expect(before[0].y + before[0].height).toBe(before[1].y);

			for (const to of [200, 1e6]) {
				await page.locator('main .scrollable').or(page.locator('html')).last().evaluate((element, to) => element.scrollTop = to, to);
				expect(Math.round((await box(last)).y)).toBe(Math.round(before[1].y));
			}
		});
	}

	test('moved sideways, titles, first column and totals stay', async ({page, open}) => {
		await open('/places?page=hours&columns=20');
		const total = page.locator('tfoot th').first();
		const list = page.locator('main .scrollable');
		const corners = [await box(total), await box(page.locator('thead th').first())].map(corner => ({...corner, x: corner.x - 16}));
		expect(corners[0].x).toBe((await box(list)).x);
		await list.evaluate(element => element.scrollTo(700, 300));

		// At the edge, over the cells that pass
		expect([await box(total), await box(page.locator('thead th').first())]).toEqual(corners);
		for (const at of corners) {
			expect(await page.evaluate(({x, y}) => document.elementFromPoint(x + 5, y + 5)?.closest('tbody'), at)).toBeNull();
		}
	});
});

test('the menu at the side: a count moves no label, the last item is at the end, and a low screen scrolls', async ({page, open}) => {
	await open('/places?page=month&menu=side');
	const menu = page.getByRole('navigation');
	const left = (name: string) => menu.getByRole('button', {name}).locator('.label').evaluate(label => { const {x, width} = label.getBoundingClientRect(); return x + width / 2; });

	for (const name of ['Days off 3', 'Hours']) expect(Math.abs(await left(name) - 90)).toBeLessThan(1);
	await expect(menu.getByRole('button', {name: 'Days off 3'})).toHaveAttribute('aria-current', 'page');
	expect(await bottom(menu.getByRole('button', {name: 'Sign out'}))).toBe(700 - 16);

	await page.setViewportSize({width: 1100, height: 200});
	await menu.getByRole('button', {name: 'Sign out'}).click();
	await expect(page.getByRole('heading', {name: 'No songs'})).toBeVisible();
});

test('a Loader turns around its middle', async ({page, open}) => {
	await open('/places?page=empty&loading');
	const loader = page.locator('.loader');
	const distances = await loader.evaluate(async svg => {
		const animation = svg.getAnimations()[0];
		const ring = svg.querySelector('circle')!;
		const middle = (element: Element) => {
			const {x, y, width, height} = element.getBoundingClientRect();
			return [x + width / 2, y + height / 2];
		};
		animation.pause();

		return [0, 250, 500, 750].map(time => {
			animation.currentTime = time;
			const [[x, y], [ringX, ringY]] = [middle(svg), middle(ring)];
			return Math.hypot(x - ringX, y - ringY);
		});
	});

	for (const distance of distances) expect(distance).toBeLessThan(.01);
});
