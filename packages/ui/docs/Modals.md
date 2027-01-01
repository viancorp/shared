# Modals

Shows the windows that `modals` opens, and the questions it asks.

## Example

```svelte
<script lang="ts">
	import {Modals} from '@viancorp/ui';
</script>

<!-- src/routes/+layout.svelte -->
<Modals/>
```

## Parameters

<!-- props: ModalsProps -->

It takes no parameters.

<!-- end -->

## modals

```ts
import {modals} from '@viancorp/ui';

await modals.alert('Not found', {message: 'There is no such album', color: 'red'});

if (await modals.confirm('Remove the album?', {danger: true})) remove();

const name = await modals.prompt('Name', {initialValue: 'Blue Train'});
const count = await modals.prompt('How many', {isNumber: true, min: 1});
const size = await modals.select('Size', ['7', '12']);

const album = await modals.open(AlbumWindow, {id}, {title: 'Album', size: 'sm'}).onClose;
```

| Function | What it does |
| --- | --- |
| `alert(title, options)` | Tells something |
| `confirm(title, options)` | Asks yes or no: `true` or `false` |
| `prompt(title, options)` | Asks for a text, or for a number with `isNumber`. Then it closes only with a number |
| `select(title, items, options)` | Asks for one of [several](shared.md#things-to-choose-from) |
| `open(component, props, options)` | Opens a window of the app. Its `onClose` is a promise of the answer, its `close` closes it |
| `full(component, props, options)` | The same over the whole screen |
| `beforeClose(mayClose)` | In a window, while it starts: asks before the user closes it |
| `close(id, answer)` | Closes a window without asking |
| `closeAll()` | Closes all, from the top, without asking |
| `any()`, `count()` | Whether a window is open, and how many |
| `autoFillPrompt(text)` | Answers the question on top, for a code read by the camera for example |

**Cancelled is `undefined`**, for all of them: the cross, Escape, Back, a click beside the window, or "Cancel". Only `confirm` gives `false`.

[`pickPeriod`](Calendar.md#a-period) asks for a first and a last day.

### ModalOptions

Of `open` and `full`.

<!-- type: ModalOptions -->

| Name | Type | What it does |
| --- | --- | --- |
| `title` | `string` | Name of the window for screen readers. It is not shown. |
| `size` | [`Size`](shared.md#sizes-and-lengths) \| `'full'` \| `'auto'` \| `number` | How wide it is: `auto` as its contents, `full` the whole screen, a number in pixels. |
| `centered` | `boolean` | In the middle of the screen. Otherwise at the top. |
| `withCloseButton` | `boolean` \| `'above'` | The cross lies over the top right corner of the contents. `above` gives it a row of its own, for contents that have something there. |

<!-- end -->

### AlertOptions

<!-- type: AlertOptions -->

| Name | Type | What it does |
| --- | --- | --- |
| `message` | `string` | Below the title. |
| `color` | [`Color`](shared.md#colours) | Of the title and the button. Green if not given. |
| `okText` | `string` | On its button. |

<!-- end -->

### ConfirmOptions

<!-- type: ConfirmOptions -->

| Name | Type | What it does |
| --- | --- | --- |
| `message` | `string` | Below the title. |
| `danger` | `boolean` | A red button, for what can't be undone. |
| `yesText` | `string` | On the button that says yes. |
| `noText` | `string` | On the button that says no. |
| `signal` | `AbortSignal` | Takes the question away when there is nothing to ask any more. That is a no. |

<!-- end -->

### PromptOptions

`isNumber` asks for a number. `min`, `max`, `precision` and `nullable` go with it.

<!-- type: NumberPromptOptions -->

| Name | Type | What it does |
| --- | --- | --- |
| `nullable` | `boolean` | May be left empty: that is `null`. |
| `initialValue` | `string` \| `number` \| `null` | What is in the field at the start. |
| `isCode` | `boolean` | Asks for a code: a scanner may type it. See `onScan`. |
| `message` | `string` | Below the title. |
| `label` | `string` | Of the field. |
| `confirmText` | `string` | On the button that takes the answer. |
| `cancelText` | `string` | On the button that cancels. |
| `min` | `number` | The smallest number it takes. Below 0 phones show the keyboard with letters: the one with numbers has no minus on an iPhone. |
| `max` | `number` | The largest number it takes. |
| `precision` | `number` | Digits after the point. Only whole numbers if not given. |

<!-- end -->

### SelectOptions

<!-- type: SelectOptions -->

| Name | Type | What it does |
| --- | --- | --- |
| `initialValue` | `Value` \| `null` | The first one if not given. |
| `message` | `string` | Below the title. |
| `label` | `string` | Of the field. |
| `confirmText` | `string` | On the button that takes the answer. |
| `cancelText` | `string` | On the button that cancels. |

<!-- end -->

## A window of the app

It is a component that takes `close`. TypeScript knows its props and its answer:

```svelte
<script lang="ts">
	import {Button, modals, TextInput, type WindowProps} from '@viancorp/ui';

	interface Props extends WindowProps<string> { title: string }

	let {title, close}: Props = $props();

	let next = $state('');

	// Asks before the user closes it. `close(next)` from code does not ask.
	modals.beforeClose(() => !next || modals.confirm('Leave without saving?'));
</script>

<TextInput autofocus bind:value={next} label={title}/>
<Button mt="md" onclick={() => close(next)}>Save</Button>
```

A window of the whole screen has its name, or its button to save, in a [TopBar](TopBar.md): that is one line with the cross.

## Notes

- `<Modals/>` stands once, in the root layout.
- `$modals` is the list of the open windows, the one on top comes last. Each has its `id`, and its `kind`: a `message` (`alert`), a `question` (`confirm`, `prompt`, `select`, calendars), or a `window` of the app.
- A window takes the focus: the field with `autofocus`, its text selected, or else the window itself, never a button. A scanner ends with Enter and would press it. Nothing behind the window can take the focus.
- **The second click of a double click does nothing**: a window that has just opened takes no clicks for 0.4 seconds, and a click at the place where one has just closed is dropped. The keyboard works at once.
- The cross stays in view while a window scrolls. It lies over the top right corner; `withCloseButton: 'above'` gives it a row of its own.
- A field in a window that closes loses the cursor first, so `onblur`, `onchange` and `bind:` have the last word that was typed.
- **Back** closes the window on top, each has its own step in the history. That works with SvelteKit 3.
- **When the page changes, windows stay open.** If they should go with the page, call `modals.closeAll()` in `beforeNavigate`.
- A window that throws an error shows the text `crashed` in place of its contents, closes without a question, and counts as cancelled. The page and the other windows live on. The error goes to `handleError` of SvelteKit.
- On a phone a window that is not the whole screen lies at the bottom, above the keyboard, and a finger pulls it down to close it.
- Don't open one while rendering on a server: windows are kept once per page, not per user.

---

[All components](../README.md#components)
