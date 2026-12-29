<script lang="ts">
	import type {HTMLInputAttributes} from 'svelte/elements';
	import {type FieldProps, splitField} from './field.js';
	import Field from './Field.svelte';

	interface Props extends Omit<HTMLInputAttributes, 'size' | keyof FieldProps>, FieldProps {}

	let {value = $bindable(), ...props}: Props = $props();

	const {field, rest} = $derived(splitField(props));
</script>

<Field {...field}>
	{#snippet control(attributes)}
		<input {...rest} {...attributes} bind:value/>
	{/snippet}
</Field>
