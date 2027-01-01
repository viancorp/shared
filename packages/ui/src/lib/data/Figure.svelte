<!-- A number that counts, with what it is: what there is to pay, how many were sold. As high as a field with its label, so that it can stand beside one. -->
<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';
	import type {TextProps} from '../text/Text.svelte';

	export interface FigureProps extends Omit<BoxProps, 'color' | 'children'>, Pick<TextProps, 'align' | 'color'> {
		/** What the number is */
		label: string;
		/** Keeps its room while it is not known */
		value?: string | number | null;
		/** More about it, small: the same of the year before */
		note?: string;
		/** Of the value */
		size?: Length;
		/** The value beside its label. Where there is more room it is at the right end: several of them line up, and so do their digits. */
		oneLine?: boolean;
	}
</script>

<script lang="ts">
	import {styles, takeSpacing} from '../style.js';
	import Text from '../text/Text.svelte';

	let {label, value, note, size = 22, align = 'left', color = 'strong', oneLine = false, class: className, style, ...props}: FigureProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div {...rest} class={['figure', {oneLine}, className]} style={styles(spacing, style)}>
	<Text {align} lineHeight={1.5} size="sm">{label}</Text>

	<div class="number">
		<div class="value"><Text {align} {color} digits noWrap {size} weight="semibold">{value}</Text></div>
		{#if note !== undefined}<Text {align} color="dimmed" digits lineHeight={1.5} size="sm">{note}</Text>{/if}
	</div>
</div>

<style>
	.figure {
		box-sizing: border-box;
	}

	/* The line of a field, which is 4px below its label */
	.value {
		display: grid;
		align-items: center;
		min-height: var(--ui-control-sm);
		margin-top: 4px;
	}

	.oneLine,
	.oneLine > .number {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--ui-space-xs);
	}

	.oneLine .value {
		display: block;
		min-height: 0;
		margin: 0;
	}
</style>
