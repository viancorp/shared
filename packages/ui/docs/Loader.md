# Loader

A ring that turns while something loads.

## Example

```svelte
<script lang="ts">
	import {Loader} from '@viancorp/ui';
</script>

<Loader centered/>
```

## Parameters

<!-- props: LoaderProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `size` | [`Size`](shared.md#sizes-and-lengths) \| `number` | `'md'` | A size, or pixels. |
| `color` | [`Color`](shared.md#colours) | `'accent'` | Of the ring. |
| `centered` | `boolean` | `false` | The only thing on a page: in the middle, as far down as a CenterTitle. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<svg>`.

<!-- end -->

## Notes

- `centered` is for a page with nothing else on it.
- A list that loads has [SkeletonRows](SkeletonRows.md), [SkeletonCards](SkeletonCards.md) or a [List](List.md) with `loading`. A [Button](Button.md) has its own ring.

---

[All components](../README.md#components)
