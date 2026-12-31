# @viancorp/ui

The Svelte 5 components of the staff apps. It knows nothing of shops, rentals or Firebase.

## Install

It is on GitHub Packages, for viancorp only. An app's repository says where, in `.npmrc`, and never holds a token:

```
@viancorp:registry=https://npm.pkg.github.com
```

The token, with `read:packages`, is in `~/.npmrc` of whoever installs. A workflow uses its own `GITHUB_TOKEN` with `packages: read`, once the app's repository is added under
"Manage Actions access" of the package.

## Use

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
	import '@viancorp/ui/theme.css';
	import {Modals, Notifications, setTexts} from '@viancorp/ui';

	let {children} = $props();

	setTexts({yes: 'Si', no: 'No', cancel: 'Annulla'});
</script>

<Modals/>
<Notifications/>

{@render children()}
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
- **Everything the component does not know goes to its element**, with `class` and `style`. In fields `class` and `style` go to the frame or the label, and the rest (`autocomplete`,
  `aria-label`, `onclick`, `{@attach}`) to the real `<input>`, `<select>` or `<button>`. `SkeletonTable` passes its props to each row.
- **Sizes** are `xs sm md lg xl` wherever there is a `size`. Button, ActionIcon, Loader, Container, Text and Title also take a number of pixels: `<Button size={50}>` for a till.
- **Colours** are a name from the palette (`red`, `teal`, `accent` ...) or any CSS colour (`#8a5a2b`, `rgb(...)`, `Tomato`). Text on it stays readable in every variant. Only `var(...)` can't be
  worked out: it fills, with the page's own text colour.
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
| A `Date` | `Calendar`, `DatePicker` (`null` when emptied, with `nullable`) |
| A text, or a number with `isNumber` | `EditableText` |

`Autocomplete` has `bind:value` and `onselect` instead, see below.

All but `EditableText` and `RowText` also have `bind:value` (`bind:checked`, `bind:page`). All other events (`oninput`, `onblur`, `onkeydown` ...) are the browser's own.

**Refusing a change**: with `value={x} onchange={...}` a field shows the user's choice until `x` changes. If the app may say no, bind to a function. Then the field always shows `x`:
`<NativeSelect bind:value={() => status, askFirst} .../>`.

`NumberInput` speaks once, when the user has finished: Enter, leaving the field, or a step. Not if the number is as before. Point and comma both begin the decimals,
and 1.234,50 is 1234,50. An emptied
field gets its number back, unless it is `nullable`.

**A number is never made to fit.** An entry outside `min` and `max`, with more decimals than `precision` (none, if not given), or that is no number stays in the field, with the
reason below it, and `value` stays as it was. A button that saves asks `fieldsAreValid()` first: it says no and puts the cursor there. A `<form>` is not sent either. A `value` with
more decimals than `precision` is shown with all of them. `modals.prompt` and `EditableText` take the same `min`, `max`, `precision` and `nullable` with `isNumber`.

Phones show the keyboard with numbers, with a point where there is a `precision`. That one has no minus on an iPhone: with a `min` below 0 it is the one with letters.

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

## Tables

`Table` takes ordinary `thead`, `tbody`, `tr`, `th` and `td`. Its titles stay in view, below what `--ui-table-header-top` says: a bar of the page, or a `WindowTop`. Five attributes say what a row or
a cell is:

| | |
|---|---|
| `<td data-number>`, and its `<th>` | Numbers: at the right, on one line |
| `<tr data-opens>` | A click opens something. The row answers more clearly to the mouse, and also when a button in it has the focus of the keyboard. The click itself, and a button for the keyboard, are up to the app |
| `<tr data-fields>` | Its values are changed where they stand, see below |
| `<td data-stays>`, and its `<th>` | Stays at the left when the table is moved sideways, see below |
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

While the promise of `onchange` is not over, `RowText` shows the new text, then `value`. So the app can ask or refuse. Where columns are narrow, `--ui-row-field-space` is the room between a
text and its frame.

A table that is too wide goes into `<Scrollable height="calc(100vh - 165px)" sideways>`, with a `min-width` if its texts would be too narrow otherwise. Then it moves sideways below its titles, and
the columns with `data-stays` stay. A second one says where: `style="left: 40px"`, the width of the first. On another ground than the page's, a window for example, give `--ui-table-background`.

Columns are as wide as what is in them, and move when that changes. In a list that is filled again and again give them a width: `style="table-layout: fixed"` and a `<colgroup>`. Then
`<thead>` and `<tbody>` have to be written out, the browser adds them otherwise and Svelte does not find its rows.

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
| `SkeletonCards` | In place of `ListCard`s while they load, as high as a card with a name, a line and tags. `actions` for those that have some |
| `DateSwitch` | The day of a page, with arrows and the calendar |
| `PageBar` | The buttons of a page, first on it. They stay in view. It covers `--ui-page-padding`, which the app also gives its page |
| `BottomMenu` | The main pages. The app sets its height, `--ui-bottom-bar`, and says which one is lit |

```svelte
<ListCard onclick={open}>
	<Title order={4}>{name}</Title>

	{#snippet actions()}<ActionIcon label="Copy" onclick={copy} size="lg"><CopyIcon/></ActionIcon>{/snippet}
</ListCard>
```

What is in a `ListCard` can't be a button itself.

Windows need nothing from the app. One that is not the whole screen lies at the bottom, above the keyboard, whatever its `size` and `centered` say, and a finger pulls it down to close
it. A whole screen has its name, or its button to save, in a `WindowTop`: that is one line with the cross.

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
- The cross stays in view while a window scrolls. `WindowTop`, first in a window of the whole screen, does the same for what is in it, and the titles of a table stay below it. On a
  screen where it would take more than a quarter of the height it scrolls away.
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

## An own look

All colours, sizes and radii are variables in [theme.css](src/lib/theme.css), with what each is for. An app sets its own after importing it:

```css
:root {
	--ui-background: #10151c;
	--ui-accent-fill: #087f5b;  /* and fill-hover, on, ink, line, solid, tint, tint-hover */
	--ui-bottom-bar: 70px;      /* notifications stay above a bar of this height */
}
```

A light theme needs nothing more. [light.css](src/example/light.css) is a start.

## Browsers

Safari and iOS 15.4, Chrome and Edge 98, Firefox 94, if the app is built for them (`build.target`). `pnpm check` and `pnpm test` refuse what is newer. What is lost in older ones:

| Below | |
|---|---|
| Safari 15.5, Chrome 102, Firefox 112 (`inert`) | A screen reader can read what is behind a window. Focus and Tab stay inside all the same. |
| Safari 16 (`overscroll-behavior`) | The page behind a window can scroll along at its end |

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
