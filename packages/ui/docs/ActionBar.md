# ActionBar

Comes up at the bottom of a page while there is something to do.

## Example

```svelte
<script lang="ts">
	import {ActionBar, Button, Title} from '@viancorp/ui';

	let chosen = $state<string[]>(['Blue Train']);
</script>

{#if chosen.length}
	<ActionBar onclose={() => chosen = []}>
		{#snippet title()}<Title order={4}>{chosen.length} albums</Title>{/snippet}

		<Button fullSize size="lg">Add to a list</Button>
	</ActionBar>
{/if}
```

## Parameters

<!-- props: ActionBarProps -->

| Snippet | Type | What it does |
| --- | --- | --- |
| `title` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | In one line with the cross: a `Title`, and what belongs beside it. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

| Event | Type | What it does |
| --- | --- | --- |
| `onclose` | `() => void` | With it there is a cross, and Escape closes too. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<section>`.

<!-- end -->

## Notes

- It stands in an `{#if}`, anywhere on the page.
- It lies over the page, above the [BottomMenu](BottomMenu.md), and moves nothing on it. The page can be scrolled further by as much, and notifications stand above it.
- In a window there is the [TopBar](TopBar.md) for that.
- A page on a PC may get a scrollbar with it: `--ui-page-scrollbar: stable` keeps the room for one.

---

[All components](../README.md#components)
