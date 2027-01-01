# ChartFrame

Chart with a title and a table view.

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

## Props

<!-- props: ChartFrameProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | **required** | Title. |
| `table` | [`ChartTable`](#charttable) | **required** | Chart data for the table view. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<section>`.

<!-- end -->

### ChartTable

<!-- type: ChartTable -->

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `string[]` | **required** | Column titles. |
| `rows` | `string[][]` | **required** | Cells as text. The first cell names the row. |
| `footer` | `string[]` | | Total row. |

<!-- end -->

---

[All components](../README.md#components)
