<script lang="ts">
	import type {HTMLAttributes} from 'svelte/elements';
	import {styles} from '../style.js';

	interface Props extends HTMLAttributes<HTMLDivElement> {
		/** Any CSS length, `calc(100vh - 165px)` for example */
		height: string;
		noScrollbars?: boolean;
	}

	let {height, noScrollbars = false, class: className, style, children, ...rest}: Props = $props();
</script>

<div {...rest} class={['scrollable', {noScrollbars}, className]} style={styles(`height:${height}`, style)}>
	{@render children?.()}
</div>

<style>
	.scrollable {
		padding-right: 10px;
		overflow-x: hidden;
		overflow-y: auto;
	}

	.scrollable::-webkit-scrollbar {
		width: 8px;
	}

	.scrollable::-webkit-scrollbar-track {
		border-radius: 20px;
		background-color: var(--ui-scrollbar-track);
	}

	.scrollable::-webkit-scrollbar-thumb {
		border-radius: 20px;
		background-color: var(--ui-scrollbar);
	}

	.noScrollbars {
		scrollbar-width: none;
	}

	.noScrollbars::-webkit-scrollbar {
		display: none;
	}
</style>
