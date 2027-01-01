# Card

Container with background, title and sections.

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

## Props

<!-- props: CardProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `p` | [`Length`](shared.md#size-and-length) | `'md'` | Padding. |
| `withBorder` | `boolean` | `false` | Border. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

## Card.Title

Title row.

<!-- props: CardTitleProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `order` | `1` \| `2` \| `3` \| `4` \| `5` \| `6` | `4` | Heading level. Sets the font size. |
| `size` | [`Length`](shared.md#size-and-length) | | Font size. |
| `weight` | `'normal'` \| `'medium'` \| `'semibold'` \| `'bold'` \| `number` | | Font weight. |
| `color` | `'dimmed'` \| `'strong'` \| [`Color`](shared.md#color) | | Text colour. |

| Snippet | Type | Description |
| --- | --- | --- |
| `end` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content at the right end. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

## Card.Section

Full-width section without padding.

<!-- props: CardSectionProps -->

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
