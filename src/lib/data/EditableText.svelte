<!-- A text that asks for a new value when it is clicked. What it shows is up to the app. -->
<script lang="ts" module>
	import type {Choice} from '../fields/choice.js';
	import type {NumberLimits} from '../fields/number.js';
	import type {BoxProps} from '../style.js';

	type Answer<IsNumber extends boolean, Nullable extends boolean> = IsNumber extends true ? Nullable extends true ? number | null : number : string;

	export interface EditableTextProps<IsNumber extends boolean = false, Nullable extends boolean = false> extends
		Omit<BoxProps, 'onchange'>,
		NumberLimits {
		/** What the question starts with. Without it that is empty. */
		value?: string | number | null;
		/** To choose from, in place of typing */
		items?: readonly Choice<IsNumber extends true ? number : string>[];
		/** `min`, `max` and `precision` are for a number. */
		isNumber?: IsNumber;
		/** A number that may be left empty: that is `null`. */
		nullable?: Nullable;
		/** Asks for a code: a scanner may type it. See `onScan`. */
		isCode?: boolean;
		onchange: (value: Answer<IsNumber, Nullable>) => void;
		disabled?: boolean;
	}
</script>

<script lang="ts" generics="IsNumber extends boolean = false, Nullable extends boolean = false">
	import {modals} from '../modals/modals.js';
	import {styles, takeSpacing} from '../style.js';
	import {getTexts} from '../texts.svelte.js';

	let {
		value, items, isNumber, nullable, min, max, precision, isCode, onchange, disabled = false,
		class: className, style, children, ...props
	}: EditableTextProps<IsNumber, Nullable> = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	function ask(): Promise<string | number | null | undefined> {
		const title = getTexts().editValue;

		if (items?.length) return modals.select<string | number>(title, items, {initialValue: value});
		if (isNumber) return modals.prompt(title, {initialValue: value, isNumber: true, nullable, min, max, precision});
		return modals.prompt(title, {initialValue: value, isCode}).then(text => text?.trim());
	}

	async function edit() {
		const answer = await ask();

		if (answer !== undefined) onchange(answer as Answer<IsNumber, Nullable>);
	}
</script>

<svelte:element
	this={disabled ? 'div' : 'button'}
	{...rest}
	type={disabled ? undefined : 'button'}
	class={['editable', className]}
	onclick={disabled ? undefined : edit}
	style={styles(spacing, style)}
>
	{@render children?.()}
</svelte:element>

<style>
	.editable {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		display: block;
		width: 100%;
		padding: 0;
		border: 0;
		background: none;
		color: inherit;
		font: inherit;
		text-align: inherit;
		touch-action: manipulation;
	}

	/* Also without text there is something to click. */
	button.editable {
		min-height: 1.3em;
		cursor: pointer;
	}

	.editable:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}
</style>
