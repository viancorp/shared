# Paper

A ground with round corners.

## Example

```svelte
<script lang="ts">
	import {Paper, Text} from '@viancorp/ui';
</script>

<Paper withBorder><Text>Blue Train</Text></Paper>
```

## Parameters

<!-- props: PaperProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `p` | [`Length`](shared.md#sizes-and-lengths) | `'md'` | The room around what is in it. |
| `withBorder` | `boolean` | `false` | A line around it. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- With a title, or parts that reach to its edges, it is a [Card](Card.md).

---

[All components](../README.md#components)
