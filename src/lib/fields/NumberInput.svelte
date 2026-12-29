<script lang="ts" module>
	import type {HTMLInputAttributes} from 'svelte/elements';
	import type {FieldProps} from './field.js';

	export interface NumberInputProps<Nullable extends boolean = false> extends
		Omit<HTMLInputAttributes, 'value' | 'onchange' | 'min' | 'max' | 'step' | 'type' | 'size' | keyof FieldProps>,
		FieldProps {
		value?: number | null;
		/** The new number, once, when the user has finished: Enter, leaving the field, or a step. Not if it is the same as before. */
		onchange?: (value: Nullable extends true ? number | null : number) => void;
		/** May be left empty: that is `null`. Otherwise an emptied field gets its number back. */
		nullable?: Nullable;
		/** 0 or more brings up the keyboard with numbers only, which has no minus. */
		min?: number;
		max?: number;
		step?: number;
		/** Digits after the point, always all of them */
		precision?: number;
		/** Small arrows inside the field, or a button on each side */
		buttons?: 'arrows' | 'sides';
		/** How decimals are written. The language of the page if not given. */
		locale?: string;
	}
</script>

<script lang="ts" generics="Nullable extends boolean = false">
	import ActionIcon from '../buttons/ActionIcon.svelte';
	import Icon from '../icons/Icon.svelte';
	import {pageLanguage} from '../language.js';
	import type {Size} from '../style.js';
	import {getTexts} from '../texts.svelte.js';
	import {splitField} from './field.js';
	import Field from './Field.svelte';
	import {fitNumber, formatNumber, parseNumber} from './number.js';

	let {
		value = $bindable(), onchange, nullable, min = -Infinity, max = Infinity, step = 1, precision = 0, buttons = 'arrows', locale = pageLanguage(),
		rightSection, onblur, oninput, onkeydown, ...props
	}: NumberInputProps<Nullable> = $props();

	/** What is in the field while someone types. Nobody else hears of it until they finish. */
	let typed = $state<string>();

	const {field, rest} = $derived(splitField(props));

	const texts = $derived(getTexts());
	const locked = $derived(Boolean(props.disabled || props.readonly));
	const hasArrows = $derived(buttons === 'arrows' && !locked);
	const inputmode = $derived(min < 0 ? 'text' : precision ? 'decimal' : 'numeric');
	const shown = $derived(value == null ? '' : formatNumber(value, locale, precision));

	const iconSizes: Record<Size, Size> = {xs: 'md', sm: 'lg', md: 'xl', lg: 'xl', xl: 'xl'};

	function set(next: number | null) {
		typed = undefined;

		if (next === (value ?? null)) return;

		value = next;
		onchange?.(next as Nullable extends true ? number | null : number);
	}

	function finish() {
		// Not touched, or typed back to what it was
		if (typed === undefined || typed === shown) {
			typed = undefined;
			return;
		}

		const number = parseNumber(typed);

		if (number !== undefined) set(fitNumber(number, {min, max, precision}));
		else if (nullable && !typed.trim()) set(null);
		else typed = undefined;
	}

	function stepBy(direction: 1 | -1) {
		const from = parseNumber(typed ?? '') ?? value ?? 0;

		set(fitNumber(from + direction * step, {min, max, precision}));
	}

	function keydown(event: KeyboardEvent) {
		if (event.key === 'Enter') finish();

		if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;

		event.preventDefault();
		if (!event.repeat && !locked) stepBy(event.key === 'ArrowUp' ? 1 : -1);
	}
</script>

{#snippet numberField()}
	<Field {...field} filled={buttons === 'sides'} rightSection={hasArrows ? arrows : rightSection}>
		{#snippet control(attributes)}
			<input
				type="text"
				role="spinbutton"
				autocomplete="off"
				{inputmode}
				{...rest}
				{...attributes}
				aria-valuemin={Number.isFinite(min) ? min : undefined}
				aria-valuemax={Number.isFinite(max) ? max : undefined}
				aria-valuenow={value ?? undefined}
				aria-valuetext={shown}
				onblur={event => {
					finish();
					onblur?.(event);
				}}
				oninput={event => {
					typed = event.currentTarget.value;
					oninput?.(event);
				}}
				onkeydown={event => {
					keydown(event);
					onkeydown?.(event);
				}}
				value={typed ?? shown}
			/>
		{/snippet}
	</Field>
{/snippet}

{#snippet arrows()}
	{#if rightSection}
		<div class="own">{@render rightSection()}</div>
	{/if}

	<div class={['arrows', field.size ?? 'sm']}>
		<button type="button" tabindex="-1" aria-hidden="true" disabled={value != null && value >= max} onclick={() => stepBy(1)}></button>
		<button type="button" tabindex="-1" aria-hidden="true" disabled={value != null && value <= min} onclick={() => stepBy(-1)}></button>
	</div>
{/snippet}

{#snippet side(name: 'minus' | 'plus', label: string, direction: 1 | -1)}
	<ActionIcon
		color="dark"
		disabled={locked}
		{label}
		onclick={() => stepBy(direction)}
		size={iconSizes[field.size ?? 'sm']}
		variant="filled"
	>
		<Icon {name}/>
	</ActionIcon>
{/snippet}

{#if buttons === 'sides'}
	<div class="sides">
		{@render side('minus', texts.decrease, -1)}
		{@render numberField()}
		{@render side('plus', texts.increase, 1)}
	</div>
{:else}
	{@render numberField()}
{/if}

<style>
	.sides {
		display: flex;
		align-items: center;
		gap: 5px;
		text-align: center;
	}

	.own {
		display: flex;
		align-items: center;
		padding: 0 10px;
	}

	.arrows {
		display: flex;
		flex-direction: column;
		align-self: stretch;
		width: 24px;
		margin-left: auto;
	}

	.xs {
		width: 20px;
	}

	.md {
		width: 30px;
	}

	.lg,
	.xl {
		width: 34px;
	}

	.arrows button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		display: flex;
		flex: 1;
		align-items: center;
		justify-content: center;
		min-height: 0;
		padding: 0;
		border: 0;
		border-left: 1px solid var(--ui-border);
		background-color: transparent;
		color: var(--ui-text);
		cursor: pointer;
		touch-action: manipulation;
	}

	.arrows button:first-child {
		border-bottom: 1px solid var(--ui-border);
	}

	/* A triangle, turned over for the second button */
	.arrows button::after {
		content: '';
		border: 5px solid transparent;
		border-top-width: 0;
		border-bottom-color: currentColor;
	}

	.arrows button:last-child::after {
		transform: rotate(180deg);
	}

	.arrows button:disabled {
		color: var(--ui-text-dimmed);
		cursor: default;
	}

	@media (hover: hover) {
		.arrows button:not(:disabled):hover {
			background-color: var(--ui-surface);
		}
	}
</style>
