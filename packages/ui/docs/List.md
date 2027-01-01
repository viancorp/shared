# List

A few lines below one another, with a rule between them.

## Example

```svelte
<script lang="ts">
	import {List, Text} from '@viancorp/ui';

	let albums = $state<{title: string, year: number}[]>();
</script>

<List loading={!albums && 4}>
	{#each albums as {title, year} (title)}
		<List.Item onclick={() => console.log(title)}>
			{title}

			{#snippet end()}<Text weight="bold">{year}</Text>{/snippet}
		</List.Item>
	{:else}
		<List.Item><Text color="dimmed">No albums</Text></List.Item>
	{/each}
</List>
```

## Parameters

<!-- props: ListProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `loading` | `number` \| `false` | `false` | What is in it is on its way. So many lines stand in for it. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<ul>`.

<!-- end -->

## List.Item

One line. With an `onclick` all of it is one button.

<!-- props: ListItemProps -->

| Snippet | Type | What it does |
| --- | --- | --- |
| `start` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Something small before the text: an icon, a colour. |
| `end` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | At the right end: a number, a `Badge`, an arrow. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

| Event | Type | What it does |
| --- | --- | --- |
| `onclick` | `(event: MouseEvent) => void` | Opens something: then all of it is one button. |

Everything else goes to its `<li>`.

<!-- end -->

## Notes

- It is for a card or a window. What has columns is a [Table](Table.md).
- What is quick to load never shows the lines that stand in.

---

[All components](../README.md#components)
