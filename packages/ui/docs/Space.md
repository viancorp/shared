# Space

Empty space of a given size.

## Example

```svelte
<script lang="ts">
	import {Space, Text} from '@viancorp/ui';
</script>

<Text>Above</Text>
<Space height="xl"/>
<Text>Below</Text>
```

## Props

<!-- props: SpaceProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | [`Length`](shared.md#size-and-length) | `0` | Width. |
| `height` | [`Length`](shared.md#size-and-length) | `0` | Height. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
