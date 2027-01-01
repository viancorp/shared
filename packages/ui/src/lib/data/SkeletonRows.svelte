<!--
	Rows of a `Table` whose data is on its way, for its `tbody`: the columns and titles are there from the start, and nothing moves when the data comes.
	What is quick to load never shows them.
-->
<script lang="ts" module>
	/** What a column has in its cells. A picture is as wide as the column. '' is for one that is often empty. */
	export type SkeletonColumn = 'text' | 'number' | 'box' | 'picture' | '';

	export interface SkeletonRowsProps {
		/** What each column has in it: `text`, `number`, `box`, `picture`, or an empty text for one that is often empty */
		columns: SkeletonColumn[];
		/** How many stand in */
		rows?: number;
		/** Of what is in a cell, without its padding: as high as the controls of a row, or a line of text */
		height?: number;
	}

	/** Texts are not equally long. The same ones each time, neighbours differ. */
	const WIDTHS = [68, 46, 82, 57, 74, 39, 63];
</script>

<script lang="ts">
	let {columns, rows = 12, height = 24}: SkeletonRowsProps = $props();
</script>

{#each {length: rows}, row (row)}
	<!-- They fade: how many there will be is not known. -->
	<tr aria-hidden="true" class="loading" style:opacity={1 - row / rows}>
		{#each columns as column, i (i)}
			<td data-number={column === 'number' || undefined}>
				<div class="content" style:height="{height}px">
					{#if column}
						<div class={['shape', column]} style:width={column === 'box' || column === 'picture' ? undefined : `${WIDTHS[(row * 3 + i * 2) % WIDTHS.length]}%`}></div>
					{/if}
				</div>
			</td>
		{/each}
	</tr>
{/each}

<style>
	.loading {
		--ui-table-hover: transparent;
		animation: appear .25s ease-out .2s backwards;
	}

	.content {
		display: flex;
		align-items: center;
	}

	.shape {
		height: 10px;
		border-radius: 5px;
		background-color: var(--ui-skeleton);
		animation: breathe 1.8s ease-in-out infinite;
	}

	.number {
		margin-left: auto;
	}

	.box {
		width: 24px;
		height: 24px;
		border-radius: var(--ui-radius-sm);
	}

	.picture {
		width: 100%;
		height: 100%;
		border-radius: var(--ui-radius-sm);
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
		.shape {
			animation: none;
		}
	}
</style>
