# ChartFrame

A chart under its title, with a button that shows its numbers as a table.

## Example

```svelte
<script lang="ts">
	import {ChartFrame, ColumnChart} from '@viancorp/ui';
</script>

<ChartFrame
	table={{columns: ['Day', 'Played'], rows: [['Monday', '12'], ['Tuesday', '18']], footer: ['Total', '30']}}
	title="Songs a day"
>
	<ColumnChart
		label="Songs a day"
		points={[{label: 'Monday', tick: 'Mon'}, {label: 'Tuesday', tick: 'Tue'}]}
		series={[{name: 'Played', values: [12, 18]}]}
	/>
</ChartFrame>
```

## Parameters

<!-- props: ChartFrameProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | **required** | The question that the chart answers. |
| `table` | [`ChartTable`](#charttable) | **required** | The same numbers, written as texts. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<section>`.

<!-- end -->

### ChartTable

<!-- type: ChartTable -->

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| `columns` | `string[]` | **required** | Titles of the columns. |
| `rows` | `string[][]` | **required** | The first cell names the row. |
| `footer` | `string[]` | | The sum, below the others. |

<!-- end -->

## Notes

- The table takes the place of the chart and is as large, so nothing moves.
- Every chart should have one: the table is where exact numbers are read, copied and heard.

---

[All components](../README.md#components)
