# Overlay

Covers its parent.

## Example

```svelte
<script lang="ts">
	import {Overlay, Text} from '@viancorp/ui';

	let isSaving = $state(true);
</script>

<div style="position: relative">
	<Text>What is being saved</Text>

	{#if isSaving}<Overlay/>{/if}
</div>
```

## Props

<!-- props: OverlayProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | [`Color`](shared.md#color) | | Colour. Default: `--ui-overlay`. |
| `opacity` | `number` | `.6` | Opacity, 0 to 1. |
| `zIndex` | `number` | | `z-index`. Default: above the page, below windows. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

## Notes

- The parent needs `position: relative`.

---

[All components](../README.md#components)
