# Stack

Things below one another.

## Example

```svelte
<script lang="ts">
	import {Stack, Text} from '@viancorp/ui';
</script>

<Stack spacing="xs">
	<Text>Blue Train</Text>
	<Text>Kind of Blue</Text>
</Stack>
```

## Parameters

<!-- props: StackProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `spacing` | [`Length`](shared.md#sizes-and-lengths) | `'md'` | Between what is in it. With `fits` it is the one of a page, where nobody says it. |
| `align` | `string` | `'stretch'` | How they stand from left to right, as `align-items`: `center`, for example. |
| `justify` | `string` | `'center'`, `'flex-start'` with `fits` | Where they stand when there is more height than they need, as `justify-content`. |
| `fits` | `boolean` | `false` | As high as there is room on the page or in the window of the whole screen, in a smaller window at most that. A `Scrollable fills` in it takes what the rest leaves. It has everything that is in its place in it, but for a `TopBar` above it. A window at the bottom of a phone is as high as what is in it, and scrolls as a whole. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- With `fits` it has everything that is on the page or in the window, without the [TopBar](TopBar.md) before it: nothing else may stand above or below it. If not, the console warns while an app is written.
  See [Layout](layout.md).
- Things side by side: [Group](Group.md).

---

[All components](../README.md#components)
