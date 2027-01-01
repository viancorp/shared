# ListCard

A card of a list that opens something: all of it is one button.

## Example

```svelte
<script lang="ts">
	import {ActionIcon, ListCard, Text, Title} from '@viancorp/ui';
	import CopyIcon from './CopyIcon.svelte';
</script>

<ListCard onclick={() => console.log('open')}>
	<Title order={4}>Blue Train</Title>
	<Text color="dimmed">John Coltrane</Text>

	{#snippet actions()}<ActionIcon label="Copy" size="lg"><CopyIcon/></ActionIcon>{/snippet}
</ListCard>
```

## Parameters

<!-- props: ListCardProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `p` | [`Length`](shared.md#sizes-and-lengths) | `'sm'` | The room around its text. |
| `startOpens` | `boolean` | `false` | The `start` is a part of the button: only a text, no button of its own. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `start` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | At the left end, as high as the card: a code, for example. A button in it fills it. The card is a low row then. |
| `actions` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | `ActionIcon`s, below one another, or side by side in a low row. A tap beside them does nothing. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

| Event | Type | What it does |
| --- | --- | --- |
| `onhold` | `() => void` | A finger that stays on it for half a second, anywhere but on the `actions`. Letting go does nothing more. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<button>`.

<!-- end -->

## A low row

With a `start` it is one line high, for a list of many: a code at its left end, its text, and the `actions` side by side.

```svelte
<ListCard onclick={open} style="--ui-card-color: teal; --ui-card-edge: orange">
	{#snippet start()}<EditableText onchange={setCode} value={code}>{code}</EditableText>{/snippet}

	{title}
</ListCard>
```

`--ui-card-color` is behind the `start`, and a shade of it behind the rest. `--ui-card-edge` is a line down its left end. With `startOpens` a tap on the `start` opens the card as well, for a code that is only a text.

## Notes

- What is in it can't be a button itself, but for what is in its `start`: a button there fills it.
- For names that stand in line below one another give what is in each `start` the same width.
- A state is a `style="background-color: ..."`.
- `onhold` is a finger that stays for half a second. Nobody sees that it is there: it should never be the only way.
- While they load there is [SkeletonCards](SkeletonCards.md).

---

[All components](../README.md#components)
