# Dropdown

Button that opens a panel.

## Example

```svelte
<script lang="ts">
	import {Button, Checkbox, Dropdown} from '@viancorp/ui';

	let onlyLive = $state(false);
</script>

<Dropdown>
	{#snippet control(attributes)}<Button {...attributes} color="gray">Filters</Button>{/snippet}

	<Checkbox bind:checked={onlyLive} label="Only live recordings"/>
</Dropdown>
```

## Props

<!-- props: DropdownProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `at` | `HTMLElement` \| `null` | | Element to open beside, instead of `control`. Closed if empty. |
| `title` | `string` | | Title. Required with `at`. |
| `role` | `'dialog'` \| `'menu'` | `'dialog'` | ARIA role. |

| Snippet | Type | Description |
| --- | --- | --- |
| `control` | [`Snippet`](https://svelte.dev/docs/svelte/snippet)`<[DropdownControl]>` | Button that opens it. Receives the attributes to set on the button. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

| Event | Type | Description |
| --- | --- | --- |
| `onclose` | `() => void` | Called on close. Required with `at`, has to clear it. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

## Notes

- Use [Menu](Menu.md) for a list of actions.

---

[All components](../README.md#components)
