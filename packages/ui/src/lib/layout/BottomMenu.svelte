<!-- The main pages of an app on a phone, at the bottom of the screen on every page. As high as `--ui-bottom-bar`, which the app sets. -->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {HTMLAttributes} from 'svelte/elements';

	export interface BottomMenuItem {
		value: string;
		label: string;
	}

	export interface BottomMenuProps<Item extends BottomMenuItem = BottomMenuItem> extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onselect'> {
		items: readonly Item[];
		/** The one that is lit. Also on the pages below it, a search for example. */
		value?: Item['value'] | null;
		/** Also for the one that is lit: from a page below it, it leads back. */
		onselect: (value: Item['value']) => void;
		icon: Snippet<[item: Item]>;
	}
</script>

<script lang="ts" generics="Item extends BottomMenuItem">
	let {items, value, onselect, icon, class: className, ...rest}: BottomMenuProps<Item> = $props();
</script>

<nav {...rest} class={['menu', className]}>
	{#each items as item (item.value)}
		<button type="button" aria-current={item.value === value ? 'page' : undefined} onclick={() => onselect(item.value)}>
			{@render icon(item)}
			{item.label}
		</button>
	{/each}
</nav>

<style>
	.menu {
		box-sizing: content-box;
		position: fixed;
		z-index: 100;
		right: 0;
		bottom: 0;
		left: 0;
		display: flex;
		gap: 2px;
		height: calc(var(--ui-bottom-bar) - 9px);
		/* The line at the bottom of an iPhone lies in the last one. */
		padding: 4px 4px calc(4px + env(safe-area-inset-bottom, 0px));
		border-top: 1px solid var(--ui-field-border);
		-webkit-backdrop-filter: blur(14px);
		backdrop-filter: blur(14px);
	}

	/* What scrolls below it shows through a little. */
	.menu::before {
		content: '';
		position: absolute;
		z-index: -1;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		background-color: var(--ui-background);
		opacity: .92;
	}

	button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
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
