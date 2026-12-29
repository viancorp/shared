<script lang="ts" module>
	import type {HTMLSelectAttributes} from 'svelte/elements';
	import type {FieldProps} from './field.js';

	export type NativeSelectItem<Value> = Value | {value: Value, label?: string, disabled?: boolean};

	export interface NativeSelectProps<Value extends string | number = string> extends
		Omit<HTMLSelectAttributes, 'value' | 'onchange' | 'size' | 'multiple' | 'children' | keyof FieldProps>,
		FieldProps {
		/** Always what is shown, also if it is not in `data`. To be able to refuse a choice: `bind:value={() => value, ask}`. */
		value?: Value | null;
		onchange?: (value: Value) => void;
		data: readonly NativeSelectItem<Value>[];
		/** Shown while there is no value */
		placeholder?: string;
		/** In place of the arrows. A click on it opens the list. */
		rightSection?: FieldProps['rightSection'];
	}
</script>

<script lang="ts" generics="Value extends string | number">
	import {tick} from 'svelte';
	import Icon from '../icons/Icon.svelte';
	import {splitField} from './field.js';
	import Field from './Field.svelte';

	let {value = $bindable(), data, placeholder = '', rightSection, onchange, ...props}: NativeSelectProps<Value> = $props();

	let select: HTMLSelectElement;

	const {field, rest} = $derived(splitField(props));

	const items = $derived(data.map(item => typeof item === 'object' ? item : {value: item}));
	const index = $derived(items.findIndex(item => item.value === value));

	function show() {
		// The option for a value that is not in the list comes first.
		select.selectedIndex = Math.max(index, 0);
	}

	$effect(() => {
		void items;
		show();
	});

	async function change() {
		const chosen = items[select.selectedIndex - (index < 0 ? 1 : 0)].value;

		value = chosen;
		onchange?.(chosen);

		await tick();
		show();
	}
</script>

<Field {...field}>
	{#snippet control(attributes)}
		<select {...rest} {...attributes} bind:this={select} onchange={change}>
			{#if index < 0}
				<option value={value ?? ''} disabled hidden>{value ?? placeholder}</option>
			{/if}

			{#each items as item, position (position)}
				<option value={item.value} disabled={item.disabled}>{item.label ?? item.value}</option>
			{/each}
		</select>

		<span class={['end', {arrows: !rightSection}]}>
			{#if rightSection}
				{@render rightSection()}
			{:else}
				<Icon name="selector" size={18}/>
			{/if}
		</span>
	{/snippet}
</Field>

<style>
	/* Over the end of the select, which answers for it. */
	.end {
		position: absolute;
		top: 0;
		right: 9px;
		bottom: 0;
		display: flex;
		align-items: center;
		pointer-events: none;
	}

	.arrows {
		color: var(--ui-text-dimmed);
	}

	option {
		background-color: var(--ui-field);
		color: var(--ui-text);
	}
</style>
