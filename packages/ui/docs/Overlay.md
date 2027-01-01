# Overlay

Covers its parent while that can't be used.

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

## Parameters

<!-- props: OverlayProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `color` | [`Color`](shared.md#colours) | | `--ui-overlay` if not given. |
| `opacity` | `number` | `.6` | From 0, nothing to see, to 1. |
| `zIndex` | `number` | | Above the page and below windows, if not given. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- The parent has to be positioned: `position: relative`.

---

[All components](../README.md#components)
