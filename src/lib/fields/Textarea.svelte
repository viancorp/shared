<script lang="ts" module>
	import type {HTMLTextareaAttributes} from 'svelte/elements';
	import type {FieldProps} from './field.js';

	export interface TextareaProps extends Omit<HTMLTextareaAttributes, keyof FieldProps>, FieldProps {
		/** Lets the user drag it larger */
		resize?: 'none' | 'vertical' | 'both';
	}
</script>

<script lang="ts">
	import {splitField} from './field.js';
	import Field from './Field.svelte';

	let {value = $bindable(), resize = 'none', ...props}: TextareaProps = $props();

	const {field, rest} = $derived(splitField(props));
</script>

<Field {...field}>
	{#snippet control(attributes)}
		<textarea {...rest} {...attributes} style:resize bind:value></textarea>
	{/snippet}
</Field>
