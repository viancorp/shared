# Notification

Inline notification.

## Example

```svelte
<script lang="ts">
	import {Notification} from '@viancorp/ui';
</script>

<Notification action={{label: 'Undo', onclick: () => console.log('undo')}} color="green" title="Removed">
	Blue Train is not in the list any more
</Notification>
```

## Props

<!-- props: NotificationProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | **required** | Message. |
| `color` | [`Color`](shared.md#color) | `'accent'` | Colour of the edge. |
| `loading` | `boolean` | `false` | Shows a spinner. |
| `action` | [`NotificationAction`](Notifications.md#notificationaction) | | Action button. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

| Event | Type | Description |
| --- | --- | --- |
| `onclose` | `() => void` | Called on close. Shows a close button. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
