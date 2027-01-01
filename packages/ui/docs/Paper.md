# Paper

Container with background.

## Example

```svelte
<script lang="ts">
	import {Paper, Text} from '@viancorp/ui';
</script>

<Paper withBorder><Text>Blue Train</Text></Paper>
```

## Props

<!-- props: PaperProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `p` | [`Length`](shared.md#size-and-length) | `'md'` | Padding. |
| `withBorder` | `boolean` | `false` | Border. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
