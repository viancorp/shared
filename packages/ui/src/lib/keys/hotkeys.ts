import {getContext, onMount} from 'svelte';
import {getTopModal, WINDOW_ID} from '../modals/modals.js';

export interface HotkeyOptions {
	/** Also while the cursor is in a field. For keys that write nothing, such as F2. */
	inFields?: boolean;
}

/** `[keys, handler, options]`, with keys such as `F2`, `ArrowLeft`, `ctrl+k`, `mod+Enter` (ctrl, or cmd on a Mac). */
export type Hotkey = [keys: string, handler: (event: KeyboardEvent) => void, options?: HotkeyOptions];

const modifiers = ['alt', 'ctrl', 'meta', 'mod', 'shift'];

export function matchesHotkey(keys: string, event: KeyboardEvent): boolean {
	const parts = keys.toLowerCase().split('+').map(part => part.trim());
	const has = (modifier: string) => parts.includes(modifier);

	const modifiersMatch = event.altKey === has('alt')
		&& event.shiftKey === has('shift')
		&& (has('mod') ? event.ctrlKey || event.metaKey : event.ctrlKey === has('ctrl') && event.metaKey === has('meta'));

	const key = parts.find(part => !modifiers.includes(part));

	return modifiersMatch && (event.key.toLowerCase() === key || event.code.toLowerCase() === `key${key}`);
}

function isField(target: EventTarget | null): target is HTMLElement {
	return target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
}

/** A field tells its value when the cursor leaves it. The handler must have it, or what it changes brings back the text from before. */
function tellValue(field: HTMLElement): void {
	field.blur();
	field.focus({preventScroll: true});
}

/**
 * Keys that work while the component is there. It calls this while it starts, like `onDestroy`: `hotkeys([['F2', payAll]])`.
 * Only for what is on top: not on the page while a window is open, nor in a window below another.
 */
export function hotkeys(all: Hotkey[]): void {
	const ownWindow: string | undefined = getContext(WINDOW_ID);

	function keydown(event: KeyboardEvent) {
		if (getTopModal()?.id !== ownWindow) return;

		for (const [keys, handler, options] of all) {
			if (!matchesHotkey(keys, event) || (isField(event.target) && !options?.inFields)) continue;

			event.preventDefault();
			if (isField(event.target)) tellValue(event.target);
			handler(event);
		}
	}

	onMount(() => {
		document.addEventListener('keydown', keydown);

		return () => document.removeEventListener('keydown', keydown);
	});
}
