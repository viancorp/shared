<!--
	The main pages of an app on a PC, for the `side` of AppFrame. As wide as `--ui-side-bar`, which the app sets. It scrolls when the screen is too low for it.
-->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {BoxProps} from '../style.js';
	import type {BottomMenuItem} from './BottomMenu.svelte';

	export interface SideMenuProps<Item extends BottomMenuItem = BottomMenuItem> extends Omit<BoxProps, 'onselect'> {
		/** The pages, from top to bottom */
		items: readonly Item[];
		/** The same at the lower end: "Sign out", for example */
		itemsAtEnd?: readonly Item[];
		/** The one that is lit. Also on the pages below it, a search for example. */
		value?: Item['value'] | null;
		/** Also for the one that is lit: from a page below it, it leads back. */
		onselect: (value: Item['value']) => void;
		/** Draws the icon of an item, before its name */
		icon?: Snippet<[item: Item]>;
		/** Above the items: the name of the app, or its logo */
		header?: Snippet;
		/** Below the items */
		children?: Snippet;
	}
</script>

<script lang="ts" generics="Item extends BottomMenuItem">
	import {styles, takeSpacing} from '../style.js';
	import Count from './Count.svelte';

	let {items, itemsAtEnd = [], value, onselect, icon, header, class: className, style, children, ...props}: SideMenuProps<Item> = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

{#snippet button(item: Item)}
	<button type="button" aria-current={item.value === value ? 'page' : undefined} onclick={() => onselect(item.value)}>
		<span class="label">
			{@render icon?.(item)}
			{item.label}
		</span>
		{#if item.count}<Count value={item.count}/>{/if}
	</button>
{/snippet}

<div {...rest} class={['menu', className]} style={styles(spacing, style)}>
	{#if header}<div class="header">{@render header()}</div>{/if}

	{#each items as item (item.value)}{@render button(item)}{/each}

	{@render children?.()}

	{#if itemsAtEnd.length}
		<div class="end">{#each itemsAtEnd as item (item.value)}{@render button(item)}{/each}</div>
	{/if}
</div>

<style>
	.menu {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		height: 100%;
		padding: var(--ui-page-padding) var(--ui-space-xs);
		overflow-y: auto;
		color: var(--ui-text);
		font-family: var(--ui-font);
	}

	.header {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 4px 0 20px;
		text-align: center;
	}

	.end {
		margin-top: auto;
		padding-top: 20px;
	}

	/* The label is in the middle, and stays there when a count comes beside it. */
	button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		box-sizing: border-box;
		display: grid;
		flex: none;
		grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
		align-items: center;
		justify-items: start;
		gap: 10px;
		width: 100%;
		height: 50px;
		padding: 0;
		border: 0;
		border-radius: var(--ui-radius-sm);
		background-color: transparent;
		color: var(--ui-gray-ink);
		cursor: pointer;
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-sm);
		font-weight: 600;
		line-height: 1;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	.label {
		display: flex;
		grid-column: 2;
		align-items: center;
		gap: 10px;
	}

	button:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: -2px;
	}

	button[aria-current] {
		background-color: var(--ui-accent-tint);
		color: var(--ui-accent-ink);
	}

	@media (hover: hover) {
		button:not([aria-current]):hover {
			background-color: var(--ui-gray-tint);
		}
	}
</style>
