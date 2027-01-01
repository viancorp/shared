# PageSelector

Pagination.

## Example

```svelte
<script lang="ts">
	import {PageSelector} from '@viancorp/ui';

	let page = $state(0);
</script>

<PageSelector bind:page label="Page" totalPages={12}/>
```

## Props

<!-- props: PageSelectorProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `page` | `number` | **required** | Current page, starting at 0. Bindable. |
| `totalPages` | `number` | **required** | Number of pages. |
| `label` | `string` | | Label. |

| Event | Type | Description |
| --- | --- | --- |
| `onchange` | `(page: number) => void` | Called with the new page. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
