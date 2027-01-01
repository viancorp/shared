# Alert

Message box.

## Example

```svelte
<script lang="ts">
	import {Alert, Button} from '@viancorp/ui';
</script>

<Alert title="Not saved">The connection was lost</Alert>

<Alert color="green">
	Paid
	{#snippet end()}<Button color="green" compact variant="light">Undo</Button>{/snippet}
</Alert>
```

## Props

<!-- props: AlertProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | | Title. |
| `variant` | `'light'` \| `'filled'` | `'light'` | Style. |
| `color` | [`Color`](shared.md#color) | `'red'` | Colour. |
| `align` | `'left'` \| `'center'` \| `'right'` | `'left'` | Text alignment. |

| Snippet | Type | Description |
| --- | --- | --- |
| `icon` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Icon at the left end. |
| `end` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content at the right end. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
