<!-- The numbers of one point, beside it. Not exported. -->
<script lang="ts">
	import {type Band, getBoxLeft} from './scale.js';

	interface Props {
		title: string;
		note?: string;
		rows: {name: string, value: string, color?: string}[];
		band: Band;
		/** Of the chart, which it does not leave */
		width: number;
	}

	let {title, note, rows, band, width}: Props = $props();

	let ownWidth = $state(0);
</script>

<!-- The text of the slider says the same. -->
<div aria-hidden="true" bind:offsetWidth={ownWidth} class="box" style="left:{getBoxLeft(band, ownWidth, width)}px">
	<div class="title">{title}</div>

	{#if note}
		<div class="note">{note}</div>
	{/if}

	<table>
		<tbody>
			{#each rows as {name, value, color} (name)}
				<tr>
					<td>
						{#if color}
							<span class="key" style="background-color:{color}"></span>
						{/if}
					</td>
					<td>{name}</td>
					<td class="value">{value}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.box {
		position: absolute;
		z-index: 1;
		top: 8px;
		width: max-content;
		max-width: 100%;
		box-sizing: border-box;
		padding: 10px 12px;
		border: 1px solid var(--ui-border);
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-field);
		box-shadow: var(--ui-shadow);
		color: var(--ui-text);
		font-size: var(--ui-font-size-sm);
		pointer-events: none;
	}

	.title {
		margin-bottom: 6px;
		color: var(--ui-text-strong);
		font-weight: 600;
	}

	.note {
		margin-bottom: 6px;
		color: var(--ui-text-dimmed);
	}

	table {
		border-collapse: collapse;
	}

	td {
		padding: 2px 0;
	}

	.key {
		display: block;
		width: 10px;
		height: 10px;
		margin-right: 8px;
		border-radius: var(--ui-radius-xs);
	}

	.value {
		padding-left: 20px;
		color: var(--ui-text-strong);
		font-variant-numeric: tabular-nums;
		font-weight: 600;
		text-align: right;
		white-space: nowrap;
	}
</style>
