# ActionBar

Bar at the bottom of the page for actions on a selection.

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

## Props

<!-- props: ActionBarProps -->

| Snippet | Type | Description |
| --- | --- | --- |
| `title` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Title. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

| Event | Type | Description |
| --- | --- | --- |
| `onclose` | `() => void` | Called on close. Shows a close button. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<section>`.

<!-- end -->

## Notes

- Render it in an `{#if}`, anywhere on the page.

---

[All components](../README.md#components)
