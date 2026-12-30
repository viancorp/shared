import {type ModalOptions, openQuestion} from '../modals/modals.js';
import {getTexts} from '../texts.svelte.js';
import type {CalendarLimits} from './Calendar.svelte';
import PeriodWindow from './PeriodWindow.svelte';

/** Without cross: the button for the next month is there. Escape, Back and a click beside it close it. */
export const calendarWindowOptions: ModalOptions = {centered: true, withCloseButton: false};

/** Asks for the first and the last day of a period. `undefined` if cancelled. */
export function pickPeriod(limits: CalendarLimits = {}): Promise<[Date, Date] | undefined> {
	return openQuestion(PeriodWindow, limits, {...calendarWindowOptions, title: getTexts().choosePeriod}).onClose;
}
