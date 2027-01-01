# Layout

An app says what a page has: a title, buttons, a list. The library knows where that goes. An app needs no `calc()`, negative margin, `position: sticky`, `z-index` or `100vh`.

[AppFrame](AppFrame.md) is the main menu and the page beside it, once, in the root layout.

What stands right on a page or in a window, one below the other, has `--ui-gap` between it, 16 pixels: a [Grid](Grid.md) of fields, a [Group](Group.md) of buttons, a title, an [Alert](Alert.md), a list. So has a `Stack fits`.
It needs no `mt`, `mb` or `spacing`: on a page that would be added.

## What stays in view

A page needs nothing else: it scrolls as a whole. These are for what should stay in view:

| On this page or in this window | write |
| --- | --- |
| A title or buttons stay at the top | `<TopBar>` as the first thing |
| **Page**, only the list scrolls | `<TopBar>...</TopBar> <Scrollable fills toEdge>...</Scrollable>`, one after the other, right on the page |
| **Window of the whole screen**, only the list scrolls | the same |
| **Smaller window**, only the list scrolls | `<Stack fits> <TopBar>...</TopBar> <Scrollable fills>...</Scrollable> </Stack>`. The window is as high as its contents, and at most as high as the screen |
| **Window at the bottom of a phone** | nothing: it is as high as its contents, and scrolls as a whole. What is written for a smaller window is right there too |
| **Columns, each with its list** | a `<Stack fits>` in each `Grid.Col`, with everything of that column in it. A `TopBar` over all columns stands before the `Grid` |
| **Two lists one above the other**, both in view | a `<Stack fits>`, in it a `Scrollable fills`, and as the last one a `Scrollable height="auto" atLeast={200}` |
| A column of the same width on every screen | `<Grid.Col width={340}>`, and `span="auto"` for the one that takes the rest |
| A column that stays while the others scroll | `<Grid.Col stays>`, if it is not higher than the screen |
| Something to save, or to do with what was chosen | `{#if hasChanged}<ActionBar>...</ActionBar>{/if}`, anywhere on the page |
| One line on an empty page | `<CenterTitle>` |
| Nothing but a spinner | `<Loader centered/>` |

```svelte
<TopBar>
	<Title order={3}>Albums</Title>

	{#snippet end()}<Button color="green">New</Button>{/snippet}
</TopBar>

{#if isOff}<Alert>The printer is off</Alert>{/if}

<Scrollable fills toEdge>
	<Table>...</Table>
</Scrollable>
```

More about each: [TopBar](TopBar.md), [Scrollable](Scrollable.md), [Stack](Stack.md), [Grid](Grid.md), [ActionBar](ActionBar.md).

## Another ground

A part with another ground than the page says so once, `style="--ui-ground: ..."`. A `TopBar` in it and the columns that stay in a [Table](Table.md) have it, too.

## PC and phone

An app for both asks [`onPhone.current`](functions.md#onphone) which menu it needs: a [SideMenu](SideMenu.md) or a [BottomMenu](BottomMenu.md). What is side by side on a PC and below one another on a phone does the same.

---

[All components](../README.md#components)
