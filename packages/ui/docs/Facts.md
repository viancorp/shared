# Facts

What is known about one thing: a line for each, with its name and its value.

## Example

```svelte
<script lang="ts">
	import {Facts} from '@viancorp/ui';
</script>

<Facts>
	<Facts.Item label="Artist">John Coltrane</Facts.Item>
	<Facts.Item label="Recorded">15 September 1957</Facts.Item>
</Facts>
```

## Parameters

<!-- props: FactsProps -->

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<dl>`.

<!-- end -->

## Facts.Item

One line. Its value is what is in it.

<!-- props: FactsItemProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | **required** | What it is. Its value is what is in it. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

Everything else goes to its `<div>`.

<!-- end -->

## Notes

- The names are as wide as the longest. A long value breaks.
- For many things there is a [Table](Table.md).

---

[All components](../README.md#components)
