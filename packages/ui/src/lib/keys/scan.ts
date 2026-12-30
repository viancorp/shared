import {onMount} from 'svelte';
import {getTopModal, type OpenModal} from '../modals/modals.js';

/** The longest pause between two keys of a scanner, which needs 10 to 20 milliseconds. */
const PAUSE_MS = 100;
/** The same where someone may be typing. For several keys in a row also the fastest people need more. */
const PAUSE_IN_FIELD_MS = 40;
const MIN_LENGTH = 3;

/** Tells a scanner from a person: its keys follow each other in no time, and the last one is Enter. */
export function createScanReader() {
	let typed = '';
	let lastKeyAt = -Infinity;

	return {
		/** Whether a key pressed `at` this time belongs to those before it. */
		continues: (at: number, isInField: boolean): boolean => at - lastKeyAt <= (isInField ? PAUSE_IN_FIELD_MS : PAUSE_MS),

		/** What comes next is something new. */
		startAnew(): void {
			typed = '';
			lastKeyAt = -Infinity;
		},

		/** Takes the next key. With the Enter at the end of a scan it gives the code. */
		read(key: string, at: number): string | undefined {
			lastKeyAt = at;

			if (key !== 'Enter') {
				typed += key;
				return undefined;
			}

			const code = typed;
			typed = '';

			return code.length >= MIN_LENGTH ? code : undefined;
		},
	};
}

type TextField = HTMLInputElement | HTMLTextAreaElement;

function isTextField(target: EventTarget | null): target is TextField {
	return target instanceof HTMLElement && target.matches('input:not([type=checkbox]):not([type=radio]), textarea');
}

/** Remembers a field as it is now. The function brings that back, with the cursor. */
function rememberText(field: TextField): () => void {
	const {value, selectionStart, selectionEnd} = field;

	return () => {
		if (field.value === value) return;

		field.value = value;
		if (selectionStart !== null) field.setSelectionRange(selectionStart, selectionEnd);
		field.dispatchEvent(new Event('input', {bubbles: true}));
	};
}

/** Letters choose in a list. The app hears of it a moment later, once no scanner can have typed them. */
function createListGuard() {
	let list: HTMLSelectElement | undefined;
	let isChanged = false;
	let timer: ReturnType<typeof setTimeout> | undefined;

	function tell() {
		clearTimeout(timer);

		const changed = isChanged ? list : undefined;
		list = undefined;
		isChanged = false;

		changed?.dispatchEvent(new Event('change', {bubbles: true}));
	}

	return {
		/** Call it with each letter. The function brings back what is chosen now. */
		hold(select: HTMLSelectElement): () => void {
			if (select !== list) tell();

			clearTimeout(timer);
			list = select;
			timer = setTimeout(tell, PAUSE_MS);

			const {selectedIndex} = select;

			return () => {
				const isTold = !isChanged;
				isChanged = false;

				if (select.selectedIndex === selectedIndex) return;

				select.selectedIndex = selectedIndex;
				if (isTold) select.dispatchEvent(new Event('change', {bubbles: true}));
			};
		},

		change(event: Event): void {
			if (!event.isTrusted || !list || event.target !== list) return;

			event.stopPropagation();
			isChanged = true;
		},
	};
}

export interface ScanOptions {
	/** Hears of each code that was dropped, and of the window on top that is the reason. By then all is as before the scan. */
	onrefused?: (code: string, topWindow: OpenModal) => void;
}

/**
 * Codes from a hand scanner, a keyboard that types very fast and ends with Enter. It calls this while it starts, like `onDestroy`.
 *
 * With the cursor in a field of the page the code goes there. While a window is open it would end in whatever has the focus: a name, a list, the
 * button that was pressed last. There it is dropped, and all is as before, unless the field asks for a code: `isCode` of a prompt or an
 * `EditableText`, `data-code` on any field. `onrefused` hears of each code that is dropped.
 */
export function onScan(handler: (code: string) => void, {onrefused}: ScanOptions = {}): void {
	const reader = createScanReader();
	const lists = createListGuard();

	/** How to undo this scan in each field it went to. A window that opens meanwhile takes the cursor, and there are two. */
	const undo = new Map<EventTarget, () => void>();

	function remember(target: EventTarget | null) {
		if (target instanceof HTMLSelectElement && getTopModal()) {
			const restore = lists.hold(target);
			if (!undo.has(target)) undo.set(target, restore);
		} else if (isTextField(target) && !undo.has(target)) {
			undo.set(target, rememberText(target));
		}
	}

	function keydown(event: KeyboardEvent) {
		const {target, key, timeStamp} = event;
		const isInField = isTextField(target) || target instanceof HTMLSelectElement;
		const isTyped = !event.ctrlKey && !event.altKey && !event.metaKey && !event.repeat && !event.isComposing;

		// Shift, for the capital letters
		if (isTyped && key.length > 1 && key !== 'Enter') return;

		if (!isTyped || !reader.continues(timeStamp, isInField)) {
			reader.startAnew();
			undo.clear();
		}

		if (!isTyped) return;

		if (key !== 'Enter') remember(target);

		const code = reader.read(key, timeStamp);
		if (!code) return;

		const topWindow = getTopModal();
		const isForField = isInField && (!topWindow || target.matches('[data-code]'));
		if (isForField) return;

		// It would press the button that has the focus.
		event.preventDefault();
		event.stopPropagation();

		if (topWindow) {
			undo.forEach(restore => restore());
			onrefused?.(code, topWindow);
		} else {
			handler(code);
		}
	}

	// Before anyone else hears of the Enter, or of a list that changed
	onMount(() => {
		document.addEventListener('keydown', keydown, true);
		document.addEventListener('change', lists.change, true);

		return () => {
			document.removeEventListener('keydown', keydown, true);
			document.removeEventListener('change', lists.change, true);
		};
	});
}
