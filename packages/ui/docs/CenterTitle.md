# CenterTitle

The one line of an empty page.

## Example

```svelte
<script lang="ts">
	import {CenterTitle} from '@viancorp/ui';
</script>

<CenterTitle>No albums yet</CenterTitle>
```

## Parameters

<!-- props: CenterTitleProps -->

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- It stands where a [Loader](Loader.md) that is `centered` stood before.

---

[All components](../README.md#components)
