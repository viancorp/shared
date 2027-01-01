# TopBar

Stays in view at the top of a page or a window: a title, filters, buttons.

## Example

```svelte
<script lang="ts">
	import {Button, Title, TopBar} from '@viancorp/ui';
</script>

<TopBar>
	<Title order={3}>Albums</Title>

	{#snippet end()}<Button color="green">New</Button>{/snippet}
</TopBar>
```

## Parameters

<!-- props: TopBarProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `centered` | `boolean` | `false` | In the middle of the screen, whatever the cross takes. |
| `fills` | `boolean` | `false` | What is in it, a field to search for example, is as wide as `end` leaves room. All of it stays on one line. |
| `stacks` | `boolean` | `false` | On a phone `end` is a line of its own below the rest, and buttons and fields share the width. For buttons that say what they do. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `end` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | At the right end. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- It comes first on its page, in its window or in a [Scrollable](Scrollable.md), and reaches to the edges there. In a window it shares its line with the cross.
- It is as high as with a button from the start, so nothing moves when one comes. It wraps when it has to.
- It has its own room below it. What comes next needs no margin.
- What is to be as wide as the bar says `width="100%"`.
- On a screen where it would take more than a quarter of the height it scrolls away.

---

[All components](../README.md#components)
