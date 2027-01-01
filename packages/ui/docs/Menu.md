# Menu

Button that opens a list of actions.

## Example

```svelte
<script lang="ts">
	import {Button, Menu} from '@viancorp/ui';
</script>

<Menu>
	{#snippet control(attributes)}<Button {...attributes}>Export</Button>{/snippet}

	<Menu.Item onclick={() => console.log('all')}>All albums</Menu.Item>
	<Menu.Item onclick={() => console.log('one')}>Only this one</Menu.Item>
</Menu>
```

## Props

<!-- props: MenuProps -->

| Prop | Type | Description |
| --- | --- | --- |
| `at` | `HTMLElement` \| `null` | Element to open beside, instead of `control`. Closed if empty. |
| `title` | `string` | Title. Required with `at`. |

| Snippet | Type | Description |
| --- | --- | --- |
| `control` | [`Snippet`](https://svelte.dev/docs/svelte/snippet)`<[DropdownControl]>` | Button that opens it. Receives the attributes to set on the button. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

| Event | Type | Description |
| --- | --- | --- |
| `onclose` | `() => void` | Called on close. Required with `at`, has to clear it. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

## Menu.Item

Action.

<!-- props: MenuItemProps -->

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<button>`.

<!-- end -->

## Beside an element

With `at` instead of `control`, e.g. for a day of a [MonthGrid](MonthGrid.md).

```svelte
<script lang="ts">
	let adding = $state.raw<{element: HTMLElement, date: Date}>();
</script>

<MonthGrid adds bind:month onselect={(date, element) => adding = {element, date}}/>

<Menu at={adding?.element} onclose={() => adding = undefined} title="Add a concert">
	{#each bands as band (band.id)}
		<Menu.Item onclick={() => add(band, adding!.date)}>{band.name}</Menu.Item>
	{/each}
</Menu>
```

---

[All components](../README.md#components)
