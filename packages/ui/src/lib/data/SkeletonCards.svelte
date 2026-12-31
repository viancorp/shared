<!--
	`ListCard`s whose data is on its way: a name, a line below it and a few small tags. They stand where the cards will be, so nothing moves when the data
	comes. What is quick to load never shows them.
-->
<script lang="ts" module>
	export interface SkeletonCardsProps {
		cards?: number;
		/** How many buttons a card has at its right end */
		actions?: number;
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
	let {cards = 6, actions = 0}: SkeletonCardsProps = $props();
</script>

{#each {length: cards}, card (card)}
	{const {name, line, tags} = $derived(SHAPES[card % SHAPES.length])}

	<!-- They fade: how many there will be is not known. -->
	<div aria-hidden="true" class="card" style:opacity={1 - card / cards}>
		<div class="texts">
			<div class="name" style:width="{name}%"></div>
			<div class="line" style:width="{line}%"></div>
			<div class="tags">
				{#each tags as width, i (i)}<div style:width="{width}px"></div>{/each}
			</div>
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
