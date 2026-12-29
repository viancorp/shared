import {writable} from 'svelte/store';
import {getTexts} from '../texts.svelte.js';

/** One button in the notification, to undo for example. It closes it too. */
export interface NotificationAction {
	label: string;
	onclick: () => void;
}

export interface NotificationItem {
	id: number;
	status: 'success' | 'warn' | 'error' | 'loading';
	/** Empty while loading */
	message: string;
	action?: NotificationAction;
}

const items = writable<NotificationItem[]>([]);

let count = 0;

function show(item: Omit<NotificationItem, 'id'>): number {
	const id = ++count;

	items.update(all => [...all, {...item, id}]);
	closeLater(id, item);

	return id;
}

function replace(id: number, item: Omit<NotificationItem, 'id'>): void {
	items.update(all => all.map(other => other.id === id ? {...item, id} : other));
	closeLater(id, item);
}

/** A warning stays until someone closes it. */
function closeLater(id: number, {status, action}: Omit<NotificationItem, 'id'>): void {
	if (status === 'loading' || status === 'warn') return;

	setTimeout(() => close(id), action ? 6000 : status === 'error' ? 5000 : 3000);
}

function close(id: number): void {
	items.update(all => all.filter(item => item.id !== id));
}

export const notifications = {
	subscribe: items.subscribe,

	success: (message: string, action?: NotificationAction): void => {
		show({status: 'success', message, action});
	},

	warn: (message: string, action?: NotificationAction): void => {
		show({status: 'warn', message, action});
	},

	error: (message = getTexts().error, action?: NotificationAction): void => {
		show({status: 'error', message, action});
	},

	/** Stays until one of the two is called. `error` fits a `.catch()`. */
	loading: () => {
		const id = show({status: 'loading', message: ''});

		return {
			success: (message: string, action?: NotificationAction): void => replace(id, {status: 'success', message, action}),

			error: (error?: unknown, message = getTexts().error): void => {
				if (error) console.error(error);

				replace(id, {status: 'error', message});
			},
		};
	},

	close,
};
