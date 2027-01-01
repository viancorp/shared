# SkeletonTable

Stands in for a whole table or list while it loads.

## Example

```svelte
<script lang="ts">
	import {SkeletonTable} from '@viancorp/ui';
</script>

<SkeletonTable rows={5}/>
```

## Parameters

<!-- props: SkeletonTableProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `rows` | `number` | `10` | How many stand in. |
| `visible` | `boolean` | `true` | Covers the content. When it is false only the content is there. |
| `width` | [`Length`](shared.md#sizes-and-lengths) | `'100%'` | A size, pixels, or any CSS length. |
| `height` | [`Length`](shared.md#sizes-and-lengths) | `40` | The same. As high as what is in it if not given. |
| `ratio` | `number` \| `string` | | Its width to its height, `3 / 2`, in place of a `height`. |
| `radius` | [`Length`](shared.md#sizes-and-lengths) | `'sm'` | Of its corners. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- What it takes goes to each of its rows, which are a [Skeleton](Skeleton.md).
- Where the titles and columns are known, [SkeletonRows](SkeletonRows.md) is better: nothing moves when the data comes.

---

[All components](../README.md#components)
