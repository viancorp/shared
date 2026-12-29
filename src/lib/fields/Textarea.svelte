<script lang="ts">
	import type {HTMLTextareaAttributes} from 'svelte/elements';
	import {type FieldProps, splitField} from './field.js';
	import Field from './Field.svelte';

	interface Props extends Omit<HTMLTextareaAttributes, keyof FieldProps>, FieldProps {
		/** Lets the user drag it larger */
		resize?: 'none' | 'vertical' | 'both';
	}

	let {value = $bindable(), resize = 'none', ...props}: Props = $props();

	const {field, rest} = $derived(splitField(props));
</script>

<Field {...field}>
	{#snippet control(attributes)}
		<textarea {...rest} {...attributes} style:resize bind:value></textarea>
	{/snippet}
</Field>
