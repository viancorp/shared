<!-- A row of choices with one label for all of them. Not exported. -->
<script lang="ts" module>
	import type {BoxProps, Length, Size} from '../style.js';

	/** What RadioGroup and ChipGroup have in common */
	export interface ChoicesProps extends Omit<BoxProps, 'onchange' | 'children' | 'color'> {
		label?: string;
		size?: Size;
		/** Between the choices */
		spacing?: Length;
		disabled?: boolean;
	}
</script>

<script lang="ts">
	import Group from '../layout/Group.svelte';
	import {length, styles, takeSpacing} from '../style.js';

	let {label, size = 'sm', spacing, class: className, style, children, ...props}: Omit<ChoicesProps, 'disabled'> & Pick<BoxProps, 'children'> = $props();

	const labelID = $props.id();

	const box = $derived(takeSpacing(props));
</script>

<div aria-labelledby={label ? labelID : undefined} {...box.rest} class={['choices', className]} style={styles(box.spacing, style)}>
	{#if label}
		<div class="label" id={labelID} style:font-size={length(size, 'font-size')}>{label}</div>
	{/if}

	<Group {spacing}>
		{@render children?.()}
	</Group>
</div>

<style>
	.choices {
		color: var(--ui-text);
		font-family: var(--ui-font);
		line-height: 1.5;
	}

	.label {
		margin-bottom: 4px;
		font-weight: 500;
	}
</style>
