# Checkbox

Checkbox with label.

## Example

```svelte
<script lang="ts">
	import {Checkbox} from '@viancorp/ui';

	let isLive = $state(false);
</script>

<Checkbox bind:checked={isLive} label="Live recording"/>
```

## Props

<!-- props: CheckboxProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` \| `null` | | Checked state. Bindable. |
| `indeterminate` | `boolean` | `false` | Indeterminate state. |
| `label` | `string` | | Label. |
| `size` | [`Size`](shared.md#size-and-length) | `'md'` | Size. |
| `color` | [`Color`](shared.md#color) | `'accent'` | Colour when checked. |

| Snippet | Type | Description |
| --- | --- | --- |
| `mark` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Icon instead of the check mark. |

| Event | Type | Description |
| --- | --- | --- |
| `onchange` | `(checked: boolean) => void` | Called with the new state. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<input>`.

<!-- end -->

## Notes

- Set `aria-label` if there is no `label`.

---

[All components](../README.md#components)
