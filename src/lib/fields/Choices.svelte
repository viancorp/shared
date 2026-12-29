<!-- A row of choices with one label for all of them. Not exported. -->
<script lang="ts">
	import type {Snippet} from 'svelte';
	import Group from '../layout/Group.svelte';
	import {type Length, length, type SpacingProps, takeSpacing} from '../style.js';

	interface Props extends SpacingProps {
		role: 'group' | 'radiogroup';
		label?: string;
		fontSize: Length;
		spacing?: Length;
		children: Snippet;
	}

	let {role, label, fontSize, spacing = 'md', children, ...margins}: Props = $props();

	const labelID = $props.id();
</script>

<div class="choices" {role} aria-labelledby={label ? labelID : undefined} style={takeSpacing(margins).spacing}>
	{#if label}
		<div class="label" id={labelID} style:font-size={length(fontSize, 'font-size')}>{label}</div>
	{/if}

	<Group {spacing}>
		{@render children()}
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
