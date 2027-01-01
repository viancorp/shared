# Badge

Small label for a status or tag.

## Example

```svelte
<script lang="ts">
	import {Badge} from '@viancorp/ui';
</script>

<Badge color="green">New</Badge>
<Badge color="gray" radius="sm" uppercase={false} variant="outline">Blue Note 1577</Badge>
```

## Props

<!-- props: BadgeProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'light'` \| `'filled'` \| `'outline'` | `'light'` | Style. |
| `color` | [`Color`](shared.md#color) | `'accent'` | Colour. |
| `size` | [`Size`](shared.md#size-and-length) | `'md'` | Size. |
| `radius` | [`Length`](shared.md#size-and-length) | `'xl'` | Corner radius. |
| `uppercase` | `boolean` | `true` | Uppercase text. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
