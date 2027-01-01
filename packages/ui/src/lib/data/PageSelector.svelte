<script lang="ts" module>
	import type {BoxProps} from '../style.js';

	export interface PageSelectorProps extends Omit<BoxProps, 'onchange' | 'children'> {
		/** The first is 0 */
		page: number;
		/** Above it, as above the fields beside it */
		label?: string;
		totalPages: number;
		onchange?: (page: number) => void;
	}
</script>

<script lang="ts">
	import ActionIcon from '../buttons/ActionIcon.svelte';
	import Label from '../fields/Label.svelte';
	import Icon from '../icons/Icon.svelte';
	import Box from '../layout/Box.svelte';
	import {Card} from '../layout/card.js';
	import Group from '../layout/Group.svelte';
	import {modals} from '../modals/modals.js';
	import {styles} from '../style.js';
	import {getTexts} from '../texts.svelte.js';

	let {page = $bindable(), totalPages, label, onchange, style, ...rest}: PageSelectorProps = $props();

	const uid = $props.id();
	const texts = $derived(getTexts());

	function go(to: number) {
		page = to;
		onchange?.(to);
	}

	async function ask() {
		const number = await modals.prompt(texts.page, {isNumber: true, min: 1, max: totalPages});

		if (number !== undefined) go(number - 1);
	}
</script>

{#snippet selector()}
	<Card p={0}>
		<Group noWrap spacing="xs">
			<ActionIcon disabled={page <= 0} label={texts.previousPage} onclick={() => go(page - 1)} variant="filled">
				<Icon name="minus"/>
			</ActionIcon>

			<button type="button" id={uid} aria-label="{texts.page} {page + 1}/{totalPages}" onclick={ask}>{page + 1}/{totalPages}</button>

			<ActionIcon disabled={page >= totalPages - 1} label={texts.nextPage} onclick={() => go(page + 1)} variant="filled">
				<Icon name="plus"/>
			</ActionIcon>
		</Group>
	</Card>
{/snippet}

{#if label}
	<!-- The line height of a field, so that the labels beside each other are equally high -->
	<Box {...rest} style={styles('line-height:1.5', style)}>
		<Label for={uid}>{label}</Label>
		<div class="line">{@render selector()}</div>
	</Box>
{:else}
	<Group align="end" {...rest} style={styles('height:100%', style)}>{@render selector()}</Group>
{/if}

<style>
	/* As high as the fields beside it */
	.line {
		display: flex;
		align-items: center;
		height: var(--ui-control-sm);
	}

	button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		align-self: stretch;
		padding: 0;
		border: 0;
		border-radius: var(--ui-radius-sm);
		background: none;
		color: inherit;
		cursor: pointer;
		font-family: var(--ui-font);
		font-variant-numeric: tabular-nums;
		line-height: 1;
		touch-action: manipulation;
	}

	button:focus-visible {
		outline: 2px solid var(--ui-focus);
	}
</style>
