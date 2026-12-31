<!--
	A text with suggestions below it. Any other text is as good. Enter takes the suggestion that the arrows chose, or the one that was typed in
	full, never another one that only begins like it: a scanner ends with Enter too. With `takesFirst` the first one is chosen from the start.
-->
<script lang="ts" module>
	import type {TextInputProps} from './TextInput.svelte';

	export interface AutocompleteProps extends Omit<TextInputProps, 'onchange' | 'onselect' | 'rightSection' | 'type'> {
		/** The text, with every letter */
		value?: string | null;
		/** All there is to suggest. The field finds what fits the text. They may come, or change, while someone types. */
		items: readonly string[];
		/** Enter takes the first suggestion, without the arrow down. The suggestions keep the order of `items`: whoever types learns which one is first. */
		takesFirst?: boolean;
		/** Only when one of `items` was chosen, not with every text. The event tells a click from Enter. */
		onselect?: (value: string, event: MouseEvent | KeyboardEvent) => void;
	}
</script>

<script lang="ts">
	import ActionIcon from '../buttons/ActionIcon.svelte';
	import Floating from '../floating/Floating.svelte';
	import Icon from '../icons/Icon.svelte';
	import {getTexts} from '../texts.svelte.js';
	import {splitField} from './field.js';
	import Field from './Field.svelte';
	import {findTyped, suggest} from './suggest.js';

	let {value = $bindable(), items, takesFirst = false, onselect, onfocus, onblur, onclick, oninput, onkeydown, ...props}: AutocompleteProps = $props();

	const listID = $props.id();

	let input: HTMLInputElement;

	/** The user is here and has not chosen yet. */
	let isAsking = $state(false);
	/** The one the arrows chose, or `null` for the text itself, which is none of them. `undefined` until an arrow is pressed. */
	let active = $state<string | null>();
	/** Someone wrote what is in the field, since it was entered. */
	let isTyped = false;

	const {field, rest} = $derived(splitField(props));

	const locked = $derived(Boolean(props.disabled || props.readonly));
	const suggestions = $derived(suggest(items, value ?? '', takesFirst));
	const isOnlyItself = $derived(suggestions.length === 1 && suggestions[0] === value);
	const isOpen = $derived(isAsking && !locked && suggestions.length > 0 && !isOnlyItself);
	const chosen = $derived(active === undefined && takesFirst ? suggestions[0] : active);
	const activeIndex = $derived(isOpen && chosen != null ? suggestions.indexOf(chosen) : -1);

	function ask() {
		isAsking = true;
		active = undefined;
	}

	function stop() {
		isAsking = false;
		isTyped = false;
	}

	function choose(item: string, event: MouseEvent | KeyboardEvent) {
		value = item;
		stop();
		onselect?.(item, event);
	}

	function clear() {
		value = '';
		input.focus();
		ask();
	}

	/** From the last one on to the text itself, and round again */
	function move(direction: 1 | -1) {
		if (!isOpen) return ask();

		const places = suggestions.length + 1;
		active = suggestions[(activeIndex + 1 + direction + places) % places - 1] ?? null;
	}

	function enter(event: KeyboardEvent) {
		const taken = suggestions[activeIndex] ?? (isTyped ? findTyped(items, value ?? '') : undefined);

		// It answers the list, not the form around it.
		if (activeIndex >= 0) event.preventDefault();
		if (taken === undefined) return stop();
		choose(taken, event);
	}

	function keydown(event: KeyboardEvent) {
		if (event.isComposing || locked) return;

		if (event.key === 'Enter') enter(event);

		if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
			event.preventDefault();
			move(event.key === 'ArrowDown' ? 1 : -1);
		}

		if (event.key === 'Escape' && isOpen) {
			// Not the window around it as well
			event.preventDefault();
			event.stopPropagation();
			isAsking = false;
		}
	}

	function reveal(option: HTMLElement) {
		option.scrollIntoView({block: 'nearest'});
	}
</script>

{#snippet cross()}
	<ActionIcon label={getTexts().clearText} onclick={clear} size="sm" tabindex={-1}><Icon name="close" size={16}/></ActionIcon>
{/snippet}

<Field {...field} rightSection={value && !locked ? cross : undefined}>
	{#snippet control(attributes)}
		<input
			type="text"
			autocomplete="off"
			role="combobox"
			{...rest}
			{...attributes}
			bind:this={input}
			aria-activedescendant={activeIndex < 0 ? undefined : `${listID}-${activeIndex}`}
			aria-autocomplete="list"
			aria-controls={isOpen ? listID : undefined}
			aria-expanded={isOpen}
			onblur={event => {
				stop();
				onblur?.(event);
			}}
			onclick={event => {
				if (!isAsking) ask();
				onclick?.(event);
			}}
			onfocus={event => {
				ask();
				onfocus?.(event);
			}}
			bind:value
			oninput={event => {
				isTyped = true;
				ask();
				oninput?.(event);
			}}
			onkeydown={event => {
				keydown(event);
				onkeydown?.(event);
			}}
		/>

		{#if isOpen}
			<!-- A click leaves the cursor in the field. -->
			<Floating id={listID} aria-label={field.label ?? rest['aria-label']} onmousedown={event => event.preventDefault()} role="listbox">
				{#each suggestions as item, index (item)}
					<!-- The keyboard is with the field. -->
					<!-- svelte-ignore a11y_click_events_have_key_events -->
					<div
						id="{listID}-{index}"
						aria-selected={index === activeIndex}
						class="option"
						onclick={event => choose(item, event)}
						role="option"
						tabindex="-1"
						{@attach index === activeIndex && reveal}
					>
						{item}
					</div>
				{/each}
			</Floating>
		{/if}
	{/snippet}
</Field>

<style>
	.option {
		display: flex;
		align-items: center;
		box-sizing: border-box;
		min-height: 36px;
		padding: 6px 12px;
		cursor: pointer;
		overflow-wrap: anywhere;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	@media (hover: hover) {
		.option:hover {
			background-color: var(--ui-hover);
		}
	}

	.option[aria-selected='true'] {
		background-color: var(--ui-accent-tint);
	}

	@media (pointer: coarse) {
		.option {
			min-height: 44px;
		}
	}
</style>
