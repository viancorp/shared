# Swatch

Colour sample.

## Example

```svelte
<script lang="ts">
	import {Group, Swatch} from '@viancorp/ui';
</script>

<Group spacing="xs"><Swatch color="teal"/> Blue Note</Group>
```

## Props

<!-- props: SwatchProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | [`Color`](shared.md#color) | | Colour, including `var(...)`. |
| `hatched` | `boolean` | `false` | Hatched background. |
| `outline` | `boolean` | `false` | Border only. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<span>`.

<!-- end -->

---

[All components](../README.md#components)
