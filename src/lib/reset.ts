import {closeAllModals} from './modals/modals.js';
import {closeAllNotifications} from './notifications/notifications.js';
import {setTexts} from './texts.svelte.js';

/** For the tests of an app: no windows, no notifications, English texts. */
export function reset(): void {
	closeAllModals();
	closeAllNotifications();
	setTexts({});
}
