# Skeleton

Stands in for something that loads, or covers it meanwhile.

## Example

```svelte
<script lang="ts">
	import {Image, Skeleton} from '@viancorp/ui';

	let cover = $state<string>();
</script>

<Skeleton radius="md" ratio="1 / 1" visible={!cover} width={120}>
	<Image alt="Cover" src={cover}/>
</Skeleton>
```

## Parameters

<!-- props: SkeletonProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `visible` | `boolean` | `true` | Covers the content. When it is false only the content is there. |
| `width` | [`Length`](shared.md#sizes-and-lengths) | `'100%'` | A size, pixels, or any CSS length. |
| `height` | [`Length`](shared.md#sizes-and-lengths) | `'auto'` | The same. As high as what is in it if not given. |
| `ratio` | `number` \| `string` | | Its width to its height, `3 / 2`, in place of a `height`. |
| `radius` | [`Length`](shared.md#sizes-and-lengths) | `'sm'` | Of its corners. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- Around its content it is as large as that.
- Nobody can use what it covers.
- For rows of a table there is [SkeletonRows](SkeletonRows.md), for cards [SkeletonCards](SkeletonCards.md).

---

[All components](../README.md#components)
