# @viancorp/ui

A component library for Svelte 5: fields, tables, calendars, windows, notifications, charts and the layout around them, for apps people work with all day.

- **One set for PC and phone.** Sizes, menus and windows fit the screen, and everything answers to mouse, finger and keyboard.
- **Nothing moves.** What loads, comes or goes has its room from the first frame.
- **Layout is in the library.** An app says what a page has, and writes no offsets, `sticky` or `z-index`.
- **Its look is a set of CSS variables**, dark as it comes, light with others.
- **Typed**, with Svelte as its only dependency.

## Install

```
npm install @viancorp/ui
```

It needs Svelte 5.29 or newer.

## Start

Import the theme once, in the root layout, with the places where windows and notifications show:

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
	import '@viancorp/ui/theme.css';
	import {Modals, Notifications, Press} from '@viancorp/ui';

	let {children} = $props();
</script>

<Modals/>
<Notifications/>
<Press/>

{@render children()}
```

Then use the components on any page:

```svelte
<!-- src/routes/+page.svelte -->
<script lang="ts">
	import {Button, Card, notifications, Stack, TextInput} from '@viancorp/ui';

	let title = $state('');
</script>

<Card maxWidth={360}>
	<Stack>
		<TextInput bind:value={title} label="Album"/>
		<Button disabled={!title} onclick={() => notifications.success(`${title} is saved`)}>Save</Button>
	</Stack>
</Card>
```

## Components

Each has a readme with an example and all its parameters. What they have in common, such as margins, sizes and colours, is in [Shared](docs/shared.md).

<!-- components -->

### Layout

| Component | What it is |
| --- | --- |
| [ActionBar](docs/ActionBar.md) | Comes up at the bottom of a page while there is something to do. |
| [AppFrame](docs/AppFrame.md) | The main menu of an app, and the page beside it. |
| [BottomMenu](docs/BottomMenu.md) | The main pages of an app on a phone, along the lower edge. |
| [Box](docs/Box.md) | A plain `<div>` that takes margins, paddings and widths. |
| [Card](docs/Card.md) | A ground with round corners for things that belong together. |
| [Center](docs/Center.md) | Puts what is in it in the middle of its width. |
| [Container](docs/Container.md) | Keeps a page from getting wider than is good to read, in the middle of the screen. |
| [Divider](docs/Divider.md) | A line between two things. |
| [Grid](docs/Grid.md) | Columns of different widths, on a grid of twelve. |
| [Group](docs/Group.md) | Things side by side, on a new line where there is no room. |
| [Legend](docs/Legend.md) | Says what the colours and signs of a page mean. |
| [ListCard](docs/ListCard.md) | A card of a list that opens something: all of it is one button. |
| [Paper](docs/Paper.md) | A ground with round corners. |
| [SideMenu](docs/SideMenu.md) | The main pages of an app on a PC, along the left edge. |
| [SimpleGrid](docs/SimpleGrid.md) | Columns that are all equally wide. |
| [Space](docs/Space.md) | Nothing, of a certain size. |
| [Stack](docs/Stack.md) | Things below one another. |
| [Swatch](docs/Swatch.md) | A small sample of a colour. |
| [TopBar](docs/TopBar.md) | Stays in view at the top of a page or a window: a title, filters, buttons. |

### Text

| Component | What it is |
| --- | --- |
| [CenterTitle](docs/CenterTitle.md) | The one line of an empty page. |
| [Code](docs/Code.md) | A short code, or a number that is read letter by letter. |
| [Text](docs/Text.md) | A text in the sizes and colours of the theme. |
| [Title](docs/Title.md) | A heading. |

### Buttons

| Component | What it is |
| --- | --- |
| [ActionIcon](docs/ActionIcon.md) | A button with nothing but an icon. |
| [Button](docs/Button.md) | A button with a text, and icons beside it. |

### Fields

| Component | What it is |
| --- | --- |
| [Autocomplete](docs/Autocomplete.md) | A text field with suggestions below it. Any other text is as good. |
| [Checkbox](docs/Checkbox.md) | A box to tick, with its label. |
| [ChipGroup](docs/ChipGroup.md) | Any number of things to choose, all in sight. |
| [NativeSelect](docs/NativeSelect.md) | One of a list, with the list of the browser or the phone. |
| [NumberInput](docs/NumberInput.md) | A field for a number, with arrows to step. |
| [PasswordInput](docs/PasswordInput.md) | A field for a password, with a button that shows it. |
| [RadioGroup](docs/RadioGroup.md) | One of several, all in sight, each with its label. |
| [RowText](docs/RowText.md) | A text in a table row that is changed where it stands. |
| [SegmentedControl](docs/SegmentedControl.md) | One of a few, as buttons side by side. |
| [Switch](docs/Switch.md) | Something that is on or off, and counts at once. |
| [Textarea](docs/Textarea.md) | A field for a text of several lines. |
| [TextInput](docs/TextInput.md) | A field for a text of one line. |

### Tables, lists and data

| Component | What it is |
| --- | --- |
| [Accordion](docs/Accordion.md) | A line that opens to show more. |
| [EditableText](docs/EditableText.md) | A text that asks for a new value when it is clicked. |
| [Facts](docs/Facts.md) | What is known about one thing: a line for each, with its name and its value. |
| [Figure](docs/Figure.md) | A number that counts, with what it is. |
| [Image](docs/Image.md) | A picture that keeps its room while it loads. |
| [List](docs/List.md) | A few lines below one another, with a rule between them. |
| [OrderedList](docs/OrderedList.md) | Rows in an order that the user sets, with arrows or by the number of the place. |
| [PageSelector](docs/PageSelector.md) | The page of a long list, with arrows to the one before and the next. |
| [RowPlace](docs/RowPlace.md) | The place of a table row, as a number that can be changed and two arrows. |
| [Scrollable](docs/Scrollable.md) | A part of a page or a window that scrolls on its own. |
| [SkeletonCards](docs/SkeletonCards.md) | Stands in for the cards of a list while they load. |
| [SkeletonRows](docs/SkeletonRows.md) | Stands in for the rows of a table while they load. |
| [Table](docs/Table.md) | A table whose titles stay in view, for ordinary rows and cells. |
| [Timeline](docs/Timeline.md) | What happened, one after the other, along a line. |

### Dates

| Component | What it is |
| --- | --- |
| [Calendar](docs/Calendar.md) | A month to choose a day from, or a year to choose a month from. |
| [DatePicker](docs/DatePicker.md) | A field for a day or a month, with a calendar. |
| [DateSwitch](docs/DateSwitch.md) | The day or the month a page is about, with arrows to the one before and the next. |
| [MonthGrid](docs/MonthGrid.md) | A month over the whole width, with room in each day for what the app has there. |

### Feedback

| Component | What it is |
| --- | --- |
| [Alert](docs/Alert.md) | A message that stands on the page. |
| [Badge](docs/Badge.md) | A few words with a ground: a state, a tag, a count. |
| [Loader](docs/Loader.md) | A ring that turns while something loads. |
| [Overlay](docs/Overlay.md) | Covers its parent while that can't be used. |
| [Progress](docs/Progress.md) | How much of something is done, with a text on it. |
| [Skeleton](docs/Skeleton.md) | Stands in for something that loads, or covers it meanwhile. |
| [SkeletonTable](docs/SkeletonTable.md) | Stands in for a whole table or list while it loads. |
| [Tooltip](docs/Tooltip.md) | A few words beside something, under the mouse or with the focus. |

### Menus

| Component | What it is |
| --- | --- |
| [Dropdown](docs/Dropdown.md) | A button that opens a small panel, for filters for example. |
| [Menu](docs/Menu.md) | A button that opens a list of things to do. |

### Windows

| Component | What it is |
| --- | --- |
| [Modals](docs/Modals.md) | Shows the windows that `modals` opens, and the questions it asks. |

### Notifications

| Component | What it is |
| --- | --- |
| [Notification](docs/Notification.md) | One message with a coloured edge, on its own in a page. |
| [Notifications](docs/Notifications.md) | Shows what `notifications` has to say, at the edge of the screen. |

### Charts

| Component | What it is |
| --- | --- |
| [BarList](docs/BarList.md) | Compares things that have a name: a bar for each, with its number beside it. |
| [ChartFrame](docs/ChartFrame.md) | A chart under its title, with a button that shows its numbers as a table. |
| [ColumnChart](docs/ColumnChart.md) | Numbers over time as columns, with areas and lines to compare them with. |

### Touch

| Component | What it is |
| --- | --- |
| [Press](docs/Press.md) | Makes everything that is touched answer at once, on a phone. |

<!-- end -->

## Functions

| Function | What it does |
| --- | --- |
| [modals](docs/Modals.md#modals-1) | Opens windows, and asks: `alert`, `confirm`, `prompt`, `select` |
| [notifications](docs/Notifications.md#notifications-1) | Says that something worked, or not |
| [pickPeriod, nextPeriod](docs/Calendar.md#a-period) | A first and a last day |
| [RowOrder](docs/RowPlace.md#roworder) | The order of table rows that the user sets |
| [setTexts](docs/functions.md#settexts) | The words of the components, in the language of the app |
| [fieldsAreValid](docs/functions.md#fieldsarevalid) | Whether all fields took what is in them |
| [hotkeys](docs/functions.md#hotkeys) | Keys that work while a component is there |
| [onScan](docs/functions.md#onscan) | Codes from a hand scanner |
| [inView](docs/functions.md#inview) | Whether an element can be seen |
| [onPhone](docs/functions.md#onphone) | Whether this is a phone |
| [reset](docs/functions.md#reset) | Closes everything, for tests |

## Guides

| Guide | What it is about |
| --- | --- |
| [Shared](docs/shared.md) | Margins, sizes, colours, values: what all components have in common |
| [Layout](docs/layout.md) | What stays in view, and what scrolls |
| [Phones](docs/phones.md) | What is different there |
| [Coming from svelteui](docs/svelteui.md) | What is called differently here |
| [Changelog](CHANGELOG.md) | What is new in each version |

## Theme

All colours, sizes and radii are variables in [theme.css](src/lib/theme.css), with what each is for. An app sets its own after importing it:

```css
:root {
	--ui-background: #10151c;
	--ui-accent-fill: #087f5b;  /* and fill-hover, on, ink, line, solid, tint, tint-hover */
	--ui-title-weight: 700;
}
```

Dark is the default. A light theme needs nothing but other variables: [light.css](src/example/light.css) is a start.

## Good to know

- **In the browser only.** Windows and notifications are kept once per page, not per user: don't open them while rendering on a server.
- **One copy per page.** With two versions of the package installed, what one opens the other does not show. `pnpm why -r @viancorp/ui` lists them.

### Browsers

Safari and iOS 15.4, Chrome and Edge 98, Firefox 94, if the app is built for them (`build.target`). What is lost in older ones:

| Below | What is lost |
| --- | --- |
| Safari 15.5, Chrome 102, Firefox 112 (`inert`) | A screen reader can read what is behind a window. Focus and Tab stay inside all the same |
| Safari 16 (`overscroll-behavior`) | The page behind a window can scroll along at its end |
| Chrome 108, Firefox 101 (`dvh`) | On a phone a page is a little higher than what the browser's own bars leave |

## Work on it

`corepack pnpm install`, then in `packages/ui`:

| Command | What it does |
| --- | --- |
| `pnpm dev` | Every component in every state, on http://127.0.0.1:3010 |
| `pnpm check` | Types |
| `pnpm test` | Logic, the readmes, and that nothing is too new for the browsers above |
| `pnpm test:browser` | Behaviour, in Chromium |
| `pnpm readmes` | Writes the tables of parameters and the list of components from the code |

A push to master runs all tests, and publishes the version in `package.json` if it is not on npmjs.com yet. Its changes are in the [changelog](CHANGELOG.md). Never `npm publish`: only pnpm takes the paths to `dist` from `publishConfig`.

## License

All rights reserved.
