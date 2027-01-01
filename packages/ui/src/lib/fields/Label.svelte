<!-- The label above a field, and above anything that stands in one line with fields. Not exported. -->
<script lang="ts">
	import type {HTMLLabelAttributes} from 'svelte/elements';

	let {children, ...rest}: HTMLLabelAttributes = $props();
</script>

<label {...rest}>{@render children?.()}</label>

<style>
	label {
		display: inline-block;
		margin-bottom: 4px;
		color: var(--ui-text);
		font-size: var(--label, var(--ui-font-size-sm));
		font-weight: 500;
		overflow-wrap: anywhere;
		-webkit-tap-highlight-color: transparent;
	}

	/*
	 * In the first line of a page a label begins where a button does: what is above its letters would look like more room above the line than below it.
	 */
	:global(main[data-column] > :is([data-top-bar], :first-child:not(:last-child))) label { /* newer: without it there are 5 pixels more */
		display: block;
		width: fit-content;
		text-box: trim-start cap alphabetic;
	}
</style>
