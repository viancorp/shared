# Title

Heading.

## Example

```svelte
<script lang="ts">
	import {Title} from '@viancorp/ui';
</script>

<Title order={3}>Albums</Title>
```

## Props

<!-- props: TitleProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `order` | `1` \| `2` \| `3` \| `4` \| `5` \| `6` | `1` | Heading level. Sets the font size. |
| `size` | [`Length`](shared.md#size-and-length) | | Font size. |
| `weight` | `'normal'` \| `'medium'` \| `'semibold'` \| `'bold'` \| `number` | | Font weight. |
| `color` | `'dimmed'` \| `'strong'` \| [`Color`](shared.md#color) | | Text colour. |
| `align` | `'left'` \| `'center'` \| `'right'` | `'left'` | Text alignment. |
| `noWrap` | `boolean` | `false` | Disables wrapping. |
| `digits` | `boolean` | `false` | Digits of equal width. |
| `lineHeight` | `number` | | Line height. Default: 1. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of the element.

<!-- end -->

---

[All components](../README.md#components)
