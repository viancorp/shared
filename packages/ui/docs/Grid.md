# Grid

Columns of different widths, on a grid of twelve.

## Example

```svelte
<script lang="ts">
	import {Grid, TextInput} from '@viancorp/ui';
</script>

<Grid>
	<Grid.Col span={8}><TextInput label="Title"/></Grid.Col>
	<Grid.Col span={4}><TextInput label="Year"/></Grid.Col>
</Grid>
```

## Parameters

<!-- props: GridProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `cols` | `number` | `12` | Into how many columns the width is divided. |
| `spacing` | [`Length`](shared.md#sizes-and-lengths) | `'md'` | Between columns and rows. The grid is wider than its parent by this much, so that the outer columns line up with it: `m={0}` stops that. |
| `align` | `string` | `'stretch'` | `flex-end` puts a button level with the fields beside it. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Grid.Col

One column.

<!-- props: GridColProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `span` | `number` \| `'auto'` | | How many of the grid's columns it takes. All of them if not given. `auto` takes what the others leave. |
| `width` | [`Length`](shared.md#sizes-and-lengths) | | As wide as that on every screen, in place of a `span`: a list beside something that takes the rest. `max-content` is as wide as what is in it. |
| `stays` | `boolean` | `false` | Stays in view while the others scroll. For what is not higher than the screen. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- `<Grid.Col width={340}>` is as wide on every screen, and `span="auto"` takes the rest.
- `align="flex-end"` puts a button level with the fields beside it.
- For columns that are all equally wide there is [SimpleGrid](SimpleGrid.md).

---

[All components](../README.md#components)
