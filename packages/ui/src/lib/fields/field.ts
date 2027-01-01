import type {Snippet} from 'svelte';
import type {ClassValue} from 'svelte/elements';
import {type Length, type Size, type SpacingProps, styles, takeSpacing} from '../style.js';

/** What all fields with a frame have in common. `class`, `style` and the widths go to the frame, margins to the whole, everything else to the real element. */
export interface FieldProps extends SpacingProps {
	/** Above the field */
	label?: string;
	/** The text below the field that says what is wrong. `true` only colours the field. */
	error?: string | boolean | null;
	/** How high it is, and how large its text */
	size?: Size;
	/** As wide as that. Otherwise it fills its place, and a day is as wide as it is written. */
	width?: Length;
	/** Inside the frame, at its right end */
	rightSection?: Snippet;
	class?: ClassValue | null;
	style?: string | null;
}

interface ControlProps {
	id?: string | null;
	required?: boolean | null;
	disabled?: boolean | null;
}

/** What Field.svelte needs of them. */
export interface FrameProps extends Omit<FieldProps, keyof SpacingProps>, ControlProps {
	/** Margins, as CSS */
	spacing: string;
}

/** In a row with `data-fields` Enter ends an entry, and Escape takes it back. A window around it stays open then. */
export function endEntry(event: KeyboardEvent & {currentTarget: HTMLElement}, isTyped: boolean, forget: () => void): void {
	if (event.key !== 'Enter' && event.key !== 'Escape' || !event.currentTarget.closest('[data-fields]')) return;

	if (event.key === 'Escape') {
		if (isTyped) event.stopPropagation();
		forget();
	}

	event.preventDefault();
	event.currentTarget.blur();
}

/** Splits a component's props into those of its frame and those of the real element. */
export function splitField<T extends FieldProps & ControlProps>(props: T): {field: FrameProps, rest: Omit<T, keyof FieldProps>} {
	const {width, minWidth, maxWidth, ...others} = props;
	const {spacing, rest: all} = takeSpacing(others);
	const {label, error, size, rightSection, class: className, style, ...rest} = all as Omit<T, keyof SpacingProps> & Omit<FieldProps, keyof SpacingProps>;
	const {id, required, disabled} = props;

	return {
		field: {label, error, size, rightSection, class: className, style: styles(style, takeSpacing({width, minWidth, maxWidth}).spacing), spacing, id, required, disabled},
		rest: rest as unknown as Omit<T, keyof FieldProps>,
	};
}
