# AppFrame

The main menu of an app, and the page beside it.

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

## Parameters

<!-- props: AppFrameProps -->

| Snippet | Type | Default | What it does |
| --- | --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | **required** | The page. |
| `side` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | | At the left, `--ui-side-bar` wide. |
| `header` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | | At the top, `--ui-top-bar` high. |
| `footer` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | | At the bottom, `--ui-bottom-bar` high: a `BottomMenu`. |
| `banner` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | | At the top edge over everything, windows too, for as long as there is something in it: a new version of the app, for example. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<main>`.

<!-- end -->

## Notes

- Once, in the root layout.
- The app says how large its menu is, in its CSS after `theme.css`: `--ui-side-bar`, `--ui-top-bar` or `--ui-bottom-bar`. The padding of the page is `--ui-page-padding`, 16 pixels.
- [SideMenu](SideMenu.md) goes into `side`, [BottomMenu](BottomMenu.md) into `footer`.
- How to lay out the page in it: [Layout](layout.md).

---

[All components](../README.md#components)
