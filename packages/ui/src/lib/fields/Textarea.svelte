<script lang="ts" module>
	import type {HTMLTextareaAttributes} from 'svelte/elements';
	import type {FieldProps} from './field.js';

	export interface TextareaProps extends Omit<HTMLTextareaAttributes, 'value' | 'onchange' | keyof FieldProps>, FieldProps {
		/** Text. */
		value?: string | null;
		/** Called with the new text on blur. */
		onchange?: (value: string) => void;
		/** Directions the user can resize it in. */
		resize?: 'none' | 'vertical' | 'both';
	}
</script>

<script lang="ts">
	import {splitField} from './field.js';
	import Field from './Field.svelte';

	let {value = $bindable(), resize = 'none', onchange, ...props}: TextareaProps = $props();

	const {field, rest} = $derived(splitField(props));
</script>

<Field {...field}>
	{#snippet control(attributes)}
		<textarea {...rest} {...attributes} style:resize bind:value onchange={event => onchange?.(event.currentTarget.value)}></textarea>
	{/snippet}
</Field>
