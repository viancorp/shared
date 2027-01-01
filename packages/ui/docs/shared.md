# What all components share

## Margins, paddings and widths

| Parameter | What it does |
| --- | --- |
| `m`, `mx`, `my`, `mt`, `mr`, `mb`, `ml` | Margins: all, left and right, top and bottom, top, right, bottom, left |
| `p`, `px`, `py`, `pt`, `pr`, `pb`, `pl` | Paddings, in the same way |
| `width`, `minWidth`, `maxWidth` | Widths, padding included |

Each is a [`Length`](#sizes-and-lengths). All components that are one box have them. Parts of something, such as `List.Item`, have neither.

```svelte
<Button mt="md" px={40} width="100%">Save</Button>
```

## Sizes and lengths

A `Size` is `'xs'`, `'sm'`, `'md'`, `'lg'` or `'xl'`. A `Length` is one of these, a number of pixels, or any CSS length (`'2em'`, `'50%'`).

| Pixels | `xs` | `sm` | `md` | `lg` | `xl` |
| --- | --- | --- | --- | --- | --- |
| Margins, paddings, `spacing` | 10 | 12 | 16 | 20 | 24 |
| `radius` | 2 | 4 | 8 | 16 | 32 |
| Text | 12 | 14 | 16 | 18 | 20 |

They are variables of [theme.css](../src/lib/theme.css), some of them larger on a phone.

## Colours

A `Color` is a name from the palette, or any CSS colour: `#8a5a2b`, `rgb(...)`, `Tomato`.

The palette: `accent`, `dark`, `gray`, `red`, `pink`, `grape`, `violet`, `indigo`, `blue`, `cyan`, `teal`, `green`, `lime`, `yellow`, `orange`.

Text on a colour can be read in every variant. Only the value of a `var(...)` can't be known: it fills, with the text colour of the page.

## class, style and attributes

Everything a component does not know goes to its element, with `class` and `style`: `id`, `title`, `onclick`, `aria-label`, `data-...`, `{@attach}`.

In fields `class` and `style` go to the frame or the label, and the rest (`autocomplete`, `aria-label`, `onclick`) to the real `<input>`, `<select>` or `<button>`.

## Values

A value is `value` (`checked`, `page`, `month`). `onchange` gives the new one, not the event of the browser. Nearly all of them can be bound: `bind:value`. All other events (`oninput`, `onblur`, `onkeydown`) are those of the browser.

| `onchange` gives | Components |
| --- | --- |
| A text, once the user has finished | [TextInput](TextInput.md), [PasswordInput](PasswordInput.md), [Textarea](Textarea.md), [RowText](RowText.md) |
| `true` or `false` | [Checkbox](Checkbox.md), [Switch](Switch.md) |
| The value of one of the `items` | [NativeSelect](NativeSelect.md), [RadioGroup](RadioGroup.md), [SegmentedControl](SegmentedControl.md). [ChipGroup](ChipGroup.md): all that are chosen |
| A number | [NumberInput](NumberInput.md), [PageSelector](PageSelector.md) |
| A `Date` | [Calendar](Calendar.md), [DatePicker](DatePicker.md), [DateSwitch](DateSwitch.md), [MonthGrid](MonthGrid.md) |
| A text, or a number with `isNumber` | [EditableText](EditableText.md) |

[Autocomplete](Autocomplete.md) has `bind:value` and `onselect` in place of it.

**Refusing a change**: with `value={x} onchange={...}` a field shows the user's choice until `x` changes. If the app may say no, bind to a function. Then the field always shows `x`:

```svelte
<NativeSelect bind:value={() => status, askFirst} items={['open', 'closed']}/>
```

## Things to choose from

`items` is a list of `Choice`: a value alone, which is its own label, or an object.

<!-- type: ChoiceWithLabel -->

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `Value` | **required** | What `value` and `onchange` have. |
| `label` | `string` | | The value itself if not given. |
| `disabled` | `boolean` | | It can be seen, but not chosen. |

<!-- end -->

```svelte
<NativeSelect items={['S', 'M', 'L']}/>
<NativeSelect items={[{value: 1, label: 'January'}, {value: 2, label: 'February', disabled: true}]}/>
```

## Icons

Icons of `1em`, as those of Iconify, get their size from the [Button](Button.md) or [ActionIcon](ActionIcon.md) they stand in. A `width` and `height` of their own stay, and an app's own `svg {...}` counts more.

## Types

Each component exports the type of its parameters: `ButtonProps`, `NumberInputProps`.

---

[All components](../README.md#components)
