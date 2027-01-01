# DateSwitch

The day or the month a page is about, with arrows to the one before and the next.

## Example

```svelte
<script lang="ts">
	import {DateSwitch} from '@viancorp/ui';

	let day = $state(new Date());
</script>

<DateSwitch bind:value={day} max={new Date()}/>
```

## Parameters

<!-- props: DateSwitchProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `Date` | **required** | The day that is shown. Also `bind:value`. |
| `unit` | `'day'` \| `'month'` | `'day'` | What it goes through. A month is its first day. |
| `format` | `(date: Date) => string` | | How the day is written. 31/12/26 or what the language makes of it, if not given, and a month as "December 2026". |
| `min` | `Date` \| `null` | | The first day that can be chosen. |
| `max` | `Date` \| `null` | | The last day that can be chosen. |
| `marked` | `(date: Date) => boolean` | | Days that stand out, but can be chosen. |
| `underlined` | `(date: Date) => boolean` | | Days with a line below, for a second reason to stand out. |
| `locale` | `string` | | Language of the names. The page's own if not given. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(date: Date) => void` | The new day, at midnight. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- A click on the day opens the calendar.
- The left and right arrow keys do the same as its arrows.
- With `unit="month"` it goes with a [MonthGrid](MonthGrid.md): an item that is held at one of its arrows turns the month.

---

[All components](../README.md#components)
