# Image

A picture that keeps its room while it loads.

## Example

```svelte
<script lang="ts">
	import {Image} from '@viancorp/ui';
</script>

<Image alt="Cover of Blue Train" radius="sm" ratio="1 / 1" src="/covers/blue-train.webp" width={120}/>
```

## Parameters

<!-- props: ImageProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `src` | `string` | | Its address. |
| `alt` | `string` | `''` | What is to be seen on it. Empty for one that says nothing. |
| `width` | [`Length`](shared.md#sizes-and-lengths) | `'100%'` | A size, pixels, or any CSS length. |
| `height` | [`Length`](shared.md#sizes-and-lengths) | `'auto'` | The same. |
| `ratio` | `number` \| `string` | | Its width to its height, `3 / 2`: it is as high before it is there, and cut to that. |
| `radius` | [`Length`](shared.md#sizes-and-lengths) | `0` | Of its corners. |

| Event | Type | What it does |
| --- | --- | --- |
| `onclick` | `(event: MouseEvent) => void` | Opens something: then it is a button, and its `alt` says what it does. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<img>`.

<!-- end -->

## Notes

- With an `onclick` it is a button, for the keyboard too. Its `alt` then says what it does.
- A picture with another shape than its `ratio` is cut.

---

[All components](../README.md#components)
