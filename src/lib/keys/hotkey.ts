import type {Attachment} from 'svelte/attachments';
import {openModalIDs} from '../modals/modals.js';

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

function isField(target: EventTarget | null): boolean {
	return target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
}

/**
 * Keys that work while the element is there: `<div {@attach hotkey([['F2', payAll]])}></div>`.
 * Only for what is on top: not on the page while a window is open, nor in a window below another.
 */
export function hotkey(hotkeys: Hotkey[]): Attachment<HTMLElement> {
	return node => {
		const ownWindow = node.closest('[aria-modal]')?.id;

		function keydown(event: KeyboardEvent) {
			if (openModalIDs().at(-1) !== ownWindow) return;

			for (const [keys, handler, options] of hotkeys) {
				if (!matchesHotkey(keys, event) || (isField(event.target) && !options?.inFields)) continue;

				event.preventDefault();
				handler(event);
			}
		}

		document.addEventListener('keydown', keydown);

		return () => document.removeEventListener('keydown', keydown);
	};
}
