# Notification

One message with a coloured edge, on its own in a page.

## Example

```svelte
<script lang="ts">
	import {Notification} from '@viancorp/ui';
</script>

<Notification action={{label: 'Undo', onclick: () => console.log('undo')}} color="green" title="Removed">
	Blue Train is not in the list any more
</Notification>
```

## Parameters

<!-- props: NotificationProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | **required** | The message. More about it is what is in it. |
| `color` | [`Color`](shared.md#colours) | `'accent'` | Of its edge. |
| `loading` | `boolean` | `false` | A spinner in place of the edge. |
| `action` | [`NotificationAction`](Notifications.md#notificationaction) | | One button, to undo for example. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

| Event | Type | What it does |
| --- | --- | --- |
| `onclose` | `() => void` | Shows a cross. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- Those that come and go by themselves are shown by [notifications](Notifications.md).
- A message that belongs to the page is an [Alert](Alert.md).

---

[All components](../README.md#components)
