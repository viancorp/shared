<!--
	The first line of a card: its title, and what belongs to it at the right end: a Badge, a total. It is as high without a Badge, so nothing below it moves
	when one comes.
-->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {BoxProps} from '../style.js';
	import type {TitleProps} from '../text/Title.svelte';

	export interface CardTitleProps extends Omit<BoxProps, 'color'>, Pick<TitleProps, 'order' | 'size' | 'weight' | 'color'> {
		/** Content at the right end. */
		end?: Snippet;
	}
</script>

<script lang="ts">
	import {styles, takeSpacing} from '../style.js';
	import Title from '../text/Title.svelte';

	let {order = 4, size, weight, color, end, class: className, style, children, ...props}: CardTitleProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} class={['line', className]} style={styles(spacing, style)}>
	<Title {color} {order} {size} {weight}>{@render children?.()}</Title>

	{#if end}
		<div class="end">{@render end()}</div>
	{/if}
</div>

<style>
	.line {
		box-sizing: border-box;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--ui-space-xs);
		min-height: 20px; /* of a Badge */
	}

	.end {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: flex-end;
		gap: var(--ui-space-xs);
		margin-left: auto;
	}
</style>
