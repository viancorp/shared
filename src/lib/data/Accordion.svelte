<!--
	A line that opens to show more. Several in a row are independent of each other.
	Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md.
-->
<script lang="ts">
	import type {Snippet} from 'svelte';
	import type {HTMLDetailsAttributes} from 'svelte/elements';
	import Icon from '../icons/Icon.svelte';

	interface Props extends HTMLDetailsAttributes {
		/** The line that is always there */
		control: Snippet;
		/** `filled` has a background while it is open, `default` a line below */
		variant?: 'default' | 'filled';
	}

	let {control, open = $bindable(), variant = 'default', class: className, children, ...rest}: Props = $props();
</script>

<details {...rest} bind:open class={['accordion', variant, className]}>
	<summary>
		<div class="control">{@render control()}</div>
		<span class="chevron"><Icon name="chevronDown" size={18}/></span>
	</summary>

	<div class="panel">
		{@render children?.()}
	</div>
</details>

<style>
	.accordion {
		color: var(--ui-text);
	}

	.default {
		border-bottom: 1px solid var(--ui-border);
	}

	.filled {
		border-radius: var(--ui-radius-sm);
	}

	.filled[open] {
		background-color: var(--ui-surface);
	}

	summary {
		-webkit-tap-highlight-color: transparent;
		display: flex;
		align-items: center;
		gap: 20px;
		padding: 16px 16px 16px 20px;
		border-radius: var(--ui-radius-sm);
		cursor: pointer;
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-md);
		list-style: none;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	summary::-webkit-details-marker {
		display: none;
	}

	summary:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: -2px;
	}

	@media (hover: hover) {
		.default summary:hover {
			background-color: var(--ui-surface);
		}
	}

	.control {
		flex: 1;
		min-width: 0;
	}

	.chevron {
		display: flex;
		justify-content: center;
		width: 24px;
		transition: transform 200ms ease;
	}

	[open] .chevron {
		transform: rotate(180deg);
	}

	.panel {
		padding: 16px;
		line-height: 1.5;
	}

	@media (prefers-reduced-motion: reduce) {
		.chevron {
			transition: none;
		}
	}
</style>
