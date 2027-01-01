# @viancorp/ui

The Svelte 5 components of the staff apps. It knows nothing of shops, rentals or Firebase.

## Install

```
npm install @viancorp/ui
```

It is public on npmjs.com so that our own apps can install it anywhere. All rights reserved: there is no licence for others.

## Use

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
	import '@viancorp/ui/theme.css';
	import {AppFrame, Modals, Notifications, setTexts} from '@viancorp/ui';

	let {children} = $props();

	setTexts({yes: 'Si', no: 'No', cancel: 'Annulla'});
</script>

<Modals/>
<Notifications/>

<AppFrame>
	{#snippet side()}<MainMenu/>{/snippet}

	{@render children()}
</AppFrame>
```

The words are English until the app gives its own. `Texts` lists them all, and what `setTexts` leaves out stays English. Names of days and months, and how decimals are
written, follow the language of the page (`<html lang="it">`).

- **In the browser only.** Windows and notifications are kept once per page, not per user: don't show them while rendering on a server.
- **One copy per page.** With two copies of the package installed, two versions for example, what one opens the other does not show. The built app does not say
  so, and the dev server usually hides it: it bundles both beforehand as one. Where it does not, the console warns. `pnpm why -r @viancorp/ui` lists them. `svelte` is the only peer, so
  pnpm makes one copy of a version as long as the workspace has one of svelte.
- **In tests** `reset()` closes everything and brings the English words back.

`pnpm dev` shows every component in every state on http://127.0.0.1:3010, dark and light. The code of that page is in `src/example`.

## Rules for all components

- **Margins and paddings**: `m mx my mt mr mb ml`, `p px py pt pr pb pl`, each a size (`xs` to `xl`), a number of pixels or any CSS length.
- **Widths**: `width`, `minWidth`, `maxWidth`, a number of pixels or any CSS length, padding included. All components that are one box have these and the margins; `RowText`, `List.Item`, `Legend.Item` and
  `Facts.Item` are parts of something and have neither.
- **Everything the component does not know goes to its element**, with `class` and `style`. In fields `class` and `style` go to the frame or the label, and the rest (`autocomplete`,
  `aria-label`, `onclick`, `{@attach}`) to the real `<input>`, `<select>` or `<button>`. `SkeletonTable` passes its props to each row.
- **The width of a field** is that of its place, and that of a `DatePicker` what it writes. `width={220}` or `width="100%"` says another one.
- **Sizes** are `xs sm md lg xl` wherever there is a `size`. Button, ActionIcon, Loader, Container, Text and Title also take a number of pixels: `<Button size={50}>` for a till.
- **Icons** of `1em`, as those of Iconify, get their size from the `Button` or `ActionIcon` they stand in: 18 pixels in the usual ones. A `height` and `width` of their own stay, and an app's own `svg {...}` counts more.
- **Colours** are a name from the palette (`red`, `teal`, `accent` ...) or any CSS colour (`#8a5a2b`, `rgb(...)`, `Tomato`). Text on it stays readable in every variant. Only `var(...)` can't be
  worked out: it fills, with the page's own text colour. In `Text` and `Title` there are also `strong` and `dimmed`.
- **A value** is `value` (`checked`, `page`), and `onchange` gives the new one, not the browser's event.
- **Things to choose from** are `items`: `{value, label, disabled}`, or a value alone, which is its own label.
- **Types**: each component exports its props (`ButtonProps`, `NumberInputProps` ...) for wrappers.

### What `onchange` gives

| | |
|---|---|
| A text, once the user has finished | `TextInput`, `PasswordInput`, `Textarea`, `RowText` |
| `true` or `false` | `Checkbox` (`mark` for an icon in place of the tick), `Switch` |
| The value of one of the `items`, a text or a number | `NativeSelect`, `RadioGroup`, `SegmentedControl`; `ChipGroup` all chosen ones |
| A number | `NumberInput` (`null` when emptied, with `nullable`), `PageSelector` (the first page is 0) |
| A `Date` | `Calendar`, `DatePicker` (`null` when emptied, with `nullable`), `DateSwitch`. With `unit="month"` the first day of a month, as from `MonthGrid` |
| A text, or a number with `isNumber` | `EditableText` |

`Autocomplete` has `bind:value` and `onselect` instead, see below.

All but `EditableText` and `RowText` also have `bind:value` (`bind:checked`, `bind:page`, `bind:month`). All other events (`oninput`, `onblur`, `onkeydown` ...) are the browser's own.

**Refusing a change**: with `value={x} onchange={...}` a field shows the user's choice until `x` changes. If the app may say no, bind to a function. Then the field always shows `x`:
`<NativeSelect bind:value={() => status, askFirst} .../>`.

`NumberInput` speaks once, when the user has finished: Enter, leaving the field, or a step. Not if the number is as before. Point and comma both begin the decimals,
and 1.234,50 is 1234,50. An emptied
field gets its number back, unless it is `nullable`.

**A number is never made to fit.** An entry outside `min` and `max`, with more decimals than `precision` (none, if not given), or that is no number stays in the field, with the
reason below it, and `value` stays as it was. A button that saves asks `fieldsAreValid()` first: it says no and puts the cursor there. A `<form>` is not sent either. A `value` with
more decimals than `precision` is shown with all of them. `modals.prompt` and `EditableText` take the same `min`, `max`, `precision` and `nullable` with `isNumber`.

Phones show the keyboard with numbers, with a point where there is a `precision`. That one has no minus on an iPhone: with a `min` below 0 it is the one with letters.

`buttons="large"` is for the one number a page is about: it stands big between two wide buttons, and can be typed all the same.
A `Button` that saves is `loading` meanwhile: a ring takes the place of its text, and it stays as large as it is.

`EditableText` asks with a click. In a list full of them that happens by accident: `on="dblclick"`. Enter asks all the same.

`Autocomplete` is a text field with suggestions. Any other text is as good, and `bind:value` has every letter. `onselect` speaks only when one of the `items` was chosen: with
the mouse, with the arrows and Enter, or with Enter after typing all of it, as a scanner does. Enter never takes a suggestion that only looks like the text.
With `takesFirst` it does: the first one is marked from the start, and the suggestions keep the order of `items`. `onselect` also gets the event, which tells a click from Enter.
The field looks for what fits the text by itself, and shows ten at most. `items` may come later, or change while someone types.

```svelte
<Autocomplete bind:value={line.code} items={codes} label="Code" onselect={fillIn}/>
```

`OrderedList` draws its rows from a snippet. Each has two arrows, and its place as a number that can be changed, for a long way. It moves nothing itself: `onmove(from, to)` gives two
indexes, and the rows follow when the app changes `items`. A few quick clicks on an arrow all move the same row, although after the first one another row is under the finger.

```svelte
<OrderedList getKey={song => song.id} getLabel={song => song.title} items={songs} onmove={reorder}>
	{#snippet children(song)}{song.title}{/snippet}
</OrderedList>
```

In a table `RowPlace` is that number with its arrows, in a cell of each row, and `RowOrder` is what the rows have in common. `data-moved` marks the row that was moved last:

```svelte
<script lang="ts">
	const order = new RowOrder({getKeys: () => songs.map(({id}) => id), onmove: reorder});
</script>

<Table>
	<tbody>
		{#each songs as {id, title} (id)}
			<tr data-moved={order.isMoved(id)}>
				<td><RowPlace key={id} label={title} low {order}/></td>
				<td>{title}</td>
			</tr>
		{/each}
	</tbody>
</Table>
```

In every calendar the month and the year of the title open twelve months or years. Choosing one leads to its days, `onchange` speaks only for a day. Months and years outside `min` and `max`
can't be chosen. Escape goes back to the days first, then closes the window.

`marked` days have a yellow ground, `underlined` ones a line below. Both say something about a day, neither keeps it from being chosen.

`pickPeriod` takes the first day, then the last. An earlier day becomes the new first one, the same day twice is a period of one day. A calendar that stays on the page does the same with
`nextPeriod`:

```svelte
<Calendar onchange={date => period = nextPeriod(period, date)} range={period}/>
```

## Layout

An app says what a page has: a title, buttons, a list. The library knows where that goes. An app that needs a `calc()`, a negative margin, `position: sticky`, `z-index` or `100vh` for its layout misses a part
that belongs here.

**`AppFrame`** is the main menu and the page beside it, once, in the root layout. It takes `side`, `header` or `footer`, and `banner` for something over all of it, windows too. The app says how large its menu
is, in its CSS after `theme.css`: `:root { --ui-side-bar: 230px; }`, `--ui-top-bar` or `--ui-bottom-bar`. The padding of the page is `--ui-page-padding`, 16 pixels. What is not a prop goes to `<main>`.

What stands right on a page or in a window, one below the other, has `--ui-gap` between it, 16 pixels: a `Grid` of fields, a `Group` of buttons, a title, an `Alert`, a list. So has a `Stack fits`. An app writes
no `mt`, `mb` or `spacing` there: on a page and in a window of the whole screen it would be added. A `TopBar` has its own room below it in place of that, on a page the same 16 pixels. Labels of fields in
the first line of a page begin at the edge of its padding, so there is as much room above that line as below it. A `PageSelector` beside fields takes a `label` like them.

`SideMenu` goes into `side`, `BottomMenu` into `footer`. Both take the same `items`: `{value, label, count}`. A `count` says how much waits on a page, and moves nothing when it comes.

```svelte
<SideMenu {items} itemsAtEnd={[{value: 'out', label: 'Sign out'}]} onselect={open} value={page}>
	{#snippet header()}<Title order={3}>Songs</Title>{/snippet}
	{#snippet icon({value})}<Icon icon={icons[value]}/>{/snippet}
</SideMenu>
```

An app for both, the PC and the phone, asks `onPhone.current` which of the two it needs. What is beside one another on a PC and below one another on a phone does the same.

A page needs nothing else: it scrolls as a whole. These are for what should stay in view:

| On this page or in this window | write |
|---|---|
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
	<Title order={3}>Songs</Title>

	{#snippet end()}<Button color="green">New</Button>{/snippet}
</TopBar>

{#if isOff}<Alert mb="md">The printer is off</Alert>{/if}

<Scrollable fills toEdge>
	<Table>...</Table>
</Scrollable>
```

**`TopBar`** has in it what stands at the left, and as `end` what stands at the right. It reaches to the edges of its page or window, and wraps when it has to. In a window it shares its line with the cross. It
is as high as with a button from the start, so nothing moves when one comes. `centered` is for one thing in the middle of the screen. `fills` is for a field to search with: it is as wide as `end` leaves room. What is to be as wide as the bar says `width="100%"`. With `stacks` its `end` is a line of its own on a phone, and
the buttons and fields in it share the width. On a screen
where it would take more than a quarter of the height it scrolls away. On a phone 8 of the 16 pixels above it do.

**`ActionBar`** comes up at the bottom, above the `BottomMenu`, for as long as the app has it there. It lies over the page and moves nothing on it. The page can be scrolled further by as much, and messages stand above
it. `title` is one line with its cross: with an `onclose` there is one, and Escape closes too. In a window there is the `TopBar` for that. A page of a PC may get a scrollbar with it: `--ui-page-scrollbar: stable` keeps the room for one.

```svelte
{#if chosen.length}
	<ActionBar onclose={() => chosen = []}>
		{#snippet title()}<Title order={4}>{chosen.length} days</Title>{/snippet}

		<Button fullSize onclick={ask} size="lg">Ask for them</Button>
	</ActionBar>
{/if}
```

**`Scrollable`** is a part that scrolls on its own. It has a `height`, or it `fills`: then it takes what the others in its column leave. Such a column is a page, a window of the whole screen, or a `Stack fits`.
It has to stand right in it, not in a `div`: while an app is written it throws an error that says so.

- `toEdge` puts its scrollbar at the edge of the screen or window, and if it is the last thing there also its end. What is in it stays in line with the rest.
- `height="auto" atLeast={200}`, for the last one in a `Stack fits`: as high as its contents. When there is no room it gives way before the others, down to so many pixels. What one sees in it stays under the mouse
  meanwhile: a button that adds a line above can be clicked again and again. Without `atLeast` it does not give way.
- On a page a list that fills does what the page did when it scrolled. After Back and Forward, and when the page is loaded again, it is where it was, as soon as its rows are there (where the browser has the
  Navigation API). The mouse wheel moves it from the menu, the `TopBar` and anything else that does not scroll itself. With two lists it is the one that is alone in its part of the page: in the
  column under the mouse, and none from the menu.
- On a page a list that fills gets no lower than `--ui-list-least`, 120 pixels. Then the page scrolls too.
- It can have a `TopBar` of its own, and the titles of a `Table` stay at its top.

**`Stack fits`** is as high as the room of its page or window, without the `TopBar` before it. Nothing else may stand above or below it, all of that goes into it: if not, the console warns while an app is written.

A part with another ground than the page says so once, `style="--ui-ground: ..."`: a `TopBar` in it and the columns that stay in a `Table` have it, too.

All of it in one app: http://127.0.0.1:3010/places, its code is in `src/example/places`.

## Tables

`Table` takes ordinary `thead`, `tbody`, `tr`, `th` and `td`. Its titles stay in view, below a `TopBar` if there is one. Attributes say what a row or a cell is:

| | |
|---|---|
| `<td data-number>`, and its `<th>` | Numbers: at the right, on one line |
| `<tr data-opens>` | A click opens something. The row answers more clearly to the mouse, and also when a button in it has the focus of the keyboard. The click itself, and a button for the keyboard, are up to the app |
| `<tr data-strong>`, `<td data-strong>` | Its text stands out: a name, a total |
| `<tr data-faded>` | All of it steps back: what is hidden, or over |
| `<tr data-chosen={id === chosen}>` | The one that is open beside the table, or about to be changed |
| `<tr data-fields>` | Its values are changed where they stand, see below |
| `<td data-stays>`, and its `<th>` | Stays at the left when the table is moved sideways, see below |
| `<td data-stays="tick">`, and its `<th>` | The same for a first column with nothing but a box to tick. The next one with `data-stays` stays beside it |
| `<tfoot data-stays>` | Totals that stay in view while the rows pass, at the end of the list or the page. In a page with an `ActionBar` that lies over them |
| `<td colspan={4} data-empty>` | "No orders", when there is nothing to show |

A row or a cell has the `background-color` the app gives it, also under the mouse. A row in `<tfoot>` is the total.

`<tr data-fields>` is a row whose values are changed where they stand. Its fields look like texts, in line with the titles, and show their frames when the mouse is on the row. Enter ends an
entry, Escape takes it back. Any field can be in it, without a `label` but with an `aria-label`. `RowText` is a text on as many lines as it takes, and for numbers there is `format`:

```svelte
<tr data-fields>
	<td><RowText aria-label="Name" onchange={name => save({name})} value={bike.name}/></td>
	<td data-number><NumberInput aria-label="Price" buttons="none" format={prettyPrice} onchange={price => save({price})} value={bike.price}/></td>
</tr>
```

With `isCode` a scanner may type the text: the first click chooses all of it, so that the next code takes its place.

While the promise of `onchange` is not over, `RowText` shows the new text, then `value`. So the app can ask or refuse. Where columns are narrow, `--ui-row-field-space` is the room between a
text and its frame.

`data-fields` is not only for a `<tr>`. A row can be any element, with columns of the app's own.

| In such a row | |
|---|---|
| `<button data-field>` | An app's own element stands like a field: its text in line with the others, its ground around it, as high as they are. The colours are the app's |
| `<div data-field="group">` | The fields in it are one frame: a day and its hour, side by side or one below the other |
| `--ui-row-field-rest` | The ground of fields while the mouse is elsewhere. On a cell it lights it up, under the mouse as well: `<td style="--ui-row-field-rest: var(--ui-yellow-4); color: ...">` |
| `--ui-row-field-line` | Their frame meanwhile |
| `--ui-row-field-arrows` | `flex`: the arrows of a choice or a number are there meanwhile, too |

A field that is `disabled` stays a text under the mouse. `data-fields="shown"` is a row whose fields always show, for example one above the titles that changes all rows. There a `disabled` one looks as anywhere else.

A table that is too wide goes into a `Scrollable` that is `sideways`. Then it moves sideways below its titles, and the columns with `data-stays` stay.

`<Table dense>` is a sheet with many cells, a line for each day for example: its rows are as high as the fields in them, and a rule parts the columns.

Columns are as wide as what is in them, and move when that changes. In a list that is filled again and again `columns` gives them a width, all of them from the first on: pixels, `'30%'`,
`'auto'` for what the others leave, or `{atLeast: 120}` for that but never less. Then the table gets wider than its place, for a `Scrollable sideways`:
`<Table columns={[110, ...people.map(() => ({atLeast: 120}))]}>`. `<thead>` and `<tbody>` have to be written out, the browser adds them otherwise and Svelte does not find its rows.

While the data is on its way `SkeletonRows` stands in the `<tbody>`, so titles and columns are there from the start. It says what each column has, and how high the content of a row is, for
rows with controls. Nothing shows in the first moments, and the rows fade towards the last one: how many there will be is not known.

```svelte
<tbody>
	{#if bikes}
		{#each bikes as bike (bike.id)} ... {/each}
	{:else}
		<SkeletonRows columns={['text', 'box', 'number', '']} height={32}/>
	{/if}
</tbody>
```

## Lists

A few lines below one another, in a card or a window, that need no columns:

```svelte
<List loading={!days && 4}>
	{#each days as {date, hours} (date)}
		<List.Item onclick={() => open(date)}>
			{prettyDay(date)}

			{#snippet end()}<Text weight="bold">{hours}</Text>{/snippet}
		</List.Item>
	{:else}
		<List.Item><Text color="dimmed">No hours</Text></List.Item>
	{/each}
</List>
```

With an `onclick` all of the line is one button. `start` and `end` are something small beside the text. `loading` is the number of lines that stand in while the data is on its way.

## A few facts, a number, a legend

```svelte
<Card>
	<Card.Title>Overtime {#snippet end()}{#if isOff}<Badge>Day off</Badge>{/if}{/snippet}</Card.Title>

	<Facts>
		<Facts.Item label="Name">{name}</Facts.Item>
		<Facts.Item label="Signed">{prettyDate(signedOn)}</Facts.Item>
	</Facts>
</Card>

<Figure align="right" label="Estimate" value={prettyPrice(price)}/>
<Figure label="To pay" oneLine size={26} value={prettyPrice(toPay)}/>

<Legend>
	<Legend.Item label="Approved"><Swatch color="green"/></Legend.Item>
	<Legend.Item label="Closed"><Swatch hatched/></Legend.Item>
</Legend>
```

- **`Card.Title`** is the first line of a card. It is as high without a `Badge` at its `end`, so nothing below it moves when one comes.
- **`Facts`** is one thing, a line for each of its values. The labels are as wide as the longest, and a long value breaks. For many things there is a `Table`.
- **`Figure`** is a number that counts. It is as high as a field with its `label`, and its value in line with what is in that field. With `oneLine` the value stands beside the label, and at the right end
  where there is room.
- **`Legend`** says what colours and signs mean. The sample is any small thing: an icon, a `MonthGrid.Item`, or a `Swatch`, whose `color` may be a variable of the app. `hatched` and `outline` as in a month.

A `Button variant="text"` looks like the text it stands in, for a name in a line that opens something. An `Image` with an `onclick` is a button, too. Its `alt` says what it does.

## A month

`MonthGrid` is a month over the whole width, with room in each day for what the app has there: who is off, bookings, a closing day. It always has six weeks, so nothing moves from month to month or while it loads.
`Calendar` is the small one, to choose a day.

```svelte
<DateSwitch bind:value={month} unit="month"/>

<MonthGrid
	bind:month
	getState={date => ({hatched: isClosed(date), faded: date < today, note: isClosed(date) ? 'Closed' : undefined})}
	lines={3}
	loading={!bookings}
>
	{#snippet day(date)}
		{#each bookingsOn(date) as {id, name, isOpen} (id)}
			<MonthGrid.Item label={name} note={isOpen ? 'not confirmed' : undefined} variant={isOpen ? 'outline' : 'filled'}/>
		{/each}
	{/snippet}
</MonthGrid>
```

| | |
|---|---|
| `month` | Any day of it. `bind:month`, together with a `DateSwitch` |
| `lines` | So many items fit in a day, which makes the days as high as that. With one more they are lower, and what does not fit then is cut off: let the last one say "+3" where there can be many. `fills` takes the height that is left, see "Layout" |
| `getState` | `hatched` for closed, `warning` for a sign and an orange frame, `chosen`, `faded` for what is over. `note` says why, to the mouse and to screen readers |
| `onselect(date, element)` | A click on a day, but not on an item that does something itself. `adds` shows a plus under the mouse: the click adds something |
| `loading` | The days are there, and what is in them is on its way. Nobody can move anything meanwhile |
| `today` | If the clock of the device is not the one that counts: a shop in another time zone |

`MonthGrid.Item` is one line. `label` is all of its name, `short` what stands there where that does not fit, and always on a phone, `note` more about it. `onremove` is a cross under the mouse and the Delete key; a finger needs another way, for
example an `onclick` with a `Menu` beside the item. Outside of a grid an item is a sample, for a `Legend`. `<Swatch hatched/>` is a closed day there.

**Several days** are chosen by the app: `onselect` tells of each click, and `chosen` shows them. An `ActionBar` is there for what comes next.

### Moving things to another day

With an `onmove` each item that has a `key` can be taken to another day. The `key` is its own among those of one day.

```svelte
<MonthGrid
	bind:month
	checkMove={(key, to) => {
		if (isOff(key, to)) return false;                                   // this day does not take it
		return othersOn(to).map(({name}) => `Same day: ${name}`);          // it does, but this speaks against it
	}}
	onmove={(key, to, from) => save(key, to, from)}
>
	{#snippet day(date)}
		{#each offOn(date) as {user, name} (user)}<MonthGrid.Item key={user} label={name}/>{/each}
	{/snippet}
</MonthGrid>
```

- **With a mouse** at once, **with a finger** after it was held for a moment: one that moves sooner scrolls the page. A finger takes the nearest item of the day it is on. **With the keyboard** Tab leads to the items; Space
  lifts one (so does Enter, if it has no `onclick`), the arrows, Page up and down choose the day, Enter drops it, Escape gives up.
- `checkMove` is asked for every day of the month. Days that take it light up, the others step back. A text, or several, turn the day orange, and the text travels along with the name. It is asked again when the data changes.
  Without a `checkMove` every day takes it.
- Held at an arrow of a `DateSwitch` with `unit="month"` the month turns, wherever that stands on the page. At the end of the screen the page scrolls.
- Let go anywhere else, or after Escape, it slides back, and the month it came from is open again.
- `onmove` is called when it is let go. With a promise the item waits in its new day until the app has it there, and others can be moved meanwhile. If the promise fails or gives `false`, the item goes back. **What to
  say about it is up to the app**: a message with "Undo" for one that worked, an error for one that did not.
- If the item disappears from its day meanwhile, because someone else took it away, it is let go.

A click on a day can open a list beside it: see "Menus".

## Menus

`Menu` is a button that opens a list of things to do. `Dropdown` is the same for anything else, filters for example: a choice in it does not close it. `control` draws the button,
which takes the attributes it is given. That also names the panel.

```svelte
<Menu>
	{#snippet control(attributes)}<Button {...attributes}>Export</Button>{/snippet}

	<Menu.Item onclick={exportAll}>All songs</Menu.Item>
	<Menu.Item onclick={exportAlbum}>Only this album</Menu.Item>
</Menu>
```

Without a button of its own a menu stands beside any element, for as long as it is given one as `at`: a day of a `MonthGrid`, a name in it. The `title` says what it is about.

```svelte
<script lang="ts">
	let adding = $state.raw<{element: HTMLElement, date: Date}>();
</script>

<MonthGrid adds bind:month onselect={(date, element) => adding = {element, date}}/>

<Menu at={adding?.element} onclose={() => adding = undefined} title={`Add someone\n${adding ? prettyDay(adding.date) : ''}`}>
	{#each people as person (person.id)}
		<Menu.Item onclick={() => add(person, adding!.date)}>{person.name}</Menu.Item>
	{/each}
</Menu>
```

`onclose` comes after the `onclick` of an entry, so that one still knows what was open. A click beside such a menu closes it and does nothing else. `Dropdown` can do the same.

They close with Escape, which leaves a window around them open, with a click beside them, and when the button scrolls out of view. No entry has the focus when a menu opens, so
the Enter of a scanner chooses nothing. Menus, suggestions and tooltips stay on the screen, and a list or window that scrolls does not cut them off.

## Phones

A phone is a touch screen no wider than 600 pixels. There the sizes at the end of theme.css hold, and controls are made for a thumb: 44 pixels answer to it, also where less is to be
seen. An app that wants other sizes sets them again under the same condition. To see it on a PC, let the browser imitate a phone: a narrow window with a mouse is none.

```svelte
<!-- src/routes/+layout.svelte -->
<Press/>
```

| | |
|---|---|
| `Press` | Once, beside `Modals`. What is touched lights up at once, and lets go when the finger moves on. For every `<button>`, also the app's own |
| `ListCard` | A card that opens something: all of it is one button. `actions` are `ActionIcon size="lg"` at its right end. A state is a `style="background-color: ..."` |
| `ListCard` with a `start` | A low row, for a list of many: a code at its left end, its text, and the `actions` side by side. See below |
| `SkeletonCards` | In place of `ListCard`s while they load, as high as a card with a name, a line and tags. `actions` for those that have some, `low` for rows with a `start` |
| `DateSwitch` | The day of a page, with arrows and the calendar. With `unit="month"` its month |
| `BottomMenu` | The main pages, for the `footer` of `AppFrame`. The app says which one is lit, and with a `count` how much waits there |
| `ActionBar` | What there is to save or to do, above the menu. See "Layout" |
| `onPhone` | `onPhone.current` says whether this is one |

```svelte
<ListCard onclick={open}>
	<Title order={4}>{name}</Title>

	{#snippet actions()}<ActionIcon label="Copy" onclick={copy} size="lg"><CopyIcon/></ActionIcon>{/snippet}
</ListCard>
```

What is in a `ListCard` can't be a button itself, but for what is in its `start`: a button there fills it.

```svelte
<ListCard onclick={open} onhold={openDays} style="--ui-card-color: {color}; {isLate ? '--ui-card-edge: orange' : ''}">
	{#snippet start()}<EditableText onchange={setCode} value={code}>{code}</EditableText>{/snippet}

	{name}

	{#snippet actions()}<ActionIcon label="Remove" onclick={remove} size="lg"><CrossIcon/></ActionIcon>{/snippet}
</ListCard>
```

Such a row has `--ui-card-color` behind its `start`, and a shade of it behind the rest. `--ui-card-edge` is a line down its left end. For names that stand below one another give what is in each `start` the same width.
With `startOpens` a tap on it opens the card as well, for a code that is only a text.

`onhold` is a finger that stays for half a second, on any `ListCard` and anywhere but on its `actions`. Letting go does nothing more, no text gets chosen, and the browser's own menu stays closed. Nobody sees that
it is there: it should never be the only way.

Windows need nothing from the app. One that is not the whole screen lies at the bottom, above the keyboard, whatever its `size` and `centered` say, and a finger pulls it down to close
it. A whole screen has its name, or its button to save, in a `TopBar`: that is one line with the cross.

## Rows in view

`inView` says when an element comes into view and when it leaves, for rows that need live data only while someone looks at them:

```svelte
<tr {@attach inView(seen => isInView = seen)}>
```

## Charts

Three components, drawn as SVG and HTML with the variables `--ui-chart-...`. No library is behind them.

```svelte
<ChartFrame table={{columns: ['Day', 'Sold', 'Last year'], rows: [['Mon', '12', '9']], footer: ['Total', '12', '9']}} title="Bikes a day">
	<ColumnChart
		label="Bikes a day"
		points={[{label: 'Mon 3 August', tick: '3'}]}
		series={[{name: 'Sold', values: [12]}, {name: 'Last year', values: [9], kind: 'area'}]}
	/>
</ChartFrame>

<BarList headings={['2026', '2025']} items={[{label: 'Phone', value: .4, before: .3}]} label="Where from" max={1}/>
```

- **`ColumnChart`** is for numbers over time, a few or a few hundred. The columns of several series lie on one another, first the lower one. `kind: 'area'` lies behind them, to
  compare them with. `kind: 'line'` is for something that only goes up and down, such as a stock. The box with the numbers comes with the mouse, and with the arrows, Home and End of the keyboard: for a screen reader the chart is a slider that says them. With `onselect` a
  click or Enter chooses a point. `null` is "not known": nothing is drawn, the box has a dash. `note` is for what explains an odd number.
- **`BarList`** compares things with a name. The number stands beside each bar, so there is nothing to point at. It is a table. A thing's own `color` is a small square; all bars have the same
  colour, because their length is what they say. `muted` for those the page is not about.
- **`ChartFrame`** is the title, and the button that shows the numbers as a table in the same place. The app writes them as texts. Every chart should have one: that is where the exact numbers are
  read, copied and heard. The title says which question the chart answers, so it needs no other text.
- More than two series on one another are hard to compare: `--ui-chart-1` and `-2` are all there is. Use a `BarList`, or two charts.

## Windows

```ts
const order = await modals.open(OrderWindow, {id}, {title: 'Order', size: 'sm'}).onClose;
await modals.full(OrderWindow, {id}, {title: 'Order'}).onClose;                   // the whole screen

await modals.alert('Not found', {message, color: 'red', okText});
if (await modals.confirm('Delete?', {message, danger: true, yesText, noText, signal})) ...
const name = await modals.prompt('Name', {message, label, initialValue, confirmText, cancelText});
const count = await modals.prompt('How many', {isNumber: true, min: 1});          // closes only with a number
const size = await modals.select('Size', ['S', 'M'], {message, label, initialValue, confirmText, cancelText});
const period = await pickPeriod({min, max, marked, underlined});                              // [Date, Date]

modals.close(id, answer);                                                         // without asking
modals.closeAll();                                                                // all, from the top, without asking
modals.any(); modals.count(); modals.autoFillPrompt(barcode);
```

**Cancelled is `undefined`**, for all of them: cross, Escape, Back, a click beside the window, or "Cancel". `confirm` is the exception, there it is `false`.

A window is a component that takes `close`. TypeScript knows its props and its answer:

```svelte
<script lang="ts">
	import {modals, type WindowProps} from '@viancorp/ui';

	interface Props extends WindowProps<Order> { id: string }

	let {id, close}: Props = $props();

	// Asks before the user closes it. `close(order)` from code does not ask.
	modals.beforeClose(() => !changed || modals.confirm('Leave without saving?'));
</script>
```

- `title` names the window for screen readers. It is not shown.
- `$modals` is the list of the open windows, the one on top comes last. Each has its `id`, and as `kind` what it is: a `message` (`modals.alert`), which only has to be read, a `question`
  (`confirm`, `prompt`, `select`, calendars), or a `window` of the app.
- A window takes the focus: the field with `autofocus`, its text selected, or else the window itself, never a button. A barcode scanner ends with Enter and would press it. Nothing
  behind the window can take the focus.
- **The second click of a double click does nothing.** A window that has just opened takes no clicks for 0.4 seconds, and where a click closed one the next
  click at the same place, as soon, is dropped. The keyboard works at once.
- The cross stays in view while a window scrolls, and so does a `TopBar`, on the same line. See "Layout", also for a window in which only a list scrolls.
- The cross takes no room: it lies over the top right corner of the contents, beside a heading. For a window that has something there, `withCloseButton: 'above'` gives the cross a row of
  its own.
- A field in a window that closes loses the cursor first, so `onblur`, `onchange` and `bind:` have the last word that was typed.
- `signal` of `modals.confirm`, an `AbortSignal`, takes the question away when there is nothing to ask any more.
- A window that code closes while it asks whether it may close takes the question with it.
- **A window that throws an error**, while it is drawn or in an effect, shows the text `crashed` in place of its contents. The page and the other windows live on. It always has a cross
  then, closes without the question of `beforeClose`, and counts as cancelled. The error itself goes where those of the app's own boundaries go: in kit to `handleError`, which
  writes it to the console.
- **Back** closes the window on top, each has its own step in the history. That works with SvelteKit 3; the tests under "Back" in `tests/browser/modals.test.ts`
  are the contract: run them with each new major of kit.
- **When the page changes, windows stay open.** Back then goes back a page first and closes a window after that. If windows should go with the page, call `modals.closeAll()` in kit's
  `beforeNavigate`.

`hotkeys` are keys that work while a component is there. It calls this while it starts, and they work only for what is on top, page or window:

```ts
hotkeys([['F2', payAll, {inFields: true}], ['ArrowLeft', previousDay]]);  // inFields: also in a field, which tells its value first
```

`onScan` is for a hand scanner, a keyboard that types very fast and ends with Enter:

```ts
onScan(code => openOrder(code));  // while the component starts, like hotkeys
```

With the cursor in a field of the page the code goes there. While a window is open a code is dropped and leaves nothing behind, neither in a field nor in a list, and presses no
button. Unless a code is asked for: `isCode` in the options of `modals.prompt` and on `EditableText`, the attribute `data-code` on any other field.

`onrefused` hears of each code that was dropped, with the window on top, an entry of `$modals`. What happens then is up to the app. A till that takes the next article behind messages, but
wants a question answered first:

```ts
onScan(addToCart, {
	onrefused: (code, topWindow) => {
		// A message can lie over a question
		if ($modals.some(({kind}) => kind !== 'message')) return void notifications.error('Not read: answer the question first');

		modals.close(topWindow.id);
		addToCart(code);
	},
});
```

## Notifications

```ts
notifications.success('Saved');
notifications.success('All returned', {action: {label: 'Undo', onclick: undo}, duration: 8000});
notifications.warn('The last one');  // stays until it is closed
notifications.error();               // the text `error` of setTexts

const {success, error} = notifications.loading();  // the text `loading` of setTexts, or loading('Saving the photo')
save().then(() => success('Saved')).catch(error);  // the reason goes to the console, people see the text `error`
// It also has `close`, if there is nothing to say in the end
```

Without a `duration`: 3 seconds, an error 5, one with an action 6.

What is in `<Notifications>` stays at the bottom of the screen, in the middle, for as long as the app has it there. On a phone the others stand above it, and all of them above its
keyboard.

```svelte
<Notifications>
	{#if isLost}<Notification action={{label: 'Try again', onclick: load}} color="red" title="The list is not live"/>{/if}
</Notifications>
```

## An own look

All colours, sizes and radii are variables in [theme.css](src/lib/theme.css), with what each is for. An app sets its own after importing it:

```css
:root {
	--ui-background: #10151c;
	--ui-accent-fill: #087f5b;  /* and fill-hover, on, ink, line, solid, tint, tint-hover */
	--ui-bottom-bar: 70px;      /* the menu of AppFrame. Notifications stay above it */
	--ui-title-weight: 700;     /* of every Title that has no weight of its own. --ui-title is their colour */
}
```

A light theme needs nothing more. [light.css](src/example/light.css) is a start.

## Browsers

Safari and iOS 15.4, Chrome and Edge 98, Firefox 94, if the app is built for them (`build.target`). `pnpm check` and `pnpm test` refuse what is newer. What is lost in older ones:

| Below | |
|---|---|
| Safari 15.5, Chrome 102, Firefox 112 (`inert`) | A screen reader can read what is behind a window. Focus and Tab stay inside all the same. |
| Safari 16 (`overscroll-behavior`) | The page behind a window can scroll along at its end |
| Chrome 108, Firefox 101 (`dvh`) | On a phone a page is a little higher than what the browser's own bars leave |

## Coming from svelteui

| svelteui and viancorp-* | here |
|---|---|
| `on:click`, `slot="leftIcon"` | `onclick`, `{#snippet leftIcon()}` |
| `override`, `use` | `style`, `{@attach}` |
| `colors.red500`, `colors.dark600` | `var(--ui-red-5)`, `var(--ui-surface)` |
| `ActionIcon` | with a `label`, always |
| `on:change={e => ... e.target.value}` on a field, `e.target.checked` on `Checkbox` and `Switch` | `onchange={value => ...}`, `onchange={checked => ...}` |
| `NativeSelect data`, `EditableText data` | `items` |
| `EditableText initialValue` | `value` |
| `on:change={e => ... e.detail}` | `onchange={value => ...}` |
| `Card padding`, `Card.Section padding` | `Card p`, nothing on the section |
| `CustomCard` (the apps' own) | `Card` |
| `Button color="white" variant="light"` | `Button color="dark"` |
| `Group direction="column"` | `Stack align="center"` |
| `Accordion` + `Accordion.Item value` | each `Accordion` on its own, with `open` and `{#snippet control()}` |
| `ChipGroup multiple` | `ChipGroup` always takes several, `RadioGroup` one |
| `NumberInput defaultValue`, `PrettyNumberInput` | `value`, `buttons="sides"` |
| `Menu` with `slot="control"` | `{#snippet control(attributes)}`. With fields in it: `Dropdown` |
| `Progress label tween size={25}` | `Progress label` |
| `use:io` and its `change` event | `{@attach inView(seen => ...)}` |
| `EditableText` on double click (the apps' own) | `on="dblclick"` |
| `Autocomplete data`, `on:change` (the apps' own) | `items`, `onselect`. `takesFirst` for Enter as it was |
| `Notification withCloseButton` | `onclose` |
| `<div on:click>` around a card | `ListCard` |
| `Skeleton width={50}` (percent) | `width="50%"` |
| `Space w h` | `width height` |
| `Tooltip opened` | `open` |
| `DatePicker customFormat="dd/LL/yy"`, closing days | `format={date => ...}`, `marked={date => ...}` |
| `Text style="font-weight: 600"` | `weight="semibold"` |
| `<div use:hotkey={[...]}></div>` | `hotkeys([...])` in the script |
| `modals.open(PeriodPicker)` | `pickPeriod()` |
| `modals.open(X, props, {size})` | `{title, size}` |
| `ModalInternalCloseFN`, `export let close` | `WindowProps<Answer>` |
| `modals.confirm(title, message, true)` | `modals.confirm(title, {message, danger: true})` |
| `modals.alert(title, message, 'red')` | `modals.alert(title, {message, color: 'red'})` |
| `if (input === false) return;` after `prompt` or `select` | `if (input === undefined) return;` |
| `defaultResolveValue: false` | nothing, cancelled is `undefined` |
| `error(null, message)` of `notifications.loading()` | `error(message)` |

## Work on it

| | |
|---|---|
| `pnpm check` | types, also those in `tests/types.ts` |
| `pnpm test` | logic, and that nothing is too new for the browsers above |
| `pnpm test:browser` | behaviour, in Chromium. Once before: `pnpm exec playwright install chromium`, or `CHROMIUM=/usr/bin/chromium` |

## Publish

1. Set the version and write [CHANGELOG.md](CHANGELOG.md). A changed name, prop or variable is a new major, or a new minor while it is 0.x. A new text is neither.
2. `pnpm publish --dry-run` builds and checks `dist`, and lists what would go.
3. Push to master in `viancorp/shared`. Its workflow runs all tests, and publishes a version that is not there yet.

An app in the same workspace uses the source. A published package has `dist`: `publishConfig` in package.json changes the paths, which only pnpm does, so never `npm publish`.
