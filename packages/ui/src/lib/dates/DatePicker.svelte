<script lang="ts" module>
	import type {HTMLButtonAttributes} from 'svelte/elements';
	import type {FieldProps} from '../fields/field.js';
	import type {CalendarLimits} from './Calendar.svelte';

	export interface DatePickerProps<Nullable extends boolean = false> extends
		Omit<HTMLButtonAttributes, 'value' | 'onchange' | keyof FieldProps>,
		Omit<FieldProps, 'rightSection'>,
		CalendarLimits {
		/** The chosen day */
		value?: Date | null;
		/** The new day, at midnight. Not if the value is that already. The same day counts if the value has a time: it is midnight now. */
		onchange?: (date: Nullable extends true ? Date | null : Date) => void;
		/** May be emptied: in the calendar, or with a right click */
		nullable?: Nullable;
		/** With `month` a month is chosen, and the value is its first day. */
		unit?: 'day' | 'month';
		/** How it is written. 31/12/26 or what the language makes of it, if not given, and a month as "December 2026". */
		format?: (date: Date) => string;
		/** `title` shows the day as a heading */
		mode?: 'input' | 'title';
	}
</script>

<script lang="ts" generics="Nullable extends boolean = false">
	import {onDestroy} from 'svelte';
	import {splitField} from '../fields/field.js';
	import Field from '../fields/Field.svelte';
	import {pageLanguage} from '../language.js';
	import {type Modal, openQuestion} from '../modals/modals.js';
	import {styles} from '../style.js';
	import {getTexts} from '../texts.svelte.js';
	import CalendarWindow from './CalendarWindow.svelte';
	import {calendarWindowOptions} from './pick-period.js';

	let {
		value = $bindable(), onchange, min, max, marked, underlined, locale = pageLanguage(), nullable, unit = 'day', format, mode = 'input',
		disabled, style, ...props
	}: DatePickerProps<Nullable> = $props();

	const {field, rest} = $derived(splitField({...props, disabled, style: styles(mode === 'input' && `width:var(--date-width, ${unit === 'day' ? 5.5 : 9}em)`, style)}));

	const shortDate = $derived(new Intl.DateTimeFormat(locale, {day: '2-digit', month: '2-digit', year: '2-digit'}));
	const monthName = $derived(new Intl.DateTimeFormat(locale, {month: 'long', year: 'numeric'}));
	const text = $derived(value ? (format ?? (unit === 'day' ? shortDate : monthName).format)(value) : '');

	let calendar: Modal<Date | null> | undefined;

	function set(date: Date | null) {
		if (date?.getTime() === value?.getTime()) return;

		value = date;
		onchange?.(date as Nullable extends true ? Date | null : Date);
	}

	async function pick() {
		calendar = openQuestion(
			CalendarWindow,
			{value, unit, min, max, marked, underlined, locale, nullable: Boolean(nullable)},
			{...calendarWindowOptions, title: unit === 'day' ? getTexts().chooseDay : getTexts().chooseMonth},
		);

		const picked = await calendar.onClose;
		if (picked !== undefined) set(picked);
	}

	// Its row can be drawn anew, or locked, while the calendar is open. A day chosen then would bring back the old values.
	onDestroy(() => calendar?.close());
	$effect(() => {
		if (disabled) calendar?.close();
	});

	const handlers = {
		onclick: pick,
		oncontextmenu: (event: MouseEvent) => {
			if (!nullable) return;

			event.preventDefault();
			if (!disabled) set(null);
		},
	};
</script>

{#if mode === 'title'}
	<button type="button" aria-haspopup="dialog" {...rest} {...handlers} class={['title', field.size, {isMonth: unit === 'month'}, field.class]} style={styles(field.spacing, field.style)}>
		{text}
	</button>
{:else}
	<Field {...field}>
		{#snippet control(attributes)}
			<button type="button" aria-haspopup="dialog" {...rest} {...attributes} {...handlers} class={['date', {isMonth: unit === 'month'}]}>{text}</button>
		{/snippet}
	</Field>
{/if}

<style>
	.date {
		cursor: pointer;
		text-align: left;
		white-space: nowrap;
	}

	/* Languages that write it small, as Italian does */
	.isMonth::first-letter {
		text-transform: uppercase;
	}

	.title {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		position: relative;
		padding: 0;
		border: 0;
		border-radius: var(--ui-radius-sm);
		background-color: transparent;
		color: var(--ui-text-strong);
		cursor: pointer;
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-lg);
		line-height: 1;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	.xs {
		font-size: var(--ui-font-size-xs);
	}

	.sm {
		font-size: var(--ui-font-size-sm);
	}

	.md {
		font-size: var(--ui-font-size-md);
	}

	.xl {
		font-size: var(--ui-font-size-xl);
	}

	.title:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	.title:disabled {
		cursor: default;
	}

	/* Fingers need 44px. The look stays. */
	@media (pointer: coarse) {
		.title::after {
			content: '';
			position: absolute;
			top: 50%;
			left: 0;
			width: 100%;
			height: 44px;
			transform: translateY(-50%);
		}
	}
</style>
