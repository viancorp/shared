# Switch

Something that is on or off, and counts at once.

## Example

```svelte
<script lang="ts">
	import {Switch} from '@viancorp/ui';

	let isPublic = $state(true);
</script>

<Switch bind:checked={isPublic} label="Visible for all"/>
```

## Parameters

<!-- props: SwitchProps -->

| Parameter | Type | What it does |
| --- | --- | --- |
| `checked` | `boolean` \| `null` | Changes only when someone clicks. To be able to refuse: `bind:checked={() => checked, ask}`. Also `bind:checked`. |
| `label` | `string` | Beside it. A click on it counts too. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(checked: boolean) => void` | Whether it is on now. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<input>`.

<!-- end -->

## Notes

- Without a `label` it needs an `aria-label`.
- For what is saved later with a form there is [Checkbox](Checkbox.md).

---

[All components](../README.md#components)
