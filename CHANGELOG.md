# Changelog

While it is 0.x, a new minor version may change names, props or variables. It says so under "Changed", with what to write in place of the old.

## Unreleased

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
| Safari 14.1, Chrome 87, Firefox 78 | Safari 15.4, Chrome 98, Firefox 94 |

Fixed: `modals.select` starts with `initialValue` also if that is `0` or an empty text.

New:

- `Calendar`, `DatePicker` and `pickPeriod`: a click on the month or the year in the title opens twelve months or years to choose from.
- `min`, `max`, `precision` and `nullable` for the numbers of `modals.prompt` and `EditableText`.
- `fieldsAreValid`, and `signal` for `modals.confirm`.
- Texts: `wholeNumber`, `maxDecimals`, `atLeast`, `atMost`, `previousYear`, `nextYear`, `previousYears`, `nextYears`, `chooseMonth`, `chooseYear`.
- Windows: the second click of a double click that opens or closes one does nothing. A window that code closes takes its own question with it. The cross stays in view while the window scrolls.
- `WindowTop`, the top of a long window that stays in view. Variable `--ui-table-header-top`.
- `onScan` for hand scanners, with `isCode` for `modals.prompt` and `EditableText`, and `data-code` for fields.

## 0.1.0

The first version, for haven's staff apps. [README.md](README.md) has a table for coming from svelteui.
