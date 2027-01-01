# Title

A heading.

## Example

```svelte
<script lang="ts">
	import {Title} from '@viancorp/ui';
</script>

<Title order={3}>Albums</Title>
```

## Parameters

<!-- props: TitleProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `order` | `1` \| `2` \| `3` \| `4` \| `5` \| `6` | `1` | Level of the heading, 1 to 6. It sets the size too. |
| `size` | [`Length`](shared.md#sizes-and-lengths) | | Of its letters. |
| `weight` | `'normal'` \| `'medium'` \| `'semibold'` \| `'bold'` \| `number` | | How bold it is. |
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

- The sizes are 34, 26, 22, 18, 16 and 14 pixels, from `order` 1 to 6. `size` sets another one and leaves the level as it is.
- Without a `weight` and a `color` it has `--ui-title-weight` and `--ui-title`.

---

[All components](../README.md#components)
