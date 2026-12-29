const KEY = '__viancorp_ui__';

/**
 * Windows and notifications are kept in this module. With a second copy of the package in a page, what one copy opens the other does not show.
 * In development that is said aloud.
 */
export function warnAboutSecondCopy(): void {
	if (!import.meta.env?.DEV || typeof window === 'undefined') return;

	const page = window as unknown as Record<string, string | undefined>;
	// Without what the dev server adds when a file has changed
	const [here] = import.meta.url.split('?');

	if (page[KEY] && page[KEY] !== here) {
		console.warn(`@viancorp/ui is in this page twice, windows and notifications will get lost: ${page[KEY]} and ${here}`);
	}

	page[KEY] ??= here;
}
