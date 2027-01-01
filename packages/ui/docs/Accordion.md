# Accordion

A line that opens to show more.

## Example

```svelte
<script lang="ts">
	import {Accordion} from '@viancorp/ui';
</script>

<Accordion>
	{#snippet control()}Who plays on it{/snippet}

	John Coltrane, Lee Morgan, Curtis Fuller
</Accordion>
```

## Parameters

<!-- props: AccordionProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'default'` \| `'filled'` | `'default'` | `filled` has a background while it is open, `default` a line below. |

| Snippet | Type | Default | What it does |
| --- | --- | --- | --- |
| `control` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | **required** | The line that is always there. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<details>`.

<!-- end -->

## Notes

- It is a `<details>`: `open` is its attribute, and can be bound.
- Several in a row are independent of one another.

---

[All components](../README.md#components)
