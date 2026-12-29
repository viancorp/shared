<script lang="ts">
	import {tick} from 'svelte';
	import type {HTMLSelectAttributes} from 'svelte/elements';
	import Icon from '../icons/Icon.svelte';
	import {type FieldProps, splitField} from './field.js';
	import Field from './Field.svelte';

	interface Item {
		value: string;
		label?: string;
		disabled?: boolean;
	}

	interface Props extends Omit<HTMLSelectAttributes, 'value' | 'size' | 'multiple' | 'children' | keyof FieldProps>, Omit<FieldProps, 'rightSection'> {
		/** Always what is shown, also if it is not in `data`. To be able to refuse a choice: `bind:value={() => value, ask}`. */
		value?: string | null;
		data: (string | Item)[];
		/** Shown while the value is empty */
		placeholder?: string;
	}

	let {value = $bindable(), data, placeholder = '', onchange, ...props}: Props = $props();

	let select: HTMLSelectElement;

	const {field, rest} = $derived(splitField(props));

	const items = $derived(data.map(item => typeof item === 'string' ? {value: item} : item) as Item[]);
	const current = $derived(value ?? '');
	const isListed = $derived(items.some(item => item.value === current));

	function show() {
		select.value = current;
	}

	$effect(() => {
		void items;
		show();
	});

	async function change(event: Event & {currentTarget: HTMLSelectElement}) {
		value = event.currentTarget.value;
		onchange?.(event);

		await tick();
		show();
	}
</script>

<Field {...field} rightSection={chevron}>
	{#snippet control(attributes)}
		<select {...rest} {...attributes} bind:this={select} onchange={change}>
			{#if !isListed}
				<option value={current} disabled hidden>{current || placeholder}</option>
			{/if}

			{#each items as item (item.value)}
				<option value={item.value} disabled={item.disabled}>{item.label ?? item.value}</option>
			{/each}
		</select>
	{/snippet}
</Field>

{#snippet chevron()}
	<span class="chevron"><Icon name="selector" size={18}/></span>
{/snippet}

<style>
	.chevron {
		display: flex;
		color: var(--ui-gray-6);
		pointer-events: none;
	}

	option {
		background-color: var(--ui-field);
		color: var(--ui-text);
	}
</style>
