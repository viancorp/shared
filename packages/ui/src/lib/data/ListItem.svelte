<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {HTMLLiAttributes} from 'svelte/elements';

	export interface ListItemProps extends Omit<HTMLLiAttributes, 'onclick'> {
		/** Opens something: then all of it is one button. */
		onclick?: (event: MouseEvent & {currentTarget: HTMLButtonElement}) => void;
		/** Something small before the text: an icon, a colour */
		start?: Snippet;
		/** At the right end: a number, a `Badge`, an arrow */
		end?: Snippet;
	}
</script>

<script lang="ts">
	let {onclick, start, end, class: className, children, ...rest}: ListItemProps = $props();
</script>

{#snippet content()}
	{#if start}<div class="side">{@render start()}</div>{/if}
	<div class="text">{@render children?.()}</div>
	{#if end}<div class="side">{@render end()}</div>{/if}
{/snippet}

<li {...rest} class={['item', className]}>
	{#if onclick}
		<button type="button" class="line" {onclick}>{@render content()}</button>
	{:else}
		<div class="line">{@render content()}</div>
	{/if}
</li>

<style>
	/* The rule is a shadow, which takes no height. */
	.item:not(:last-child) {
		box-shadow: inset 0 -1px var(--ui-table-line);
	}

	.line {
		box-sizing: border-box;
		display: flex;
		align-items: center;
		gap: var(--ui-space-xs);
		min-height: 44px;
		padding: 8px 0;
	}

	/* What answers to the mouse is wider than the text, which stays in line with everything else. */
	button.line {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		width: calc(100% + 2 * var(--around));
		margin: 0 calc(-1 * var(--around));
		padding: 8px var(--around);
		border: 0;
		border-radius: var(--ui-radius-sm);
		background: none;
		color: inherit;
		cursor: pointer;
		font: inherit;
		text-align: left;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
		--around: 8px;
	}

	button.line:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: -2px;
	}

	.text {
		flex: 1;
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.side {
		display: flex;
		flex: none;
		align-items: center;
		gap: var(--ui-space-xs);
	}

	@media (hover: hover) {
		button.line:hover {
			background-color: var(--ui-table-hover);
		}
	}
</style>
