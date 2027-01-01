# SimpleGrid

Columns that are all equally wide.

## Example

```svelte
<script lang="ts">
	import {Paper, SimpleGrid} from '@viancorp/ui';
</script>

<SimpleGrid atLeast={200} spacing="sm">
	<Paper>Blue Train</Paper>
	<Paper>Kind of Blue</Paper>
	<Paper>Time Out</Paper>
</SimpleGrid>
```

## Parameters

<!-- props: SimpleGridProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `cols` | `number` | `1` | How many columns, all equally wide. |
| `atLeast` | [`Length`](shared.md#sizes-and-lengths) | | In place of `cols`: as many columns as fit, none of them narrower than that. |
| `spacing` | [`Length`](shared.md#sizes-and-lengths) | `'md'` | Between columns and rows. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- For columns of different widths there is [Grid](Grid.md).

---

[All components](../README.md#components)
