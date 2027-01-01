# Container

Keeps a page from getting wider than is good to read, in the middle of the screen.

## Example

```svelte
<script lang="ts">
	import {Container, Text} from '@viancorp/ui';
</script>

<Container size="sm"><Text>No wider than 720 pixels</Text></Container>
```

## Parameters

<!-- props: ContainerProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | [`Size`](shared.md#sizes-and-lengths) \| `number` | `'md'` | Widest its contents get: a size, or pixels. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- The sizes are 540, 720, 960, 1140 and 1320 pixels, from `xs` to `xl`, without the padding at the sides.

---

[All components](../README.md#components)
