# Scrollable

A part of a page or a window that scrolls on its own.

## Example

```svelte
<script lang="ts">
	import {Scrollable, Text} from '@viancorp/ui';
</script>

<Scrollable height={300}>
	<Text>All that is higher than 300 pixels</Text>
</Scrollable>
```

## Parameters

<!-- props: ScrollableProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `noScrollbars` | `boolean` | `false` | Hides the scrollbars. It scrolls all the same. |
| `sideways` | `boolean` | `false` | What is wider can be moved sideways too, a `Table` with many columns for example. Otherwise it is cut off. |
| `toEdge` | `boolean` | `false` | Reaches to the sides of the page or window, and to its lower end if it is the last one there. What is in it stays in line with the rest. |
| `fills` | `boolean` | `false` | Takes the height that is left on a page, in a window of the whole screen or in a `Stack fits`. On a page it is where it was after Back and Forward, and the mouse wheel moves it also from the menu and the `TopBar`. |
| `height` | [`Length`](shared.md#sizes-and-lengths) \| `'auto'` | | How high it is. `auto` is as high as what is in it, for the last part of a `Stack fits`. |
| `atLeast` | `number` | | For the last part of a `Stack fits`: as high as what is in it, but when there is no room it gives way before the others, down to so many pixels. What one sees in it stays where it is on the screen. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- It has a `height`, or it `fills`. Then it takes what the others in its column leave. Such a column is a page, a window of the whole screen, or a [Stack](Stack.md) that `fits`. It has to stand right in it, not in a
  `<div>`: while an app is written it throws an error that says so.
- `toEdge` puts its scrollbar at the edge of the screen or window. What is in it stays in line with the rest.
- `height="auto" atLeast={200}` is for the last one in a `Stack fits`: a button in it that adds a line above can be clicked again and again, because what one sees stays under the mouse.
- On a page a list that fills does what the page did when it scrolled. After Back, Forward and a reload it is where it was, as soon as its rows are there (in browsers with the Navigation API). The mouse wheel moves it from
  the menu and the [TopBar](TopBar.md), too. With two lists it is the one in the column under the mouse.
- On a page a list that fills gets no lower than `--ui-list-least`, 120 pixels. Then the page scrolls too.
- A `TopBar` in it stays at its top, and so do the titles of a [Table](Table.md).
- Where it goes on a page: [Layout](layout.md).

---

[All components](../README.md#components)
