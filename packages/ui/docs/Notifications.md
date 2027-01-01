# Notifications

Shows what `notifications` has to say, at the edge of the screen.

## Example

```svelte
<script lang="ts">
	import {Notifications} from '@viancorp/ui';
</script>

<!-- src/routes/+layout.svelte -->
<Notifications/>
```

## Parameters

<!-- props: NotificationsProps -->

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | A line that stays at the bottom for as long as it is there: a `Notification`. |

<!-- end -->

## notifications

```ts
import {notifications} from '@viancorp/ui';

notifications.success('Saved');
notifications.success('Removed', {action: {label: 'Undo', onclick: undo}, duration: 8000});
notifications.warn('The last one');

const {success, error} = notifications.loading('Saving the cover');
save().then(() => success('Saved')).catch(error);
```

| Function | What it does |
| --- | --- |
| `success(message, options)` | Something worked |
| `warn(message, options)` | Stays until someone closes it |
| `error(messageOrReason, options)` | Something failed. What is not a text, the reason of a promise for example, goes to the console, and people see the text `error` of [`setTexts`](functions.md#settexts) |
| `loading(message)` | Stays until one of what it gives is called: `success`, `error`, or `close` if there is nothing to say |
| `closeAll()` | Closes all |

### NotificationOptions

<!-- type: NotificationOptions -->

| Name | Type | What it does |
| --- | --- | --- |
| `action` | [`NotificationAction`](#notificationaction) | One button, to undo for example. |
| `duration` | `number` | Milliseconds, or `Infinity` until someone closes it. If not given: 3 seconds, an error 5, one with an action 6. A warning stays. |

<!-- end -->

### NotificationAction

<!-- type: NotificationAction -->

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | **required** | What the button says. |
| `onclick` | `() => void` | **required** | What it does. |

<!-- end -->

## A line that stays

What is in `<Notifications>` stays at the bottom, in the middle, for as long as the app has it there:

```svelte
<Notifications>
	{#if isLost}<Notification action={{label: 'Try again', onclick: load}} color="red" title="The list is not live"/>{/if}
</Notifications>
```

## Notes

- `<Notifications/>` stands once, in the root layout.
- On a phone they stand above the keyboard, the [BottomMenu](BottomMenu.md) and an [ActionBar](ActionBar.md).
- Don't show one while rendering on a server: they are kept once per page, not per user.

---

[All components](../README.md#components)
