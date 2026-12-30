# Changelog

While it is 0.x, a new minor version may change names, props or variables. It says so under "Changed", with what to write in place of the old.

## Unreleased

- `Calendar`, `DatePicker` and `pickPeriod`: a click on the month or the year in the title opens twelve months or years to choose from.
- New texts: `previousYear`, `nextYear`, `previousYears`, `nextYears`, `chooseMonth`, `chooseYear`.
- Windows: no clicks for 0.4 seconds after opening, for the second click of a double click. The cross stays in view while the window scrolls.
- New: `WindowTop`, the top of a long window that stays in view. New variable: `--ui-table-header-top`.
- New: `onScan` for hand scanners, with `isCode` for `modals.prompt` and `EditableText`, and `data-code` for fields.
- New: `OrderedList`, rows with arrows and a number to change their order. New texts: `place`, `moveUp`, `moveDown`.
- New: `ColumnChart`, `BarList` and `ChartFrame`. New texts: `showTable`, `showChart`, `total`. New variables: `--ui-chart-...`.
- Windows: one that throws an error says so and can be closed, without its question. The page and the other windows live on. New text: `crashed`.
- New: `RowOrder` and `RowPlace`, the same for the rows of a `Table`, which marks the row with `data-moved`.

## 0.1.0

The first version, for haven's staff apps. [README.md](README.md) has a table for coming from svelteui.
