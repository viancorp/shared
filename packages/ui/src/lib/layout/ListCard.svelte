<!-- A card of a list that opens something, all of it one button. What else can be done with it stands at its right end. -->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {HTMLButtonAttributes} from 'svelte/elements';
	import type {Length, SpacingProps} from '../style.js';

	export interface ListCardProps extends HTMLButtonAttributes, Omit<SpacingProps, 'p'> {
		p?: Length;
		/** `ActionIcon`s, below one another. A tap beside them does nothing. */
		actions?: Snippet;
	}
</script>

<script lang="ts">
	import {length, styles, takeSpacing} from '../style.js';

	let {p = 'sm', actions, class: className, style, children, ...props}: ListCardProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div class={['card', className]} style={styles(`--padding:${length(p)}`, spacing, style)}>
	<button type="button" {...rest} class={['main', {hasActions: actions}]} data-press="around">
		{@render children?.()}
	</button>

	{#if actions}
		<div class="actions">{@render actions()}</div>
	{/if}
</div>

<style>
	.card {
		box-sizing: border-box;
		position: relative;
		display: flex;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-surface);
		color: var(--ui-text);
	}

	.main {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		box-sizing: border-box;
		flex: 1;
		min-width: 0;
		padding: var(--padding);
		border: 0;
		border-radius: inherit;
		background: none;
		color: inherit;
		cursor: pointer;
		font: inherit;
		text-align: left;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	.hasActions {
		padding-right: 4px;
	}

	.main:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	.main:disabled {
		cursor: default;
	}

	/* Close to the edge: the icons have air of their own. */
	.actions {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 6px 6px 6px 0;
	}

	@media (hover: hover) {
		.main:enabled:hover {
			background-color: var(--ui-table-hover);
		}
	}
</style>
