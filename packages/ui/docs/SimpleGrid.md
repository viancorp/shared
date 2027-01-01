# SimpleGrid

Grid with columns of equal width.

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

## Props

<!-- props: SimpleGridProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cols` | `number` | `1` | Number of columns. |
| `atLeast` | [`Length`](shared.md#size-and-length) | | Minimum column width, instead of `cols`. |
| `spacing` | [`Length`](shared.md#size-and-length) | `'md'` | Gap between columns and rows. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
