<script lang="ts" module>
	import type {HTMLAttributes} from 'svelte/elements';
	import type {Color} from '../style.js';

	export interface CodeProps extends HTMLAttributes<HTMLElement> {
		color?: Color;
	}
</script>

<script lang="ts">
	import {styles, variantColors} from '../style.js';

	let {color = 'gray', class: className, style, children, ...rest}: CodeProps = $props();
</script>

<code {...rest} class={['code', {dark: color === 'dark'}, className]} style={styles(variantColors(color), style)}>
	{@render children?.()}
</code>

<style>
	.code {
		padding: 2px 10px;
		border-radius: var(--ui-radius-sm);
		background-color: var(--tint);
		color: var(--ui-text-strong);
		font-family: var(--ui-font-mono);
		font-size: var(--ui-font-size-sm);
		line-height: 1.5;
	}

	.dark {
		background-color: var(--ui-border);
		color: var(--ui-text);
	}
</style>
