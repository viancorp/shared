# Text

Text with size, weight and colour.

## Example

```svelte
<script lang="ts">
	import {Text} from '@viancorp/ui';
</script>

<Text color="dimmed" size="sm">Recorded in Hackensack</Text>
<Text digits element="span" weight="semibold">1,204</Text>
```

## Props

<!-- props: TextProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `element` | `string` | `'div'` | HTML tag. |
| `size` | [`Length`](shared.md#size-and-length) | `'md'` | Font size. |
| `weight` | `'normal'` \| `'medium'` \| `'semibold'` \| `'bold'` \| `number` | `'normal'` | Font weight. |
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
