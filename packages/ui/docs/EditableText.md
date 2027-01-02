# EditableText

Text that opens a prompt on click.

## Example

```svelte
<script lang="ts">
	import {EditableText} from '@viancorp/ui';

	let title = $state('Blue Train');
	let year = $state(1957);
</script>

<EditableText onchange={next => title = next} value={title}>{title}</EditableText>

<EditableText isNumber min={1900} onchange={next => year = next} value={year}>{year}</EditableText>
```

## Props

<!-- props: EditableTextProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` \| `number` \| `null` | | Initial value of the prompt. |
| `items` | [`Choice`](shared.md#choice)`[]` | | Options. Shows a select instead of an input. |
| `isNumber` | `boolean` | | Number input. |
| `nullable` | `boolean` | | Allows an empty number, returned as `null`. Requires `value`. |
| `isCode` | `boolean` | | Accepts barcode scanner input. See `onScan`. |
| `on` | `'click'` \| `'dblclick'` | `'click'` | Event that opens the prompt. |
| `disabled` | `boolean` | `false` | Disables editing. |
| `min` | `number` | | Minimum. |
| `max` | `number` | | Maximum. |
| `precision` | `number` | | Number of decimals. Default: 0. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

| Event | Type | Default | Description |
| --- | --- | --- | --- |
| `onchange` | `(value: string \| number \| null) => void` | **required** | Called with the new value. Not called if it is the same as `value`. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<button>`.

<!-- end -->

---

[All components](../README.md#components)
