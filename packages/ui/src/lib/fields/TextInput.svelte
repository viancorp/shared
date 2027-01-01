<script lang="ts" module>
	import type {HTMLInputAttributes} from 'svelte/elements';
	import type {FieldProps} from './field.js';

	export interface TextInputProps extends Omit<HTMLInputAttributes, 'value' | 'onchange' | 'size' | keyof FieldProps>, FieldProps {
		/** The text */
		value?: string | null;
		/** The new text, once, when the user has finished: Enter, or leaving the field. For every letter there is `oninput`. */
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
