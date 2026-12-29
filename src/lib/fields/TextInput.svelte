<script lang="ts" module>
	import type {HTMLInputAttributes} from 'svelte/elements';
	import type {FieldProps} from './field.js';

	export interface TextInputProps extends Omit<HTMLInputAttributes, 'size' | keyof FieldProps>, FieldProps {}
</script>

<script lang="ts">
	import {splitField} from './field.js';
	import Field from './Field.svelte';

	let {value = $bindable(), ...props}: TextInputProps = $props();

	const {field, rest} = $derived(splitField(props));
</script>

<Field {...field}>
	{#snippet control(attributes)}
		<input {...rest} {...attributes} bind:value/>
	{/snippet}
</Field>
