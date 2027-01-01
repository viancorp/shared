# ActionIcon

A button with nothing but an icon.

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

## Parameters

<!-- props: ActionIconProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | **required** | What it does, for screen readers. |
| `variant` | `'hover'` \| `'filled'` \| `'light'` \| `'subtle'` | `'hover'` | `hover` has a background only under the mouse. |
| `color` | [`Color`](shared.md#colours) | `'gray'` | Of the icon, or of its background with `filled`. |
| `size` | [`Size`](shared.md#sizes-and-lengths) \| `number` | `'md'` | A size, or pixels. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<button>`.

<!-- end -->

## Notes

- The `label` is not shown. A [Tooltip](Tooltip.md) around it shows one.
- Icons of `1em` are 18 pixels large in the usual size. On a phone 44 pixels answer to a finger, whatever the size.

---

[All components](../README.md#components)
