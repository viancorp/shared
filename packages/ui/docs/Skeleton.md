# Skeleton

Placeholder while loading.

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

## Props

<!-- props: SkeletonProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visible` | `boolean` | `true` | Covers the content. |
| `width` | [`Length`](shared.md#size-and-length) | `'100%'` | Width. |
| `height` | [`Length`](shared.md#size-and-length) | `'auto'` | Height. |
| `ratio` | `number` \| `string` | | Aspect ratio, e.g. `3 / 2`. |
| `radius` | [`Length`](shared.md#size-and-length) | `'sm'` | Corner radius. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
