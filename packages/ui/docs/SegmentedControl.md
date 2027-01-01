# SegmentedControl

One of a few, as buttons side by side.

## Example

```svelte
<script lang="ts">
	import {SegmentedControl} from '@viancorp/ui';

	let view = $state('covers');
</script>

<SegmentedControl bind:value={view} items={[{value: 'covers', label: 'Covers'}, {value: 'list', label: 'List'}]}/>
```

## Parameters

<!-- props: SegmentedControlProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | [`Choice`](shared.md#things-to-choose-from)`[]` | **required** | What there is to choose from. |
| `value` | `string` \| `number` \| `null` | | The chosen one. Also `bind:value`. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'sm'` | Of its buttons. |
| `vertical` | `boolean` | `false` | One below the other. |
| `disabled` | `boolean` | `false` | Shows the choice, but it can't be changed. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(value: string \| number) => void` | The value that was chosen. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- It is for what changes the page: a view, a period. In a form there is [RadioGroup](RadioGroup.md).

---

[All components](../README.md#components)
