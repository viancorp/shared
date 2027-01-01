# PageSelector

The page of a long list, with arrows to the one before and the next.

## Example

```svelte
<script lang="ts">
	import {PageSelector} from '@viancorp/ui';

	let page = $state(0);
</script>

<PageSelector bind:page label="Page" totalPages={12}/>
```

## Parameters

<!-- props: PageSelectorProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `page` | `number` | **required** | The first is 0. Also `bind:page`. |
| `totalPages` | `number` | **required** | How many there are. With 0 it says 1/1. |
| `label` | `string` | | Above it, as above the fields beside it. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(page: number) => void` | The new page, counted from 0. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- The first page is 0.
- A click on the number asks for a page.
- Beside fields it takes a `label` like them, and is then as high as they are.

---

[All components](../README.md#components)
