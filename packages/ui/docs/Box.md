# Box

A plain `<div>` that takes margins, paddings and widths.

## Example

```svelte
<script lang="ts">
	import {Box} from '@viancorp/ui';
</script>

<Box mt="md" p="sm" width={240}>Blue Train</Box>
```

## Parameters

<!-- props: BoxProps -->

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

---

[All components](../README.md#components)
