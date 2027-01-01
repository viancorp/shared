<script lang="ts" module>
	import type {HTMLInputAttributes} from 'svelte/elements';
	import type {FieldProps} from './field.js';

	export interface TextInputProps extends Omit<HTMLInputAttributes, 'value' | 'onchange' | 'size' | keyof FieldProps>, FieldProps {
		/** Text. */
		value?: string | null;
		/** Called with the new text on Enter or blur. */
		onchange?: (value: string) => void;
	}
</script>

<script lang="ts">
	import {splitField} from './field.js';
	import Field from './Field.svelte';

	let {value = $bindable(), onchange, ...props}: TextInputProps = $props();

	const {field, rest} = $derived(splitField(props));
</script>

<Field {...field}>
	{#snippet control(attributes)}
		<input {...rest} {...attributes} bind:value onchange={event => onchange?.(event.currentTarget.value)}/>
	{/snippet}
</Field>
