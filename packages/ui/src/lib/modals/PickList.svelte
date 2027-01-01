<!-- All that can be chosen, one below the other, for a finger. Not exported. -->
<script lang="ts" generics="Value extends string | number">
	import {onMount} from 'svelte';
	import {type Choice, withLabels} from '../fields/choice.js';
	import CheckMark from '../icons/CheckMark.svelte';

	interface Props {
		value: Value | undefined;
		items: readonly Choice<Value>[];
		/** For screen readers */
		label: string;
	}

	let {value = $bindable(), items, label}: Props = $props();

	let list: HTMLDivElement;

	// A long list opens where the chosen one is.
	onMount(() => {
		const chosen = list.querySelector<HTMLElement>('[aria-checked=true]');
		if (chosen) list.scrollTop = chosen.offsetTop - (list.clientHeight - chosen.offsetHeight) / 2;
	});
</script>

<div bind:this={list} aria-label={label} class="list" role="radiogroup">
	{#each withLabels(items) as item, idx (idx)}
		<button
			aria-checked={item.value === value}
			disabled={item.disabled}
			onclick={() => value = item.value}
			role="radio"
			type="button"
		>
			{item.label}

			<span class="mark"><CheckMark width={14}/></span>
		</button>
	{/each}
</div>

<style>
	/* From one side of the window to the other */
	.list {
		position: relative;
		max-height: 45vh;
		margin: 0 calc(-1 * var(--edge-side));
		overflow-y: auto;
		overscroll-behavior: contain;
	}

	button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		width: 100%;
		min-height: 48px;
		padding: 8px var(--edge-side);
		border: 0;
		background: none;
		color: var(--ui-text);
		cursor: pointer;
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-md);
		line-height: 1.3;
		overflow-wrap: anywhere;
		text-align: left;
		touch-action: manipulation;
	}

	button + button {
		border-top: 1px solid var(--ui-hover);
	}

	[aria-checked='true'] {
		background-color: var(--ui-accent-tint);
		color: var(--ui-text-strong);
		font-weight: 600;
	}

	/* Its room is there for all: a long name keeps its lines when it is chosen. */
	.mark {
		display: flex;
		flex: none;
		visibility: hidden;
	}

	[aria-checked='true'] .mark {
		visibility: visible;
	}

	button:disabled {
		color: var(--ui-text-faint);
		cursor: default;
	}

	button:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: -2px;
	}
</style>
