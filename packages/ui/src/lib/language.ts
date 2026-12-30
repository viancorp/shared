/** The language for names of days and months: the page's own (`<html lang>`), if the app does not say otherwise. */
export function pageLanguage(): string | undefined {
	return typeof document === 'undefined' ? undefined : document.documentElement.lang || undefined;
}
