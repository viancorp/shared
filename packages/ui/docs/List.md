# List

List with dividers.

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

## Props

<!-- props: ListProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `loading` | `number` \| `false` | `false` | Number of placeholder lines while loading. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<ul>`.

<!-- end -->

## List.Item

Line.

<!-- props: ListItemProps -->

| Snippet | Type | Description |
| --- | --- | --- |
| `start` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content before the text. |
| `end` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content at the right end. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

| Event | Type | Description |
| --- | --- | --- |
| `onclick` | `(event: MouseEvent) => void` | Called on click. Renders the line as a button. |

Also: attributes of `<li>`.

<!-- end -->

---

[All components](../README.md#components)
