import type {Snippet} from 'svelte';
import type {ClassValue} from 'svelte/elements';
import {type Length, length, type Size, type SpacingProps, styles, takeSpacing} from '../style.js';

/** What all fields with a frame have in common. `class` and `style` go to the frame, margins to the whole, everything else to the real element. */
export interface FieldProps extends SpacingProps {
	label?: string;
	/** `true` only colours the field */
	error?: string | boolean | null;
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
export interface FrameProps extends Omit<FieldProps, keyof SpacingProps | 'width'>, ControlProps {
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
	const {spacing, rest: all} = takeSpacing(props);
	const {label, error, size, width, rightSection, class: className, style, ...rest} = all as Omit<T, keyof SpacingProps> & FieldProps;
	const {id, required, disabled} = props;

	return {
		field: {label, error, size, rightSection, class: className, style: styles(style, width !== undefined && `width:${length(width)}`), spacing, id, required, disabled},
		rest: rest as Omit<T, keyof FieldProps>,
	};
}
