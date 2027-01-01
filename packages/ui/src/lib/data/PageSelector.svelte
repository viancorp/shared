<script lang="ts" module>
	import type {BoxProps} from '../style.js';

	export interface PageSelectorProps extends Omit<BoxProps, 'onchange' | 'children'> {
		/** The first is 0 */
		page: number;
		/** Above it, as above the fields beside it */
		label?: string;
		/** How many there are. With 0 it says 1/1. */
		totalPages: number;
		/** The new page, counted from 0 */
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

	/** Without any results there is still the page that says so. */
	const last = $derived(Math.max(totalPages, 1));

	function go(to: number) {
		page = to;
		onchange?.(to);
	}

	async function ask() {
		const number = await modals.prompt(texts.page, {isNumber: true, min: 1, max: last});

		if (number !== undefined) go(number - 1);
	}
</script>

{#snippet selector()}
	<!-- What its buttons have around them is not cut off: the ring of the focus, the room for a finger. -->
	<Card p={0} style="overflow:visible">
		<Group noWrap spacing={0}>
			<ActionIcon disabled={page <= 0} label={texts.previousPage} onclick={() => go(page - 1)} variant="filled">
				<Icon name="minus"/>
			</ActionIcon>

			<!-- As wide on every page: the buttons stay where they are. -->
			<button
				type="button"
				id={uid}
				aria-label="{texts.page} {page + 1}/{last}"
				onclick={ask}
				style:min-width="calc({2 * String(last).length + 1}ch + 20px)"
			>
				{page + 1}/{last}
			</button>

			<ActionIcon disabled={page >= last - 1} label={texts.nextPage} onclick={() => go(page + 1)} variant="filled">
				<Icon name="plus"/>
			</ActionIcon>
		</Group>
	</Card>
{/snippet}

<!-- It never gets narrower than its buttons: what is beside it gives way. -->
{#if label}
	<!-- The letters and the line height of a field, so that the labels beside each other are equally high -->
	<Box {...rest} minWidth="max-content" style={styles('font-family:var(--ui-font)', 'line-height:1.5', style)}>
		<Label for={uid}>{label}</Label>
		<div class="line">{@render selector()}</div>
	</Box>
{:else}
	<Group align="end" minWidth="max-content" {...rest} style={styles('height:100%', style)}>{@render selector()}</Group>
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
		position: relative;
		padding: 0 10px;
		border: 0;
		border-radius: var(--ui-radius-sm);
		background: none;
		color: inherit;
		cursor: pointer;
		font-family: var(--ui-font);
		font-variant-numeric: tabular-nums;
		line-height: 1;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	button:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 2px;
	}

	@media (hover: hover) {
		button:hover {
			background-color: var(--ui-hover);
		}
	}

	/* Fingers need 44px. The look stays. */
	@media (pointer: coarse) {
		button::after {
			content: '';
			position: absolute;
			top: 50%;
			right: 0;
			left: 0;
			height: 44px;
			transform: translateY(-50%);
		}
	}
</style>
