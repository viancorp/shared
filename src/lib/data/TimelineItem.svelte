<!-- Sizes from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md. -->
<script lang="ts">
	import type {Snippet} from 'svelte';

	let {title, children}: {title: string, children?: Snippet} = $props();
</script>

<li>
	<div class="title">{title}</div>
	{@render children?.()}
</li>

<style>
	li {
		position: relative;
		padding-left: 24px;
		color: var(--ui-text);
		font-family: var(--ui-font);
	}

	li:not(:last-child) {
		padding-bottom: 24px;
	}

	/* The line down to the next one, and the dot over it */
	li:not(:last-child)::before,
	li::after {
		content: '';
		position: absolute;
		top: 0;
		box-sizing: border-box;
	}

	li:not(:last-child)::before {
		bottom: 0;
		left: -4px;
		width: 4px;
		background-color: var(--ui-border);
	}

	li::after {
		left: -12px;
		width: 20px;
		height: 20px;
		border: 4px solid var(--ui-border);
		border-radius: 50%;
		background-color: var(--ui-background);
	}

	.title {
		margin-bottom: 5px;
		font-size: var(--ui-font-size-md);
		font-weight: 500;
		line-height: 1;
	}
</style>
