# AppFrame

App layout: menu and page.

## Example

```svelte
<script lang="ts">
	import {AppFrame, Text} from '@viancorp/ui';
	import type {Snippet} from 'svelte';

	let {children}: {children: Snippet} = $props();
</script>

<AppFrame>
	{#snippet side()}<Text p="md">The menu</Text>{/snippet}

	{@render children()}
</AppFrame>

<style>
	:global(:root) {
		--ui-side-bar: 230px;
	}
</style>
```

## Props

<!-- props: AppFrameProps -->

| Snippet | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | **required** | Page. |
| `side` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | | Menu at the left. |
| `header` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | | Menu at the top. |
| `footer` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | | Menu at the bottom. |
| `banner` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | | Content above everything, including windows. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<main>`.

<!-- end -->

## Notes

- Use once, in the root layout.
- Set the menu size in CSS: `--ui-side-bar`, `--ui-top-bar` or `--ui-bottom-bar`.

---

[All components](../README.md#components)
