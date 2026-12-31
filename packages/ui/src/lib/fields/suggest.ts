/** As many as can be seen at once */
const MOST = 10;

/** What a field suggests for a text: first what begins with it, then what has it anywhere. Or all in the order of `items`. */
export function suggest(items: readonly string[], text: string, keepsOrder = false): string[] {
	const wanted = text.trim().toLowerCase();
	const found = [...new Set(items)].filter(item => item && item.toLowerCase().includes(wanted));
	if (keepsOrder) return found.slice(0, MOST);

	const begins = (item: string) => item.toLowerCase().startsWith(wanted);

	return [...found.filter(begins), ...found.filter(item => !begins(item))].slice(0, MOST);
}

/** The one that was typed in full, by a scanner for example. */
export function findTyped(items: readonly string[], text: string): string | undefined {
	const wanted = text.trim().toLowerCase();

	return items.find(item => item && item.toLowerCase() === wanted);
}
