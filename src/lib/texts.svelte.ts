/** Every word the components show or read aloud. The library has none of its own: the app gives them once, see `setTexts`. */
export interface Texts {
	/** Answers of `modals.confirm` */
	yes: string;
	no: string;
	/** Closes `modals.alert` */
	ok: string;
	/** Buttons of `modals.prompt` and `modals.select` */
	confirm: string;
	cancel: string;
	/** The cross of a window or a notification */
	close: string;
	/** `notifications.loading` until it is done */
	loading: string;
	/** `notifications.error` without a message of its own */
	error: string;
	/** A typed number that is not one, or is out of range */
	invalidValue: string;
	/** Title when `EditableText` asks for the new value */
	editValue: string;
	/** Title when `PageSelector` asks for a page */
	page: string;
	previousPage: string;
	nextPage: string;
	previousMonth: string;
	nextMonth: string;
	/** Empties a `DatePicker` that may be empty */
	clear: string;
	increase: string;
	decrease: string;
	showPassword: string;
	hidePassword: string;
}

let current = $state.raw<Texts>();

/** Call it once, in the app's root layout. */
export function setTexts(texts: Texts): void {
	current = texts;
}

export function getTexts(): Texts {
	if (!current) throw new Error('@viancorp/ui has no words yet: call setTexts() in the root layout');

	return current;
}
