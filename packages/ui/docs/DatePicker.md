# DatePicker

Field to select a day or month.

## Example

```svelte
<script lang="ts">
	import {DatePicker} from '@viancorp/ui';

	let released = $state<Date | null>(null);
</script>

<DatePicker bind:value={released} label="Released" nullable/>
```

## Props

<!-- props: DatePickerProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date` \| `null` | | Selected day. Bindable. |
| `nullable` | `boolean` | | Allows an empty value, returned as `null`. |
| `unit` | `'day'` \| `'month'` | `'day'` | Selects a day or a month. A month is its first day. |
| `format` | `(date: Date) => string` | | Date format. |
| `mode` | `'input'` \| `'title'` | `'input'` | `title`: date as a heading. |
| `label` | `string` | | Label. |
| `error` | `string` \| `boolean` \| `null` | | Error message. `true` only marks the field. |
| `size` | [`Size`](shared.md#size-and-length) | `'sm'` | Size. |
| `width` | [`Length`](shared.md#size-and-length) | | Width of the field. |
| `min` | `Date` \| `null` | | First selectable day. |
| `max` | `Date` \| `null` | | Last selectable day. |
| `marked` | `(date: Date) => boolean` | | Highlights days. |
| `underlined` | `(date: Date) => boolean` | | Underlines days. |
| `locale` | `string` | page language | Language of month and day names. |

| Event | Type | Description |
| --- | --- | --- |
| `onchange` | `(date: Date \| null) => void` | Called with the new day, at midnight. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<button>`.

<!-- end -->

---

[All components](../README.md#components)
