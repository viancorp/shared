# Grid

Grid with columns of different widths.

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

## Props

<!-- props: GridProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cols` | `number` | `12` | Number of grid columns. |
| `spacing` | [`Length`](shared.md#size-and-length) | `'md'` | Gap between columns and rows. |
| `align` | `string` | `'stretch'` | Vertical alignment, as `align-items`. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

## Grid.Col

Column.

<!-- props: GridColProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `span` | `number` \| `'auto'` | | Number of grid columns. `auto`: remaining width. Default: full width. |
| `width` | [`Length`](shared.md#size-and-length) | | Fixed width, instead of `span`. |
| `stays` | `boolean` | `false` | Sticky while other columns scroll. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
