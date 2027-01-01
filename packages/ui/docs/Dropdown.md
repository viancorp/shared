# Dropdown

A button that opens a small panel, for filters for example.

## Example

```svelte
<script lang="ts">
	import {Button, Checkbox, Dropdown} from '@viancorp/ui';

	let onlyLive = $state(false);
</script>

<Dropdown>
	{#snippet control(attributes)}<Button {...attributes} color="gray">Filters</Button>{/snippet}

	<Checkbox bind:checked={onlyLive} label="Only live recordings"/>
</Dropdown>
```

## Parameters

<!-- props: DropdownProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `at` | `HTMLElement` \| `null` | | What it stands beside while it is open: what was clicked, usually. It is closed while there is none. |
| `title` | `string` | | With `at`: says at its top what it is about. A line break is one. |
| `role` | `'dialog'` \| `'menu'` | `'dialog'` | `menu` is for `Menu`. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `control` | [`Snippet`](https://svelte.dev/docs/svelte/snippet)`<[DropdownControl]>` | The button, with the attributes it is given: `<Button {...attributes}>Filters</Button>`. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in the panel. |

| Event | Type | What it does |
| --- | --- | --- |
| `onclose` | `() => void` | With `at`: it wants to close, and the app takes `at` away. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- A choice in it does not close it. Escape does, a click beside it, and when the focus goes elsewhere or the button scrolls out of view.
- Without a `control` it stands beside the element it is given as `at`, as a [Menu](Menu.md#beside-an-element) does.
- For things to do there is [Menu](Menu.md).

---

[All components](../README.md#components)
