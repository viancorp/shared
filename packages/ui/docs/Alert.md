# Alert

A message that stands on the page.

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

## Parameters

<!-- props: AlertProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | | A first line, in bold. |
| `variant` | `'light'` \| `'filled'` | `'light'` | A shade of the colour, or all of it. |
| `color` | [`Color`](shared.md#colours) | `'red'` | Of its ground and its text. |
| `align` | `'left'` \| `'center'` \| `'right'` | `'left'` | Of its text. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `icon` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | At its left end. |
| `end` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | At the right end: a compact `Button`. It makes the alert no higher. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- A screen reader reads it as soon as it comes.
- What comes and goes by itself is a [notification](Notifications.md).

---

[All components](../README.md#components)
