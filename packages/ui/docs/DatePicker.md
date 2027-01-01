# DatePicker

A field for a day or a month, with a calendar.

## Example

```svelte
<script lang="ts">
	import {DatePicker} from '@viancorp/ui';

	let released = $state<Date | null>(null);
</script>

<DatePicker bind:value={released} label="Released" nullable/>
```

## Parameters

<!-- props: DatePickerProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `Date` \| `null` | | The chosen day. Also `bind:value`. |
| `nullable` | `boolean` | | May be emptied: in the calendar, or with a right click. |
| `unit` | `'day'` \| `'month'` | `'day'` | With `month` a month is chosen, and the value is its first day. |
| `format` | `(date: Date) => string` | | How it is written. 31/12/26 or what the language makes of it, if not given, and a month as "December 2026". |
| `mode` | `'input'` \| `'title'` | `'input'` | `title` shows the day as a heading. |
| `label` | `string` | | Above the field. |
| `error` | `string` \| `boolean` \| `null` | | The text below the field that says what is wrong. `true` only colours the field. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'sm'` | How high it is, and how large its text. |
| `width` | [`Length`](shared.md#sizes-and-lengths) | | As wide as that. Otherwise it fills its place, and a day is as wide as it is written. |
| `min` | `Date` \| `null` | | The first day that can be chosen. |
| `max` | `Date` \| `null` | | The last day that can be chosen. |
| `marked` | `(date: Date) => boolean` | | Days that stand out, but can be chosen. |
| `underlined` | `(date: Date) => boolean` | | Days with a line below, for a second reason to stand out. |
| `locale` | `string` | that of the page | Language of the names. The page's own if not given. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(date: Date \| null) => void` | The new day, at midnight. Not if the value is that already. The same day counts if the value has a time: it is midnight now. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<button>`.

<!-- end -->

## Notes

- It is as wide as what it writes. `width="100%"` fills its place.
- `mode="title"` shows the day as a heading, for the day a page is about. With arrows beside it that is a [DateSwitch](DateSwitch.md).
- `marked` days have a yellow ground in the calendar, `underlined` ones a line below.

---

[All components](../README.md#components)
