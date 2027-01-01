# Text

A text in the sizes and colours of the theme.

## Example

```svelte
<script lang="ts">
	import {Text} from '@viancorp/ui';
</script>

<Text color="dimmed" size="sm">Recorded in Hackensack</Text>
<Text digits element="span" weight="semibold">1,204</Text>
```

## Parameters

<!-- props: TextProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `element` | `string` | `'div'` | Tag to draw it as. |
| `size` | [`Length`](shared.md#sizes-and-lengths) | `'md'` | Of its letters. |
| `weight` | `'normal'` \| `'medium'` \| `'semibold'` \| `'bold'` \| `number` | `'normal'` | How bold it is. |
| `color` | `'dimmed'` \| `'strong'` \| [`Color`](shared.md#colours) | | `strong` stands out, `dimmed` steps back. |
| `align` | `'left'` \| `'center'` \| `'right'` | `'left'` | In its width. |
| `noWrap` | `boolean` | `false` | On one line, also when there is too little room. |
| `digits` | `boolean` | `false` | All digits equally wide: for what is counted, or stands below one another. |
| `lineHeight` | `number` | | Of the size of its letters. 1 if not given. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its element.

<!-- end -->

## Notes

- It is a `<div>`. `element="span"` stands in a line, `element="p"` is a paragraph.
- A heading is a [Title](Title.md).

---

[All components](../README.md#components)
