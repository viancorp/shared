# Coming from svelteui

What is called or written differently here.

| svelteui | here |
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
| `Button color="white" variant="light"` | `Button color="dark"` |
| `Group direction="column"` | `Stack align="center"` |
| `Accordion` + `Accordion.Item value` | each `Accordion` on its own, with `open` and `{#snippet control()}` |
| `ChipGroup multiple` | `ChipGroup` always takes several, `RadioGroup` one |
| `NumberInput defaultValue`, `PrettyNumberInput` | `value`, `buttons="sides"` |
| `Menu` with `slot="control"` | `{#snippet control(attributes)}`. With fields in it: `Dropdown` |
| `Progress label tween size={25}` | `Progress label` |
| `use:io` and its `change` event | `{@attach inView(seen => ...)}` |
| `EditableText` on double click | `on="dblclick"` |
| `Autocomplete data`, `on:change` | `items`, `onselect`. `takesFirst` for Enter as it was |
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

---

[All components](../README.md#components)
