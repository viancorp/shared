# SkeletonTable

Placeholder for a table or list.

## Example

```svelte
<script lang="ts">
	import {SkeletonTable} from '@viancorp/ui';
</script>

<SkeletonTable rows={5}/>
```

## Props

<!-- props: SkeletonTableProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `number` | `10` | Number of rows. |
| `visible` | `boolean` | `true` | Covers the content. |
| `width` | [`Length`](shared.md#size-and-length) | `'100%'` | Width. |
| `height` | [`Length`](shared.md#size-and-length) | `40` | Height. |
| `ratio` | `number` \| `string` | | Aspect ratio, e.g. `3 / 2`. |
| `radius` | [`Length`](shared.md#size-and-length) | `'sm'` | Corner radius. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
