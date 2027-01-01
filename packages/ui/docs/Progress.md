# Progress

Progress bar with text.

## Example

```svelte
<script lang="ts">
	import {Progress} from '@viancorp/ui';

	let count = $state(3);
</script>

<Progress color={count === 10 ? 'green' : 'accent'} label="{count} of 10" value={count * 10}/>
```

## Props

<!-- props: ProgressProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | **required** | Progress, 0 to 100. |
| `label` | `string` | **required** | Text on the bar. |
| `color` | [`Color`](shared.md#color) | `'accent'` | Colour. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
