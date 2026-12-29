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
| Safari 14.1, Chrome 87, Firefox 78 | Safari 15.4, Chrome 98, Firefox 94 |

Fixed: `modals.select` starts with `initialValue` also if that is `0` or an empty text.

New:

- `Calendar`, `DatePicker` and `pickPeriod`: a click on the month or the year in the title opens twelve months or years to choose from.
- Texts: `previousYear`, `nextYear`, `previousYears`, `nextYears`, `chooseMonth`, `chooseYear`.
- Windows: no clicks for 0.4 seconds after opening, for the second click of a double click. The cross stays in view while the window scrolls.
- `WindowTop`, the top of a long window that stays in view. Variable `--ui-table-header-top`.
- `onScan` for hand scanners, with `isCode` for `modals.prompt` and `EditableText`, and `data-code` for fields.

## 0.1.0

The first version, for haven's staff apps. [README.md](README.md) has a table for coming from svelteui.
