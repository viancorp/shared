<!-- One of a few, all in sight. -->
<script lang="ts">
	import Button from '../buttons/Button.svelte';
	import {Card} from '../layout/card.js';
	import Group from '../layout/Group.svelte';
	import Stack from '../layout/Stack.svelte';
	import type {BoxProps, Size} from '../style.js';
	import type {Choice} from './choice.js';

	interface Props extends Omit<BoxProps, 'onchange' | 'children'> {
		value?: string;
		items: (Choice & {disabled?: boolean})[];
		onchange?: (value: string) => void;
		size?: Size;
		vertical?: boolean;
		/** Shows the choice, but it can't be changed */
		disabled?: boolean;
	}

	let {value = $bindable(), items, onchange, size = 'sm', vertical = false, disabled = false, ...rest}: Props = $props();

	function choose(item: string) {
		if (disabled || item === value) return;

		value = item;
		onchange?.(item);
	}
</script>

{#snippet buttons()}
	{#each items as item (item.value)}
		<Button
			aria-disabled={disabled || undefined}
			aria-pressed={item.value === value}
			color={disabled ? 'dark' : 'accent'}
			disabled={item.disabled}
			fullSize
			onclick={() => choose(item.value)}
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
