const english = {
	/** Answers of `modals.confirm` */
	yes: 'Yes',
	no: 'No',
	/** Closes `modals.alert` */
	ok: 'OK',
	/** Buttons of `modals.prompt` and `modals.select` */
	confirm: 'Confirm',
	cancel: 'Cancel',
	/** The cross of a window or a notification */
	close: 'Close',
	/** `notifications.loading` until it is done */
	loading: 'One moment',
	/** `notifications.error` without a message of its own */
	error: 'Something went wrong',
	/** In a window that threw an error, in place of its contents */
	crashed: 'This window stopped working',
	/** Why a typed number was not taken. They stand below the field, which can be narrow. */
	invalidValue: 'Not a valid value',
	wholeNumber: 'Whole numbers only',
	maxDecimals: (digits: number) => `At most ${digits} decimal${digits === 1 ? '' : 's'}`,
	atLeast: (number: string) => `At least ${number}`,
	atMost: (number: string) => `At most ${number}`,
	/** Title when `EditableText` asks for the new value */
	editValue: 'New value',
	/** Title when `PageSelector` asks for a page */
	page: 'Page',
	/** In an `OrderedList`. The first is also the title when it asks for the new place. */
	place: 'Place',
	moveUp: 'Move up',
	moveDown: 'Move down',
	previousPage: 'Previous page',
	nextPage: 'Next page',
	/** The arrows of a `DateSwitch` */
	previousDay: 'Previous day',
	nextDay: 'Next day',
	previousMonth: 'Previous month',
	nextMonth: 'Next month',
	previousYear: 'Previous year',
	nextYear: 'Next year',
	/** Twelve at once */
	previousYears: 'Earlier years',
	nextYears: 'Later years',
	/** Titles of the calendars, for screen readers */
	chooseDay: 'Choose a day',
	choosePeriod: 'Choose first and last day',
	/** What the month and the year above the days do, for screen readers */
	chooseMonth: 'Choose a month',
	chooseYear: 'Choose a year',
	/** In a `MonthGrid`, for screen readers: the cross on an item, how to move one, and a day that does not take it */
	remove: 'Remove',
	spaceMoves: 'Space bar to move it',
	notPossible: 'Not possible',
	/** Empties a `DatePicker` that may be empty */
	clear: 'No date',
	/** Empties an `Autocomplete` */
	clearText: 'Clear',
	increase: 'More',
	decrease: 'Less',
	showPassword: 'Show password',
	hidePassword: 'Hide password',
	/** In a `ChartFrame`: to the numbers behind a chart, and back */
	showTable: 'Table',
	showChart: 'Chart',
	/** Of a column with several parts */
	total: 'Total',
};

/** Every word the components show or read aloud. */
export type Texts = typeof english;

let current = $state.raw(english);

/** The app's own words. Call it once, in the root layout. What it leaves out stays English. */
export function setTexts(texts: Partial<Texts>): void {
	current = {...english, ...texts};
}

export function getTexts(): Texts {
	return current;
}
