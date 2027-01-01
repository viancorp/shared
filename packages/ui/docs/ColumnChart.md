# ColumnChart

Numbers over time as columns, with areas and lines to compare them with.

## Example

```svelte
<script lang="ts">
	import {ColumnChart} from '@viancorp/ui';
</script>

<ColumnChart
	label="Songs a day"
	points={[{label: 'Monday 3 August', tick: 'Mon'}, {label: 'Tuesday 4 August', tick: 'Tue', note: 'Concert'}]}
	series={[{name: 'This week', values: [12, 18]}, {name: 'Last week', values: [9, null], kind: 'area'}]}
/>
```

## Parameters

<!-- props: ColumnChartProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | **required** | What it shows, for screen readers. |
| `points` | [`ColumnChartPoint`](#columnchartpoint)`[]` | **required** | One for each column, from left to right. |
| `series` | [`ColumnChartSeries`](#columnchartseries)`[]` | **required** | What is shown: one on top of the other, the first at the bottom. |
| `format` | `(value: number) => string` | as the page's language does | How a number is written. |
| `height` | `number` | `260` | Pixels, with everything. |
| `selected` | `number` | | Index of the point that stands out. |

| Event | Type | What it does |
| --- | --- | --- |
| `onselect` | `(index: number) => void` | Makes the points something to click, with their index. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

### ColumnChartPoint

<!-- type: ColumnChartPoint -->

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | **required** | Title of the box with its numbers: `Sat 15 August 2026`. |
| `tick` | `string` | | Below the axis. Where they have no room some are left out. |
| `note` | `string` | | Something to know about it, for the box. The column has a shade behind it. |

<!-- end -->

### ColumnChartSeries

<!-- type: ColumnChartSeries -->

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| `name` | `string` | **required** | In the legend, and in the box with the numbers. |
| `values` | `(number \| null)[]` | **required** | One for each point, `null` where there is none. |
| `kind` | `'column'` \| `'area'` \| `'line'` | | `column` if not given. An `area` lies behind the columns, to compare them with. A `line` is for what goes up and down, such as a stock. |
| `color` | [`Color`](shared.md#colours) | | From the variables `--ui-chart-...`, if not given. |

<!-- end -->

## Notes

- The box with the numbers comes with the mouse, and with the arrows, Home and End. For a screen reader the chart is a slider that says them.
- `null` is "not known": nothing is drawn, and the box has a dash.
- With `onselect` a click or Enter chooses a point.
- The colours are the variables `--ui-chart-...` of [theme.css](../src/lib/theme.css). More than two series on one another are hard to compare: use a [BarList](BarList.md) or two charts.
- It is drawn as SVG and HTML, without another library. Put it into a [ChartFrame](ChartFrame.md).

---

[All components](../README.md#components)
