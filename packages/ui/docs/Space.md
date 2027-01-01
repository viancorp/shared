# Space

Nothing, of a certain size.

## Example

```svelte
<script lang="ts">
	import {Space, Text} from '@viancorp/ui';
</script>

<Text>Above</Text>
<Space height="xl"/>
<Text>Below</Text>
```

## Parameters

<!-- props: SpaceProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `width` | [`Length`](shared.md#sizes-and-lengths) | `0` | A size, pixels, or any CSS length. |
| `height` | [`Length`](shared.md#sizes-and-lengths) | `0` | The same. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- Most things take a margin of their own: `mt="xl"`.

---

[All components](../README.md#components)
