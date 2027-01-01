# ChipGroup

Any number of things to choose, all in sight.

## Example

```svelte
<script lang="ts">
	import {ChipGroup} from '@viancorp/ui';

	let formats = $state(['lp']);
</script>

<ChipGroup bind:value={formats} items={[{value: 'lp', label: 'LP'}, {value: 'cd', label: 'CD'}, {value: 'tape', label: 'Tape'}]} label="Formats"/>
```

## Parameters

<!-- props: ChipGroupProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | [`Choice`](shared.md#things-to-choose-from)`[]` | **required** | What there is to choose from. |
| `value` | `string \| number[]` \| `null` | | The chosen ones. Also `bind:value`. |
| `color` | [`Color`](shared.md#colours) | `'accent'` | Of those that are chosen. |
| `label` | `string` | | Above them. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'sm'` | Of each of them. |
| `spacing` | [`Length`](shared.md#sizes-and-lengths) | | Between the choices. |
| `disabled` | `boolean` | `false` | None of them can be chosen. A single one says so in `items`. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(value: string \| number[]) => void` | All that are chosen now. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- `onchange` gives all that are chosen.
- For one of several there are [RadioGroup](RadioGroup.md) and [SegmentedControl](SegmentedControl.md).

---

[All components](../README.md#components)
