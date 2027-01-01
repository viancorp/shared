# Center

Puts what is in it in the middle of its width.

## Example

```svelte
<script lang="ts">
	import {Center, Text} from '@viancorp/ui';
</script>

<Center mt="xl"><Text>In the middle</Text></Center>
```

## Parameters

<!-- props: CenterProps -->

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- One line on an empty page is a [CenterTitle](CenterTitle.md).

---

[All components](../README.md#components)
