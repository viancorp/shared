<!-- A small surface above everything else, below the element it stands in or another one, or above it where there is more room. Not exported. -->
<script lang="ts">
	import type {HTMLAttributes} from 'svelte/elements';
	import {follow} from './follow.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		beside?: HTMLElement | null;
	}

	let {beside, class: className, children, ...rest}: Props = $props();
</script>

<div {...rest} class={['floating', className]} {@attach follow({side: 'bottom', align: 'start', gutter: 4}, beside)}>
	{@render children?.()}
</div>

<style>
	.floating {
		position: fixed;
		z-index: var(--ui-z-menu);
		top: 0;
		left: 0;
		box-sizing: border-box;
		width: max-content;
		min-width: var(--anchor-width);
		max-width: calc(100vw - 20px);
		max-height: var(--room);
		overflow-y: auto;
		overscroll-behavior: contain;
		border: 1px solid var(--ui-border);
		border-radius: var(--ui-radius-sm);
		outline: none;
		background-color: var(--ui-surface);
		box-shadow: var(--ui-shadow);
		color: var(--ui-text);
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-sm);
		line-height: 1.3;
		overflow-wrap: anywhere;
		text-align: left;
	}
</style>
