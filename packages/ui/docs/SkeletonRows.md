# SkeletonRows

Placeholder for table rows.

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

## Props

<!-- props: SkeletonRowsProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `SkeletonColumn[]` | **required** | Content of each column: `text`, `number`, `box`, `picture` or an empty string. |
| `rows` | `number` | `12` | Number of rows. |
| `height` | `number` | `24` | Content height in pixels, without padding. |

<!-- end -->

## Notes

- Use inside `<tbody>`.

---

[All components](../README.md#components)
