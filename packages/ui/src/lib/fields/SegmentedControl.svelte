<!-- One of a few, all in sight. -->
<script lang="ts" module>
	import type {BoxProps, Size} from '../style.js';
	import type {Choice} from './choice.js';

	export interface SegmentedControlProps<Value extends string | number = string> extends Omit<BoxProps, 'onchange' | 'children'> {
		/** Selected value. */
		value?: Value | null;
		/** Options. */
		items: readonly Choice<Value>[];
		/** Called with the new value. */
		onchange?: (value: Value) => void;
		/** Size. */
		size?: Size;
		/** Vertical layout. */
		vertical?: boolean;
		/** Disables all options. */
		disabled?: boolean;
	}
</script>

<script lang="ts" generics="Value extends string | number">
	import Button from '../buttons/Button.svelte';
	import {Card} from '../layout/card.js';
	import Group from '../layout/Group.svelte';
	import Stack from '../layout/Stack.svelte';
	import {withLabels} from './choice.js';

	let {value = $bindable(), items, onchange, size = 'sm', vertical = false, disabled = false, ...rest}: SegmentedControlProps<Value> = $props();

	const choices = $derived(withLabels(items));

	function choose(item: Value) {
		if (disabled || item === value) return;

		value = item;
		onchange?.(item);
	}
</script>

{#snippet buttons()}
	{#each choices as item, index (index)}
		<Button
			aria-disabled={disabled || undefined}
			aria-pressed={item.value === value}
			color={disabled ? 'dark' : 'accent'}
			disabled={item.disabled}
			fullSize
			onclick={() => choose(item.value)}
			radius="var(--ui-radius-nested)"
			{size}
			variant={item.value === value ? 'filled' : 'subtle'}
		>
			{item.label}
		</Button>
	{/each}
{/snippet}

<Card role="group" {...rest} p={2} withBorder>
	{#if vertical}
		<Stack spacing={5}>{@render buttons()}</Stack>
	{:else}
		<Group grow noWrap spacing={5}>{@render buttons()}</Group>
	{/if}
</Card>
