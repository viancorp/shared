# Calendar

Inline calendar to select a day or month.

## Example

```svelte
<script lang="ts">
	import {Calendar} from '@viancorp/ui';

	let day = $state(new Date());
</script>

<Calendar bind:value={day} max={new Date()}/>
```

## Props

<!-- props: CalendarProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date` \| `null` | | Selected day. Bindable. |
| `range` | `[Date \| null, Date \| null]` | | Selected period: first and last day. |
| `unit` | `'day'` \| `'month'` | `'day'` | Selects a day or a month. A month is its first day. |
| `autofocus` | `boolean` | `false` | Focuses the selected day. |
| `min` | `Date` \| `null` | | First selectable day. |
| `max` | `Date` \| `null` | | Last selectable day. |
| `marked` | `(date: Date) => boolean` | | Highlights days. |
| `underlined` | `(date: Date) => boolean` | | Underlines days. |
| `locale` | `string` | page language | Language of month and day names. |

| Event | Type | Description |
| --- | --- | --- |
| `onchange` | `(date: Date) => void` | Called with the selected day. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

## nextPeriod

Updates a period after a click: first day, then last day.

```svelte
<Calendar onchange={date => period = nextPeriod(period, date)} range={period}/>
```

## pickPeriod

Opens a calendar to select a period. Returns `undefined` if cancelled. Options: `min`, `max`, `marked`, `underlined`, `locale`.

```ts
const period = await pickPeriod({max: new Date()});  // [Date, Date] | undefined
```

---

[All components](../README.md#components)
