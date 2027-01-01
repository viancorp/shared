# Divider

A line between two things.

## Example

```svelte
<script lang="ts">
	import {Divider} from '@viancorp/ui';
</script>

<Divider my="md"/>
```

## Parameters

<!-- props: DividerProps -->

| Parameter | Type | What it does |
| --- | --- | --- |
| `color` | [`Color`](shared.md#colours) | `--ui-divider` if not given. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<hr>`.

<!-- end -->

---

[All components](../README.md#components)
