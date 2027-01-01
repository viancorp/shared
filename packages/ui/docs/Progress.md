# Progress

How much of something is done, with a text on it.

## Example

```svelte
<script lang="ts">
	import {Progress} from '@viancorp/ui';

	let count = $state(3);
</script>

<Progress color={count === 10 ? 'green' : 'accent'} label="{count} of 10" value={count * 10}/>
```

## Parameters

<!-- props: ProgressProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `number` | **required** | 0 to 100. |
| `label` | `string` | **required** | What it says: `3 of 10`. |
| `color` | [`Color`](shared.md#colours) | `'accent'` | Of the part that is done. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

---

[All components](../README.md#components)
