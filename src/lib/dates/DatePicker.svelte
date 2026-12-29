<script lang="ts">
	import type {HTMLButtonAttributes} from 'svelte/elements';
	import {type FieldProps, splitField} from '../fields/field.js';
	import Field from '../fields/Field.svelte';
	import {pageLanguage} from '../language.js';
	import {modals} from '../modals/modals.js';
	import {styles} from '../style.js';
	import type {CalendarLimits} from './Calendar.svelte';
	import {dayNumber} from './calendar.js';
	import CalendarWindow from './CalendarWindow.svelte';
	import {calendarWindowOptions} from './pick-period.js';

	interface Props extends
		Omit<HTMLButtonAttributes, 'value' | 'onchange' | keyof FieldProps>,
		Omit<FieldProps, 'rightSection'>,
		CalendarLimits {
		value?: Date | null;
		/** The new day, at midnight. Not if it is the same as before. */
		onchange?: (date: Date | null) => void;
		/** May be emptied: in the calendar, or with a right click */
		nullable?: boolean;
		/** How the day is written. 31/12/26 or what the language makes of it, if not given. */
		format?: (date: Date) => string;
		/** `title` shows the day as a heading */
		mode?: 'input' | 'title';
	}

	let {
		value = $bindable(), onchange, min, max, marked, locale = pageLanguage(), nullable = false, format, mode = 'input',
		disabled, style, ...props
	}: Props = $props();

	const {field, rest} = $derived(splitField({...props, disabled, style: styles('width:5.5em', style)}));

	const shortDate = $derived(new Intl.DateTimeFormat(locale, {day: '2-digit', month: '2-digit', year: '2-digit'}));
	const text = $derived(value ? (format ?? shortDate.format)(value) : '');

	function set(date: Date | null) {
		if (date && value ? dayNumber(date) === dayNumber(value) : date === (value ?? null)) return;

		value = date;
		onchange?.(date);
	}

	async function pick() {
		const picked = await modals.open<Date | null | undefined>(
			CalendarWindow,
			{value, min, max, marked, locale, nullable},
			calendarWindowOptions,
		).onClose;

		if (picked !== undefined) set(picked);
	}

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
	<button type="button" aria-haspopup="dialog" {...rest} {...handlers} class={['title', field.size]} style={styles(field.spacing, style)}>
		{text}
	</button>
{:else}
	<Field {...field}>
		{#snippet control(attributes)}
			<button type="button" aria-haspopup="dialog" {...rest} {...attributes} {...handlers} class="date">{text}</button>
		{/snippet}
	</Field>
{/if}

<style>
	.date {
		cursor: pointer;
		text-align: left;
		white-space: nowrap;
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
