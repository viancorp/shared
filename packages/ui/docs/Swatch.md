# Swatch

A small sample of a colour.

## Example

```svelte
<script lang="ts">
	import {Group, Swatch} from '@viancorp/ui';
</script>

<Group spacing="xs"><Swatch color="teal"/> Blue Note</Group>
```

## Parameters

<!-- props: SwatchProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `color` | [`Color`](shared.md#colours) | | Also a `var(...)` of the app. None: the ground of its place. |
| `hatched` | `boolean` | `false` | As what is closed, see `--ui-hatch`. |
| `outline` | `boolean` | `false` | Only the edge has the colour. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<span>`.

<!-- end -->

## Notes

- What colours mean is said by a [Legend](Legend.md).

---

[All components](../README.md#components)
