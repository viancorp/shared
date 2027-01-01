# DateSwitch

Day or month with previous and next buttons.

## Example

```svelte
<script lang="ts">
	import {DateSwitch} from '@viancorp/ui';

	let day = $state(new Date());
</script>

<DateSwitch bind:value={day} max={new Date()}/>
```

## Props

<!-- props: DateSwitchProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date` | **required** | Current day. Bindable. |
| `unit` | `'day'` \| `'month'` | `'day'` | Switches days or months. A month is its first day. |
| `format` | `(date: Date) => string` | | Date format. |
| `min` | `Date` \| `null` | | First selectable day. |
| `max` | `Date` \| `null` | | Last selectable day. |
| `marked` | `(date: Date) => boolean` | | Highlights days. |
| `underlined` | `(date: Date) => boolean` | | Underlines days. |
| `locale` | `string` | | Language of month and day names. |

| Event | Type | Description |
| --- | --- | --- |
| `onchange` | `(date: Date) => void` | Called with the new day. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

## Notes

- The left and right arrow keys also switch.

---

[All components](../README.md#components)
