# Legend

Says what the colours and signs of a page mean.

## Example

```svelte
<script lang="ts">
	import {Legend, Swatch} from '@viancorp/ui';
</script>

<Legend>
	<Legend.Item label="Confirmed"><Swatch color="green"/></Legend.Item>
	<Legend.Item label="Closed"><Swatch hatched/></Legend.Item>
</Legend>
```

## Parameters

<!-- props: LegendProps -->

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<ul>`.

<!-- end -->

## Legend.Item

One of them. Its sample is what is in it: a [Swatch](Swatch.md), an icon, a `MonthGrid.Item`.

<!-- props: LegendItemProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | **required** | What its sample means. The sample is what is in it: a `Swatch`, an icon, a `MonthGrid.Item`. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

Everything else goes to its `<li>`.

<!-- end -->

---

[All components](../README.md#components)
