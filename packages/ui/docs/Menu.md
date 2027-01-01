# Menu

A button that opens a list of things to do.

## Example

```svelte
<script lang="ts">
	import {Button, Menu} from '@viancorp/ui';
</script>

<Menu>
	{#snippet control(attributes)}<Button {...attributes}>Export</Button>{/snippet}

	<Menu.Item onclick={() => console.log('all')}>All albums</Menu.Item>
	<Menu.Item onclick={() => console.log('one')}>Only this one</Menu.Item>
</Menu>
```

## Parameters

<!-- props: MenuProps -->

| Parameter | Type | What it does |
| --- | --- | --- |
| `at` | `HTMLElement` \| `null` | What it stands beside while it is open: what was clicked, usually. It is closed while there is none. |
| `title` | `string` | With `at`: says at its top what it is about. A line break is one. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `control` | [`Snippet`](https://svelte.dev/docs/svelte/snippet)`<[DropdownControl]>` | The button, with the attributes it is given: `<Button {...attributes}>Filters</Button>`. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in the panel. |

| Event | Type | What it does |
| --- | --- | --- |
| `onclose` | `() => void` | With `at`: it wants to close, and the app takes `at` away. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Menu.Item

One thing to do. The menu closes with it.

<!-- props: MenuItemProps -->

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<button>`.

<!-- end -->

## Beside an element

Without a button of its own a menu stands beside any element, for as long as it is given one as `at`: a day of a [MonthGrid](MonthGrid.md), for example. It takes a `title` and an `onclose`, and no `control`.

```svelte
<script lang="ts">
	let adding = $state.raw<{element: HTMLElement, date: Date}>();
</script>

<MonthGrid adds bind:month onselect={(date, element) => adding = {element, date}}/>

<Menu at={adding?.element} onclose={() => adding = undefined} title="Add a concert">
	{#each bands as band (band.id)}
		<Menu.Item onclick={() => add(band, adding!.date)}>{band.name}</Menu.Item>
	{/each}
</Menu>
```

`onclose` comes after the `onclick` of an entry, so that one still knows what was open. A click beside such a menu closes it and does nothing else.

## Notes

- It closes with Escape, which leaves a window around it open, with a click beside it, and when the button scrolls out of view.
- The arrows, Home and End go through the entries. None has the focus when it opens, so the Enter of a scanner chooses nothing.
- It stays on the screen, and a list or window that scrolls does not cut it off.
- With fields in it, filters for example, it is a [Dropdown](Dropdown.md).

---

[All components](../README.md#components)
