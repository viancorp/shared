# Switch

Toggle switch.

## Example

```svelte
<script lang="ts">
	import {Switch} from '@viancorp/ui';

	let isPublic = $state(true);
</script>

<Switch bind:checked={isPublic} label="Visible for all"/>
```

## Props

<!-- props: SwitchProps -->

| Prop | Type | Description |
| --- | --- | --- |
| `checked` | `boolean` \| `null` | Checked state. Bindable. |
| `label` | `string` | Label. |

| Event | Type | Description |
| --- | --- | --- |
| `onchange` | `(checked: boolean) => void` | Called with the new state. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<input>`.

<!-- end -->

## Notes

- Set `aria-label` if there is no `label`.

---

[All components](../README.md#components)
