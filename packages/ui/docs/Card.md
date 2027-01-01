# Card

A ground with round corners for things that belong together.

## Example

```svelte
<script lang="ts">
	import {Badge, Card, Image, Text} from '@viancorp/ui';
</script>

<Card>
	<Card.Section><Image alt="" ratio="2 / 1" src="/covers/blue-train.webp"/></Card.Section>

	<Card.Title mt="md">Blue Train {#snippet end()}<Badge>New</Badge>{/snippet}</Card.Title>

	<Text>John Coltrane</Text>
</Card>
```

## Parameters

<!-- props: CardProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `p` | [`Length`](shared.md#sizes-and-lengths) | `'md'` | The room around what is in it. A `Card.Section` reaches over it. |
| `withBorder` | `boolean` | `false` | A line around it. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Card.Title

The first line of a card. It is as high without a [Badge](Badge.md) at its `end`, so nothing below it moves when one comes.

<!-- props: CardTitleProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `order` | `1` \| `2` \| `3` \| `4` \| `5` \| `6` | `4` | Level of the heading, 1 to 6. It sets the size too. |
| `size` | [`Length`](shared.md#sizes-and-lengths) | | Of its letters. |
| `weight` | `'normal'` \| `'medium'` \| `'semibold'` \| `'bold'` \| `number` | | How bold it is. |
| `color` | `'dimmed'` \| `'strong'` \| [`Color`](shared.md#colours) | | `strong` stands out, `dimmed` steps back. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `end` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | At the right end. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Card.Section

A part that reaches to the edges of the card, for a picture for example.

<!-- props: CardSectionProps -->

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- A card that opens something is a [ListCard](ListCard.md). A ground without these parts is a [Paper](Paper.md).

---

[All components](../README.md#components)
