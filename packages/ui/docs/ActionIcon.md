# ActionIcon

Icon button.

## Example

```svelte
<script lang="ts">
	import {ActionIcon} from '@viancorp/ui';
	import TrashIcon from './TrashIcon.svelte';
</script>

<ActionIcon color="red" label="Remove" onclick={() => console.log('removed')}>
	<TrashIcon/>
</ActionIcon>
```

## Props

<!-- props: ActionIconProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | **required** | Accessible name. Not visible. |
| `variant` | `'hover'` \| `'filled'` \| `'light'` \| `'subtle'` | `'hover'` | Style. `hover`: background on hover only. |
| `color` | [`Color`](shared.md#color) | `'gray'` | Colour of the icon. With `filled`, of the background. |
| `size` | [`Size`](shared.md#size-and-length) \| `number` | `'md'` | Size or pixels. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<button>`.

<!-- end -->

---

[All components](../README.md#components)
