import {type Component, getContext} from 'svelte';
import {get, writable} from 'svelte/store';
import type {Color, Size} from '../style.js';
import AlertModal from './AlertModal.svelte';
import {enter} from './back-button.js';
import ConfirmModal from './ConfirmModal.svelte';
import PromptModal from './PromptModal.svelte';
import SelectModal from './SelectModal.svelte';

/** `auto` is as wide as the content, `full` the whole screen, a number pixels. */
export type ModalSize = Size | 'full' | 'auto' | number;

export interface ModalOptions {
	size?: ModalSize;
	/** In the middle of the screen. Otherwise at the top. */
	centered?: boolean;
	withCloseButton?: boolean;
	/** What the window resolves to when it is closed without an answer */
	defaultResolveValue?: any;
}

/** The `close` prop that every window gets, with `modalID`. */
export type ModalInternalCloseFN = (returnValue?: any) => void;

export interface Modal<T> {
	close: ModalInternalCloseFN;
	/** Resolves when the window is closed */
	onClose: Promise<T>;
}

export interface PromptOptions {
	label?: string;
	initialValue?: string | number | null;
	confirmText?: string;
	cancelText?: string;
}

export interface SelectOptions {
	label?: string;
	initialValue?: string;
	confirmText?: string;
	cancelText?: string;
}

export interface OpenModal {
	id: string;
	component: Component<any, any, any>;
	props: Record<string, any>;
	options: ModalOptions;
	resolve: (returnValue: any) => void;
	mayClose?: () => boolean | Promise<boolean>;
}

/** Context key: the id of the window a component is in */
export const WINDOW_ID = Symbol();

const stack = writable<OpenModal[]>([]);

let count = 0;
let asking = false;

function find(id: string): OpenModal | undefined {
	return get(stack).find(modal => modal.id === id);
}

/** Ids of the open windows, the one on top last. */
export function openModalIDs(): string[] {
	return get(stack).map(modal => modal.id);
}

function open<T = any>(component: Component<any, any, any>, props: Record<string, any> = {}, options: ModalOptions = {}): Modal<T> {
	const id = `ui-modal-${++count}`;
	const closeThis = (returnValue?: any) => close(id, returnValue);

	const onClose = new Promise<T>(resolve => {
		stack.update(modals => [...modals, {
			id,
			component,
			props: {...props, modalID: id, close: closeThis},
			options: {withCloseButton: true, ...options},
			resolve,
		}]);
	});

	enter(get(stack).length);

	return {close: closeThis, onClose};
}

function full<T = any>(component: Component<any, any, any>, props?: Record<string, any>, options?: Omit<ModalOptions, 'size'>): Modal<T> {
	return open(component, props, {...options, size: 'full'});
}

/** A field tells its value when the cursor leaves it. Without this it would be lost with the window. */
function leaveField(id: string): void {
	const field = document.activeElement;

	if (field instanceof HTMLElement && document.getElementById(id)?.contains(field)) field.blur();
}

/** Closes a window from code. It does not ask. */
function close(id: string, returnValue?: any): void {
	leaveField(id);

	const modal = find(id);
	if (!modal) return;

	stack.update(modals => modals.filter(other => other !== modal));
	modal.resolve(returnValue === undefined ? modal.options.defaultResolveValue : returnValue);
}

/** Closes a window for the user: cross, Escape, Back or a click beside it. */
export async function dismiss(id: string): Promise<void> {
	leaveField(id);

	const mayClose = find(id)?.mayClose;

	if (mayClose) {
		if (asking) return;

		asking = true;

		try {
			if (!await mayClose()) return;
		} finally {
			asking = false;
		}
	}

	close(id);
}

/** For the Back button. Says if there was anything to close. */
export function dismissDownTo(depth: number): boolean {
	const above = get(stack).slice(depth).reverse();

	for (const modal of above) {
		void dismiss(modal.id);

		if (find(modal.id)) {
			// It asks first. Until then it needs its place in the history back.
			enter(get(stack).length);
			break;
		}
	}

	return above.length > 0;
}

/**
 * Asks before the user closes this window. A component in the window calls it while it starts, like `onDestroy`:
 * `modals.beforeClose(() => !changed || modals.confirm('Leave without saving?'))`
 */
function beforeClose(mayClose: () => boolean | Promise<boolean>): void {
	const modal = find(getContext(WINDOW_ID));
	if (!modal) throw new Error('modals.beforeClose() only works in a component that is in a window');

	modal.mayClose = mayClose;
}

const dialog: ModalOptions = {withCloseButton: false, centered: true, size: 'sm', defaultResolveValue: false};

function confirm(title: string, message = '', danger = false): Promise<boolean> {
	return open<boolean>(ConfirmModal, {title, message, danger}, dialog).onClose;
}

async function alert(title: string, message = '', color: Color = 'green'): Promise<void> {
	await open(AlertModal, {title, message, color}, dialog).onClose;
}

function prompt(title: string, options: PromptOptions & {isNumber: true}): Promise<number | false>;
function prompt(title: string, options?: PromptOptions): Promise<string | false>;
function prompt(title: string, options: PromptOptions & {isNumber?: boolean} = {}): Promise<string | number | false> {
	return open(PromptModal, {title, ...options}, dialog).onClose;
}

function select(title: string, data: (string | {value: string, label?: string})[], options: SelectOptions = {}): Promise<string | false> {
	return open(SelectModal, {title, data, ...options}, dialog).onClose;
}

/** Answers an open prompt, for a barcode read by the camera for example. */
function autoFillPrompt(text: string): void {
	const top = get(stack).at(-1);

	if (top?.component === PromptModal) top.props.close(text);
}

export const modals = {
	subscribe: stack.subscribe,
	any: () => get(stack).length > 0,
	count: () => get(stack).length,
	open,
	full,
	close,
	beforeClose,
	confirm,
	alert,
	prompt,
	select,
	autoFillPrompt,
};
