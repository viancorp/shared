# Changelog

While it is 0.x, a new minor version may change names, props or variables. It says so under "Changed", with what to write in place of the old.

## 0.7.2

- Add titles to all tables in the readmes.

## 0.7.1

- Add a readme for each component, with an example and all its parameters. They are in `docs`, also in the package, and the README links them.
- Add a description of every parameter to its type, which editors show.

## 0.7.0

Each component gone through line by line, and what the apps still drew by hand.

Added:

- `width`, `minWidth` and `maxWidth` wherever there are margins. They count the padding, also in `Box`, `Center`, `Stack` and `Text`.
- `Card.Title`, `Facts`, `Figure`, `Legend` and `Swatch`. See "A few facts, a number, a legend" in the README.
- `Button variant="text"`, which looks like the text it stands in.
- `Text` and `Title`: `color="strong"`, `noWrap`, `digits`, `lineHeight`.
- `Table`: `data-strong`, `data-faded`, `data-chosen`.
- `Badge variant="outline"` and `uppercase={false}`. `Alert align` and `end`. `TopBar stacks`. `SimpleGrid atLeast`. `Grid align`, and `Grid.Col width="max-content"`.
- `Image` and `Skeleton`: `ratio` and `radius`. An `Image` with an `onclick` is a button, for the keyboard too.
- `DateSwitch`, `MonthGrid.Item`, `RowPlace`, `BottomMenu`, `Menu.Item` and `Code` take margins, and the first three `class` and `style`.

Changed:

- An icon of `1em` in a `Button` or an `ActionIcon` is as large as that says, and no longer as its text. An app's own `svg {font-size: ...}` still counts more.
- Text without a component around it has `--ui-font`, and not the browser's.
- What is disabled can be read, and has a ground only if it has one when it works.

Fixed:

- All kinds of fields, and a day, have their text on the same line. A `Textarea` begins there too, and is a few pixels higher.
- A `List` at the end of a `Card` has as much room below it as at its sides.
- `PageSelector`: its buttons stay where they are on page 10, and it gives no room to the fields beside it. No results are page 1/1.
- A window stays in the middle when its contents get higher than the screen. Dialogs have the font of everything else.
- On a phone what passes below a `TopBar` or the `BottomMenu` could be read near their edges.
- `RadioGroup`: the dot is in the middle. Labels of boxes are in line with them, those above choices with those of fields.
- `NumberInput buttons="sides"`: the buttons are as high as the field.
- `Alert` is never wider than its place, and its icon is in the middle of the first line.
- `Tooltip` goes after a click, and does not look like the title or `Badge` it is in.
- `Calendar`: the arrows stand above the first and last day, and a marked day stays marked under the mouse. Two items in a day of a `MonthGrid` are equally high.
- `Accordion` is as high with a `Title` as with a text, and what is in it in line with it. `Timeline`: a title beside the middle of its dot.
- Arrows and numbers of `RowPlace` are large enough for a finger. `Skeleton` breathes as `SkeletonRows` does.
- Charts: columns have sharp edges, and the titles of their numbers stay at the top.
- `Container` is as wide as it may get, whatever is in it. Long names and addresses break, or end in three dots.

## 0.6.1

Fixed: a `Loader` turned around a point beside its middle, and its lit quarter stood out of the ring.

## 0.6.0

The layout of pages and windows, a month to work with, and more for phones. 0.5.0 was never published. See "Layout" and "A month" in the README.

New, for the layout:

- `AppFrame`: the main menu at the left, the top or the bottom, and the page beside it. `SideMenu` for its `side`, and a `count` for the items of that one and of `BottomMenu`.
- `TopBar`: what stays at the top of a page, a window or a `Scrollable`. `fills` for a field to search with, which takes the line beside the buttons.
- `ActionBar`: comes up at the bottom of a page when there is something to save or to do.
- `Scrollable fills` takes the height that is left on a page or in a window, in place of `height="calc(100vh - ...)"`. `toEdge`, and `atLeast` for a list that gives way.
  After Back and Forward such a list is where it was, and the mouse wheel moves it also from the menu and the `TopBar`.
- `Stack fits`: as high as there is room, for columns and smaller windows.
- `Grid.Col stays`, `width={340}`, and `span="auto"` for what takes the rest.
- `Loader centered`.
- `Notifications` takes a line that stays.
- `--ui-gap`, 16 pixels between what stands right on a page or in a window. Nobody writes it on a page.
- `PageSelector label`, for one that stands beside fields.
- `onPhone`, for an app that is one for PC and phone.
- `--ui-page-scrollbar`, and the distances of bars and windows as variables: see "Layout" in theme.css.

New, for dates:

- `MonthGrid`: a month over the whole width, with a snippet for what is in a day. `MonthGrid.Item` is one line in it, and can be moved to another day with a mouse, a finger or the keys.
- `DateSwitch`, `DatePicker` and `Calendar` with `unit="month"`.
- `--ui-hatch`, the ground of what is closed.

New, for lists and tables:

- `List` and `List.Item`: lines with a rule between them, for a card or a window.
- `ListCard` with a `start` is a low row with a colour, and with `startOpens` the `start` is a part of its button. `onhold` for a finger that stays on any `ListCard`. `SkeletonCards low` in place of the low ones.
- `Table dense`: a sheet with many cells. `<tfoot data-stays>`: totals that stay in view.
- `Table columns={[110, 'auto', {atLeast: 120}]}`: the widths of its columns, in place of `table-layout`, a `<colgroup>` and a `min-width`.
- `data-stays="tick"` for a column with nothing but a box to tick.
- `data-field` for an app's own elements in a row with `data-fields`. `--ui-row-field-rest`, `--ui-row-field-line` and `--ui-row-field-arrows` for fields
  that are lit, `data-fields="shown"` for those that always show.

New, for the rest:

- `width` for all fields.
- `NumberInput buttons="large"`: the one number a page is about.
- `Menu` and `Dropdown` beside any element, with `at`.
- `--ui-title` and `--ui-title-weight`, for all titles of an app.

Changed:

| Before | Now |
|---|---|
| `<PageBar>...</PageBar>` | `<TopBar>{#snippet end()}...{/snippet}</TopBar>`, on a page in an `AppFrame` |
| `<WindowTop>...</WindowTop>` | `<TopBar>...</TopBar>`, in any window. What was as wide as the window says `style="width: 100%"` |
| `<main>` and the menu, with their CSS | `AppFrame`. `BottomMenu` goes into its `footer`, and is no longer `fixed` by itself |
| `--ui-page-padding` 0 | 16 |
| `--ui-table-header-top` for a bar of the page | nothing: a `TopBar` sets it |
| `--ui-table-background` | `--ui-ground`, also for a `TopBar` |
| `mt`, `mb` on what stands right on a page or in a window | nothing: `--ui-gap` is there, and a margin is added to it on a page and in a window of the whole screen |
| `style="left: 40px"` on the second column with `data-stays` | `data-stays="tick"` on the first |

- A `Button` that is `loading` has a ring in place of its text, and no longer beside it: nothing in it moves. It is no darker meanwhile.
- A `DateSwitch` is 340 pixels wide at most, but for a phone. It filled its place.
- An entry of a `Menu` is heard before the menu closes, and not after.
- The contents of a window of the whole screen begin and end 16 pixels from its edge, as in all others, and not 20. It is a column: margins of what stands right in it no longer merge.
- The cross of a long smaller window is 10 pixels from the edge of the screen while it scrolls, and not 30. One with a row of its own has 4 pixels more.
- On a phone the cross of a window of the whole screen, and what was a `PageBar` or `WindowTop`, have 16 pixels above them, and 8 once it scrolls. They were too close to the edge.
- `CenterTitle` stands 30 % down a phone in place of 40.
- A `Scrollable` keeps no room for a scrollbar on a phone, which has its own.
- A lit field in a row with `data-fields` stays lit under the mouse, and a `DatePicker` there is as wide as its column. While someone types in it, its text has the colour of a field again.
- `RowText isCode`: the first click chooses all of the code, also when the mouse slips meanwhile.
- What lies over the contents of a `Scrollable`, the reason below a refused number for example, scrolls with them.
- `Skeleton`: what an app puts over it stays above it.

Fixed:

- The corner between the two scrollbars of a `Scrollable sideways` was white.
- Notifications stand above the keyboard of a phone. They were behind it.

## 0.4.0

New:

- `data-fields` for a row of a `Table`: its fields are texts until the mouse is on it. `--ui-row-field`, `--ui-row-field-height` and `--ui-row-field-space` go with it.
- `RowText`, a text in such a row.
- `NumberInput format`, how a number is shown while nobody types.
- The rows of a table with a `RowPlace` slide to their new places, as those of an `OrderedList`.
- `'picture'` in the `columns` of `SkeletonRows`.
- `Scrollable sideways`, and `data-stays` for the columns of a `Table` that stay when it is moved sideways.

For phones: a touch screen no wider than 600 pixels. On any other screen, a till with a touch screen for example, nothing changes but what is under "New" and "Fixed".

Changed on a phone:

- Buttons and fields are 40, 44 and 48 pixels high in place of 36, 42 and 50, `ActionIcon size="lg"` 40, compact buttons 32 (`--ui-control-compact`), corners rounder. All of it in one block at the end of theme.css.
- The arrows of a `NumberInput` are a button at each side, off at `min` and `max`.
- A `Checkbox` with a label stands on a field of its own, and is as wide as its place.
- An `Accordion variant="filled"` has its background from the start.
- A window that is not the whole screen lies at the bottom, as wide as the screen, above the keyboard. It comes from below, and a finger pulls it down to close it; that asks `beforeClose` like the cross.
- The two answers of a question are half its width and 48 high. `modals.select`, and with it `EditableText items`, shows all choices one below the other.
- `WindowTop` is one line with the cross, and what scrolls below it shows through a little. The padding at the sides of a window is 16.
- Buttons no longer move by a pixel. Put `<Press/>` in the root layout, which answers to the finger.

New for phones:

- `ListCard`, `SkeletonCards`, `DateSwitch`, `PageBar`, `BottomMenu` and `Press`. See "Phones" in the README.
- `--ui-icon-xs` to `-xl`, `--ui-radius-nested`, `--ui-page-padding` and `--ui-press`.
- Texts `previousDay` and `nextDay`.

Fixed: a `NumberInput buttons="sides"` with a label or a reason has its buttons beside the field, not beside all of it.

## 0.3.1

Fixed: a `Calendar` with a `range` that the app changed went on showing the day clicked last as chosen.

Changed: a `Table` has the font of everything else, so texts and fields in a row match. `--ui-font-table` is gone.

Changed: while `pickPeriod` waits for the last day, an earlier day can be chosen. It becomes the new first day.

New:

- `nextPeriod`, the same for a `Calendar` with a `range`.
- `underlined` in all calendars: days with a line below, beside `marked`. `--ui-day-underlined` is its colour.
- A `marked` day keeps its colour within a period.
- `SkeletonRows`, what stands in a `Table` while its data is loading, and its colour `--ui-skeleton`. Use it in place of `SkeletonTable`, which knows neither titles nor columns.

## 0.3.0

Changed: the look of `Table`. Its titles stand on a band, lines separate the rows in place of stripes. Rows are as high as before.
`--ui-table-odd` and `--ui-table-even` are gone: take them out of the app's theme.

Changed: what is in a `Scrollable` has the same width with and without a scrollbar.

Fixed: under the mouse a cell or row of a `Table` keeps the background the app gave it.

New:

- `data-number`, `data-opens` and `data-empty` in a `Table`. See "Tables" in the README.
- `--ui-table-line` and `--ui-table-hover-opens`.
- An app's `th {vertical-align: top}` counts, for titles with a field above the word.

## 0.2.4

New: a series of a `ColumnChart` can be a line, `kind: 'line'`.

## 0.2.3

Fixed: a `NumberInput` in an app without runes forgot what it had refused as soon as another field of the same store changed.

New:

- 1.234,50 is read as 1234,50, in `NumberInput`, `EditableText` and prompts.
- `Autocomplete takesFirst`: Enter takes the first suggestion. `onselect` gets the event too.
- `NumberInput buttons="none"`.
- `Checkbox` with a `mark` of its own.

## 0.2.2

Fixed: the lower part of letters such as g and p was cut off in fields on Windows.

## 0.2.1

Fixed: `@sveltejs/kit` is no longer an optional peer, nothing here imports it. Because of it pnpm could install the same version twice in a workspace, and windows opened by one copy were
unknown to the other. `resolve.dedupe: ['@viancorp/ui']` in an app is not needed any more.

New:

- `onScan(handler, {onrefused})` tells of a code that was dropped because of an open window, and which window that is.
- `kind` of each window in `$modals`: `message`, `question` or `window`. Types `ModalKind`, `OpenModal` and `ScanOptions`.
- `withCloseButton: 'above'` gives the cross of a window a row of its own, for contents that have something in their top right corner.

## 0.2.0

Changed:

| Before | Now |
|---|---|
| `data` of `NativeSelect` and `EditableText` | `items` |
| `items={[{value: 'S', label: 'S'}]}` of `RadioGroup`, `ChipGroup` and `SegmentedControl` | also `items={['S']}` |
| `onchange={event => ... event.currentTarget.value}` of `TextInput`, `PasswordInput` and `Textarea` | `onchange={text => ...}` |
| `initialValue` of `EditableText` | `value` |
| type `NativeSelectItem` | `Choice` |
| `opened` of `Tooltip` | `open` |
| `w`, `h` of `Space` | `width`, `height` |
| `NumberInput` rounds a typed number and moves it between `min` and `max`; `1.234,50` is read as 1234.5 | it refuses it and says why. Ask `fieldsAreValid()` before saving |
| `NumberInput` shows 12.5 as 13 without `precision` | 12.5 |
| `min={0}` for the keyboard with numbers | not needed for that. A `min` below 0 brings the one with letters |
| `modals.prompt` and `EditableText` take any number with `isNumber` | whole numbers, or give `precision` |
| `Button size={50}` has 50 pixels at each side of its text | 25 |
| Safari 14.1, Chrome 87, Firefox 78 | Safari 15.4, Chrome 98, Firefox 94 |

Fixed: `modals.select` starts with `initialValue` also if that is `0` or an empty text.

New:

- `Menu` with `Menu.Item`, and `Dropdown` for a panel with anything else in it. Variable `--ui-z-menu`.
- `Autocomplete`, a text field with suggestions. Text: `clearText`.
- `Progress`, with a text on it.
- `inView`, an attachment that says whether an element can be seen.
- `EditableText` asks on a double click with `on="dblclick"`.
- `Tooltip` goes away when what it is about scrolls out of a list, and stays above the keyboard of a phone.
- `Calendar`, `DatePicker` and `pickPeriod`: a click on the month or the year in the title opens twelve months or years to choose from.
- `min`, `max`, `precision` and `nullable` for the numbers of `modals.prompt` and `EditableText`.
- `fieldsAreValid`, and `signal` for `modals.confirm`.
- `close` beside `success` and `error` of `notifications.loading()`.
- Windows: the second click of a double click that opens or closes one does nothing. A window that code closes takes its own question with it. The cross stays in view while the window scrolls.
- A window that throws an error says so and can be closed, without its question. The page and the other windows live on. Text: `crashed`.
- `WindowTop`, the top of a long window that stays in view. Variable `--ui-table-header-top`.
- `onScan` for hand scanners, with `isCode` for `modals.prompt` and `EditableText`, and `data-code` for fields.
- `OrderedList`, rows with arrows and a number to change their order. `RowOrder` and `RowPlace` are the same for the rows of a `Table`, which marks the row with `data-moved`.
- `ColumnChart`, `BarList` and `ChartFrame`. Variables `--ui-chart-...`.
- Texts: `wholeNumber`, `maxDecimals`, `atLeast`, `atMost`, `previousYear`, `nextYear`, `previousYears`, `nextYears`, `chooseMonth`, `chooseYear`, `place`, `moveUp`, `moveDown`, `showTable`, `showChart`, `total`.

## 0.1.0

The first version, for haven's staff apps. [README.md](README.md) has a table for coming from svelteui.
