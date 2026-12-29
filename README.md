# @viancorp/ui

The Svelte 5 components of the staff apps. It knows nothing of shops, rentals or Firebase, and has no words of its own.

## Use

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
	import '@viancorp/ui/theme.css';
	import {Modals, Notifications, setTexts} from '@viancorp/ui';

	let {children} = $props();

	setTexts({yes: 'Si', no: 'No', ok: 'OK', /* TypeScript lists the rest */});
</script>

<Modals/>
<Notifications/>

{@render children()}
```

Names of days and months are in the language of the page (`<html lang="it">`).

`pnpm dev` shows every component in every state on http://127.0.0.1:3010. The code of that page is in `src/example`.

## Rules that hold for all

- **Sizes** are `xs` to `xl`, or a number of pixels. **Colours** are a name from the palette (`red`, `teal`, `accent` ...) or any CSS colour.
- **Margins and paddings**: `m mx my mt mr mb ml`, `p px py pt pr pb pl`.
- **Everything else goes to the real element**: `onclick`, `autocomplete`, `aria-label`, `{@attach}`. On a field, `class` and `style` go to its frame.
- **Events of real elements are the browser's** (`TextInput`, `Textarea`, `NativeSelect`, `Checkbox`, `Switch`, `Button`). Fields made of parts give the
  new value: `NumberInput`, `DatePicker`, `SegmentedControl`, `RadioGroup`, `ChipGroup`, `EditableText`, `PageSelector`, `Calendar`.
- **Refusing a change**: with `value={x} onchange={...}` a field shows the user's choice until `x` changes. If the app may say no, bind to a function, and the field
  always shows `x`: `<NativeSelect bind:value={() => status, askFirst} .../>`. The same with `checked`.

`NumberInput` speaks once, when the user has finished: Enter, leaving the field, or a step. Not if the number is as before. An emptied field gets its number back.

## Windows

```ts
modals.open(Component, {prop: 1}, {size: 'sm'});  // the component also gets `close(answer)` and `modalID`
const answer = await modals.full(Component).onClose;

if (await modals.confirm('Title', 'Message', true)) ...   // true: red button
await modals.alert('Title', 'Message', 'red');
const text = await modals.prompt('Title', {label, initialValue});  // false if cancelled
const period = await pickPeriod();                                 // undefined if closed
```

- Cross, Escape, Back and a click beside a window close the one on top. Each has its own step in the browser's history.
- A window takes the focus when it opens: the field with `autofocus`, its text selected, or else the window itself, never a button. A barcode scanner ends with Enter and would
  press it. Nothing behind the window can take the focus.
- To ask before it closes, call this in the window's component. `close()` from code does not ask.

  ```ts
  modals.beforeClose(() => !changed || modals.confirm('Leave without saving?'));
  ```

- A field in a window that closes loses the cursor first, so `onblur`, `onchange` and `bind:` have the last word that was typed.

`hotkey` works for the window on top only: `<div {@attach hotkey([['F2', payAll, {inFields: true}]])}></div>`. Without `inFields` it is silent while the cursor is in a field.

## Notifications

```ts
notifications.success('Saved');
notifications.success('All returned', {label: 'Undo', onclick: undo});  // 6 seconds

const {success, error} = notifications.loading();
save().then(() => success('Saved')).catch(error);
```

## An own look

All colours, sizes and radii are variables in [theme.css](src/lib/theme.css). An app sets its own after importing it:

```css
:root {
	--ui-background: #10151c;
	--ui-accent-6: #0ca678;  /* 0 to 9 and tint: buttons, focus, the chosen day */
	--ui-bottom-bar: 70px;   /* notifications stay above a bar of this height */
}
```

## Coming from svelteui

| svelteui | here |
|---|---|
| `on:click`, `slot="leftIcon"` | `onclick`, `{#snippet leftIcon()}` |
| `override`, `use` | `style`, `{@attach}` |
| `colors.red500` | `var(--ui-red-5)` |
| `Card padding`, `Card.Section padding` | `Card p`, nothing on the section |
| `CustomCard` (the apps' own) | `Card` |
| `Button color="white" variant="light"` | `Button color="dark"` |
| `Group direction="column"` | `Stack align="center"` |
| `Accordion` + `Accordion.Item value` | each `Accordion` on its own, with `open` and `{#snippet control()}` |
| `ChipGroup multiple` | `ChipGroup` always takes several, `RadioGroup` one |
| `NumberInput defaultValue`, `PrettyNumberInput` | `value`, `buttons="sides"` |
| `Notification withCloseButton` | `onclose` |
| `Skeleton width={50}` (percent) | `width="50%"` |
| `DatePicker customFormat="dd/LL/yy"`, closing days | `format={date => ...}`, `marked={date => ...}` |
| `modals.open(PeriodPicker)` | `pickPeriod()` |
| `use:hotkey={[...]}` | `{@attach hotkey([...])}` |

## Work on it

| | |
|---|---|
| `pnpm check` | types |
| `pnpm test` | logic |
| `pnpm test:browser` | behaviour, in Chromium. Once before: `pnpm exec playwright install chromium`, or `CHROMIUM=/usr/bin/chromium` |

It must run on Safari 14: no `:has()`, `color-mix()`, `@layer` or `dvh`.

## Publish

Inside this workspace the apps use the source. A published package has `dist`: `publishConfig` in package.json changes the paths, which only pnpm does, so not `npm publish`.

1. Set the version. A changed name, prop or variable is a new major, or a new minor while it is 0.x.
2. `pnpm check && pnpm test && pnpm test:browser`
3. `pnpm publish`. It builds and checks `dist` first. The registry comes from the `.npmrc` of the repository: `@viancorp:registry=...`.
