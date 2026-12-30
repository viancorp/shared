import {expect, type Page, test as base} from '@playwright/test';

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
	await page.getByRole('button', {name: 'Clear'}).evaluate((button: HTMLElement) => button.click());

	return lines;
}

export {expect};
