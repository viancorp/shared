<!--
	`ListCard`s whose data is on its way: a name, a line below it and a few small tags, or the two alone beside a start. They stand where the cards will be, so nothing moves when the data
	comes. What is quick to load never shows them.
-->
<script lang="ts" module>
	export interface SkeletonCardsProps {
		/** How many stand in */
		cards?: number;
		/** How many buttons a card has at its right end */
		actions?: number;
		/** For low rows: cards with a `start` */
		low?: boolean;
	}

	/** Of the name and the line in percent, of the tags in pixels. Texts are not equally long: the same ones each time, neighbours differ. */
	const SHAPES = [
		{name: 46, line: 62, tags: [92, 78]},
		{name: 58, line: 40, tags: [84]},
		{name: 39, line: 66, tags: [84, 70, 78]},
		{name: 52, line: 48, tags: [78, 88]},
		{name: 44, line: 58, tags: [90]},
		{name: 60, line: 42, tags: [82, 96]},
	];
</script>

<script lang="ts">
	let {cards = 6, actions = 0, low = false}: SkeletonCardsProps = $props();
</script>

{#each {length: cards}, card (card)}
	{const {name, line, tags} = $derived(SHAPES[card % SHAPES.length])}

	<!-- They fade: how many there will be is not known. -->
	<div aria-hidden="true" class={['card', {low}]} style:opacity={1 - card / cards}>
		{#if low}<div class="start"></div>{/if}

		<div class="texts">
			<div class="name" style:width="{name}%"></div>
			<div class="line" style:width="{line}%"></div>

			{#if !low}
				<div class="tags">
					{#each tags as width, i (i)}<div style:width="{width}px"></div>{/each}
				</div>
			{/if}
		</div>

		{#if actions}
			<div class="actions">
				{#each {length: actions}, i (i)}<div></div>{/each}
			</div>
		{/if}
	</div>
{/each}

<style>
	.card {
		box-sizing: border-box;
		display: flex;
		gap: 12px;
		padding: 12px;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-surface);
		animation: appear .25s ease-out .2s backwards;
	}

	.texts {
		display: flex;
		flex: 1;
		flex-direction: column;
		min-width: 0;
	}

	.name,
	.line,
	.tags > *,
	.actions > * {
		background-color: var(--ui-skeleton);
		animation: breathe 1.8s ease-in-out infinite;
	}

	/* Each in the middle of the line of text it stands for */
	.name {
		height: 12px;
		margin: 3px 0;
		border-radius: 6px;
	}

	.line {
		height: 10px;
		margin: 13px 0;
		border-radius: 5px;
	}

	.tags {
		display: flex;
		gap: 8px;
		overflow: hidden;
	}

	.tags > * {
		flex: none;
		height: 26px;
		border-radius: var(--ui-radius-xs);
	}

	.actions {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 24px;
		padding-right: 2px;
	}

	.actions > * {
		width: 24px;
		height: 24px;
		border-radius: var(--ui-radius-xs);
	}

	/* As a low row: its start a little wider than high */
	.low {
		height: var(--ui-control-lg);
		padding: 0 12px 0 0;
		overflow: hidden;
		border-radius: var(--ui-radius-nested);
	}

	.start {
		flex: none;
		width: 64px;
		background-color: var(--ui-skeleton);
		opacity: .5;
	}

	.low .texts {
		justify-content: center;
		gap: 8px;
	}

	.low .name,
	.low .line {
		margin: 0;
	}

	.low .name {
		height: 10px;
	}

	.low .line {
		height: 8px;
	}

	.low .actions {
		flex-direction: row;
		align-items: center;
		gap: 20px;
		padding-right: 0;
	}

	@keyframes appear {
		from {
			opacity: 0;
		}
	}

	@keyframes breathe {
		50% {
			opacity: .45;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.name,
		.line,
		.tags > *,
		.actions > * {
			animation: none;
		}
	}
</style>
