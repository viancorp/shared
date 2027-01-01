# Checkbox

A box to tick, with its label.

## Example

```svelte
<script lang="ts">
	import {Checkbox} from '@viancorp/ui';

	let isLive = $state(false);
</script>

<Checkbox bind:checked={isLive} label="Live recording"/>
```

## Parameters

<!-- props: CheckboxProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `checked` | `boolean` \| `null` | | Changes only when someone clicks. To be able to refuse: `bind:checked={() => checked, ask}`. Also `bind:checked`. |
| `indeterminate` | `boolean` | `false` | Neither on nor off: some of the things it stands for are. |
| `label` | `string` | | Beside the box. A click on it counts too. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'md'` | Of the box and its label. |
| `color` | [`Color`](shared.md#colours) | `'accent'` | Of the box when it is on. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `mark` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | An icon in place of the tick. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(checked: boolean) => void` | Whether it is on now. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<input>`.

<!-- end -->

## Notes

- Without a `label` it needs an `aria-label`.
- For a setting that counts at once there is [Switch](Switch.md), for any number of things [ChipGroup](ChipGroup.md).

---

[All components](../README.md#components)
