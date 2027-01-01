<!-- The main pages of an app on a phone, for the `footer` of AppFrame. As high as `--ui-bottom-bar`, which the app sets. -->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {HTMLAttributes} from 'svelte/elements';
	import type {SpacingProps} from '../style.js';

	export interface BottomMenuItem {
		/** What `value` and `onselect` have */
		value: string;
		/** Its name */
		label: string;
		/** What waits there, in a small sign. None for 0. */
		count?: number;
	}

	export interface BottomMenuProps<Item extends BottomMenuItem = BottomMenuItem> extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onselect'>, SpacingProps {
		/** The pages, from left to right */
		items: readonly Item[];
		/** The one that is lit. Also on the pages below it, a search for example. */
		value?: Item['value'] | null;
		/** Also for the one that is lit: from a page below it, it leads back. */
		onselect: (value: Item['value']) => void;
		/** Draws the icon of an item, above its name */
		icon: Snippet<[item: Item]>;
	}
</script>

<script lang="ts" generics="Item extends BottomMenuItem">
	import {styles, takeSpacing} from '../style.js';
	import Count from './Count.svelte';

	let {items, value, onselect, icon, class: className, style, ...props}: BottomMenuProps<Item> = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<nav {...rest} class={['menu', className]} style={styles(spacing, style)}>
	{#each items as item (item.value)}
		<button type="button" aria-current={item.value === value ? 'page' : undefined} onclick={() => onselect(item.value)}>
			{@render icon(item)}
			{item.label}
			{#if item.count}<span class="count"><Count value={item.count}/></span>{/if}
		</button>
	{/each}
</nav>

<style>
	.menu {
		box-sizing: border-box;
		position: relative;
		display: flex;
		gap: 2px;
		height: calc(var(--ui-bottom-bar) + env(safe-area-inset-bottom, 0px));
		/* The line at the bottom of an iPhone lies in the last one. */
		padding: 4px 4px calc(4px + env(safe-area-inset-bottom, 0px));
		border-top: 1px solid var(--ui-field-border);
		isolation: isolate;
	}

	/* What scrolls below it shows through a little. */
	.menu::before,
	.menu::after {
		content: '';
		position: absolute;
		z-index: -1;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
	}

	/* The blur reaches further than it shows, see TopBar. */
	.menu::before {
		top: -28px;
		bottom: -28px;
		-webkit-backdrop-filter: blur(14px);
		backdrop-filter: blur(14px);
		clip-path: inset(28px 0);
	}

	.menu::after {
		background-color: var(--ui-background);
		opacity: .92;
	}

	/* On the corner of the icon */
	.count {
		position: absolute;
		top: 1px;
		left: calc(50% + 7px);
	}

	button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		position: relative;
		box-sizing: border-box;
		display: flex;
		flex: 1 1 0;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 2px;
		min-width: 0;
		padding: 0;
		border: 0;
		border-radius: var(--ui-radius-sm);
		background-color: transparent;
		color: var(--ui-gray-ink);
		cursor: pointer;
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-xs);
		font-weight: 600;
		line-height: 1;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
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
