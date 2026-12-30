<!--
	A text with suggestions below it. Any other text is as good. Enter takes the suggestion that the arrows chose, or the one that was typed in
	full, never another one that only begins like it: a scanner ends with Enter too.
-->
<script lang="ts" module>
	import type {TextInputProps} from './TextInput.svelte';

	export interface AutocompleteProps extends Omit<TextInputProps, 'onchange' | 'onselect' | 'rightSection' | 'type'> {
		/** The text, with every letter */
		value?: string | null;
		/** All there is to suggest. The field finds what fits the text. They may come, or change, while someone types. */
		items: readonly string[];
		/** Only when one of `items` was chosen, not with every text */
		onselect?: (value: string) => void;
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

	let {value = $bindable(), items, onselect, onfocus, onblur, onclick, oninput, onkeydown, ...props}: AutocompleteProps = $props();

	const listID = $props.id();

	let input: HTMLInputElement;

	/** The user is here and has not chosen yet. */
	let isAsking = $state(false);
	/** The one the arrows chose. The text itself is none of them. */
	let active = $state<string>();
	/** Someone wrote what is in the field, since it was entered. */
	let isTyped = false;

	const {field, rest} = $derived(splitField(props));

	const locked = $derived(Boolean(props.disabled || props.readonly));
	const suggestions = $derived(suggest(items, value ?? ''));
	const isOnlyItself = $derived(suggestions.length === 1 && suggestions[0] === value);
	const isOpen = $derived(isAsking && !locked && suggestions.length > 0 && !isOnlyItself);
	const activeIndex = $derived(isOpen && active !== undefined ? suggestions.indexOf(active) : -1);

	function ask() {
		isAsking = true;
		active = undefined;
	}

	function stop() {
		isAsking = false;
		isTyped = false;
	}

	function choose(item: string) {
		value = item;
		stop();
		onselect?.(item);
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
		active = suggestions[(activeIndex + 1 + direction + places) % places - 1];
	}

	function enter(event: KeyboardEvent) {
		const chosen = suggestions[activeIndex] ?? (isTyped ? findTyped(items, value ?? '') : undefined);

		// It answers the list, not the form around it.
		if (activeIndex >= 0) event.preventDefault();
		if (chosen === undefined) return stop();
		choose(chosen);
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
						onclick={() => choose(item)}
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
