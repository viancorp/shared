# Calendar

A month to choose a day from, or a year to choose a month from.

## Example

```svelte
<script lang="ts">
	import {Calendar} from '@viancorp/ui';

	let day = $state(new Date());
</script>

<Calendar bind:value={day} max={new Date()}/>
```

## Parameters

<!-- props: CalendarProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `Date` \| `null` | | The chosen day. Also `bind:value`. |
| `range` | `[Date \| null, Date \| null]` | | First and last day of a period. It may still have no end. |
| `unit` | `'day'` \| `'month'` | `'day'` | What is chosen. A month is its first day. |
| `autofocus` | `boolean` | `false` | Puts the cursor on the chosen day. |
| `min` | `Date` \| `null` | | The first day that can be chosen. |
| `max` | `Date` \| `null` | | The last day that can be chosen. |
| `marked` | `(date: Date) => boolean` | | Days that stand out, but can be chosen. |
| `underlined` | `(date: Date) => boolean` | | Days with a line below, for a second reason to stand out. |
| `locale` | `string` | that of the page | Language of the names. The page's own if not given. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(date: Date) => void` | The day that was chosen, or the first day of the month. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## A period

`nextPeriod` is for a calendar that stays on the page: the first click is the first day, the second the last. An earlier day becomes the new first one, the same day twice is a period of one day.

```svelte
<Calendar onchange={date => period = nextPeriod(period, date)} range={period}/>
```

`pickPeriod` asks for one in a window. It takes `min`, `max`, `marked`, `underlined` and `locale`, and gives `undefined` when it was cancelled:

```ts
const period = await pickPeriod({max: new Date()});  // [Date, Date] | undefined
```

## Notes

- The month and the year in the title open twelve months or years. Choosing one leads to its days; `onchange` speaks only for a day. Escape goes back to the days.
- `marked` days have a yellow ground, `underlined` ones a line below. Neither keeps a day from being chosen.
- The arrow keys go from day to day, Page up and down from month to month.
- A field that opens it is a [DatePicker](DatePicker.md). A month over the whole width, with room in its days, is a [MonthGrid](MonthGrid.md).
- All its dates are at midnight.

---

[All components](../README.md#components)
