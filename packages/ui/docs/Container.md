# Container

Centred container with a maximum width.

## Example

```svelte
<script lang="ts">
	import {Container, Text} from '@viancorp/ui';
</script>

<Container size="sm"><Text>No wider than 720 pixels</Text></Container>
```

## Props

<!-- props: ContainerProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | [`Size`](shared.md#size-and-length) \| `number` | `'md'` | Maximum content width: size or pixels. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
