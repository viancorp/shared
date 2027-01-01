# Badge

A few words with a ground: a state, a tag, a count.

## Example

```svelte
<script lang="ts">
	import {Badge} from '@viancorp/ui';
</script>

<Badge color="green">New</Badge>
<Badge color="gray" radius="sm" uppercase={false} variant="outline">Blue Note 1577</Badge>
```

## Parameters

<!-- props: BadgeProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'light'` \| `'filled'` \| `'outline'` | `'light'` | A shade of the colour, all of it, or only its edge. |
| `color` | [`Color`](shared.md#colours) | `'accent'` | Of its ground, its edge and its text. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'md'` | Of the badge and its text. |
| `radius` | [`Length`](shared.md#sizes-and-lengths) | `'xl'` | Of its corners. |
| `uppercase` | `boolean` | `true` | In capitals, if not `false`. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

---

[All components](../README.md#components)
