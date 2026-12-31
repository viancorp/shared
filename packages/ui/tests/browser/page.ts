import {expect, type Locator, type Page, test as base} from '@playwright/test';

interface Fixtures {
	/** What went wrong in the browser. A test takes out what it breaks on purpose. */
	errors: string[];
	/** Opens a page of the examples, and fails on any error in the browser. */
	open: (path: string) => Promise<void>;
}

export const test = base.extend<Fixtures>({
	errors: async ({}, use) => use([]),

	open: async ({page, errors}, use) => {
		page.on('pageerror', error => errors.push(error.message));
		page.on('console', message => {
			if (message.type() === 'error') errors.push(message.text());
		});

		await use(async path => {
			await page.goto(path);
			await page.waitForLoadState('networkidle');
		});

		expect(errors).toEqual([]);
	},
});

/** What the page of the tests noted since the last time. */
export async function takeLog(page: Page): Promise<string[]> {
	const lines = await page.getByRole('list', {name: 'Log'}).getByRole('listitem').allTextContents();
	await page.getByText('Clear', {exact: true}).evaluate((button: HTMLElement) => button.click());

	return lines;
}

/** A finger that goes down, moves and lifts. `tap()` does all of it at once. */
export async function finger(page: Page) {
	const session = await page.context().newCDPSession(page);
	const send = (type: string, x?: number, y?: number) =>
		session.send('Input.dispatchTouchEvent', {type, touchPoints: x === undefined ? [] : [{x, y}]} as Parameters<typeof session.send<'Input.dispatchTouchEvent'>>[1]);

	return {
		async down(target: Locator) {
			await target.scrollIntoViewIfNeeded();
			const {x, y, width, height} = (await target.boundingBox())!;
			const place = [x + width / 2, y + height / 2] as const;
			await send('touchStart', ...place);

			return place;
		},
		start: (x: number, y: number) => send('touchStart', x, y),
		move: (x: number, y: number) => send('touchMove', x, y),
		up: () => send('touchEnd'),
		cancel: () => send('touchCancel'),
	};
}

export {expect};
