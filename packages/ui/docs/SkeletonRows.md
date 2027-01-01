# SkeletonRows

Stands in for the rows of a table while they load.

## Example

```svelte
<script lang="ts">
	import {SkeletonRows, Table} from '@viancorp/ui';

	let albums = $state<{title: string, year: number}[]>();
</script>

<Table>
	<thead><tr><th>Album</th><th data-number>Year</th></tr></thead>
	<tbody>
		{#if albums}
			{#each albums as {title, year} (title)}
				<tr><td>{title}</td><td data-number>{year}</td></tr>
			{/each}
		{:else}
			<SkeletonRows columns={['text', 'number']} rows={8}/>
		{/if}
	</tbody>
</Table>
```

## Parameters

<!-- props: SkeletonRowsProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `columns` | `SkeletonColumn[]` | **required** | What each column has in it: `text`, `number`, `box`, `picture`, or an empty text for one that is often empty. |
| `rows` | `number` | `12` | How many stand in. |
| `height` | `number` | `24` | Of what is in a cell, without its padding: as high as the controls of a row, or a line of text. |

<!-- end -->

## Notes

- It goes into the `<tbody>`: titles and columns are there from the start.
- For rows with controls `height` is that of the controls: 32, for example.
- What is quick to load never shows them. They fade towards the last one, because how many there will be is not known.

---

[All components](../README.md#components)
