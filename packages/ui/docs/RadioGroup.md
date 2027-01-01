# RadioGroup

Single selection as radio buttons.

## Example

```svelte
<script lang="ts">
	import {RadioGroup} from '@viancorp/ui';

	let speed = $state(33);
</script>

<RadioGroup bind:value={speed} items={[{value: 33, label: '33 rpm'}, {value: 45, label: '45 rpm'}]} label="Speed"/>
```

## Props

<!-- props: RadioGroupProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | [`Choice`](shared.md#choice)`[]` | **required** | Options. |
| `value` | `string` \| `number` \| `null` | | Selected value. Bindable. |
| `label` | `string` | | Label. |
| `size` | [`Size`](shared.md#size-and-length) | `'sm'` | Size. |
| `spacing` | [`Length`](shared.md#size-and-length) | | Gap between options. |
| `disabled` | `boolean` | `false` | Disables all options. |

| Event | Type | Description |
| --- | --- | --- |
| `onchange` | `(value: string \| number) => void` | Called with the new value. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
