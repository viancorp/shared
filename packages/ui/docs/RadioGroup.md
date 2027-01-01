# RadioGroup

One of several, all in sight, each with its label.

## Example

```svelte
<script lang="ts">
	import {RadioGroup} from '@viancorp/ui';

	let speed = $state(33);
</script>

<RadioGroup bind:value={speed} items={[{value: 33, label: '33 rpm'}, {value: 45, label: '45 rpm'}]} label="Speed"/>
```

## Parameters

<!-- props: RadioGroupProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | [`Choice`](shared.md#things-to-choose-from)`[]` | **required** | What there is to choose from. |
| `value` | `string` \| `number` \| `null` | | The chosen one. To be able to refuse a choice: `bind:value={() => value, ask}`. Also `bind:value`. |
| `label` | `string` | | Above them. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'sm'` | Of each of them. |
| `spacing` | [`Length`](shared.md#sizes-and-lengths) | | Between the choices. |
| `disabled` | `boolean` | `false` | None of them can be chosen. A single one says so in `items`. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(value: string \| number) => void` | The value that was chosen. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- As buttons side by side: [SegmentedControl](SegmentedControl.md). Several at once: [ChipGroup](ChipGroup.md). A long list: [NativeSelect](NativeSelect.md).

---

[All components](../README.md#components)
