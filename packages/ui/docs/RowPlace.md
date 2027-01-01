# RowPlace

Position of a table row, with buttons to move it.

## Example

```svelte
<script lang="ts">
	import {RowOrder, RowPlace, Table} from '@viancorp/ui';

	let songs = $state([{id: 1, title: 'Blue Train'}, {id: 2, title: 'Locomotion'}]);

	const order = new RowOrder({getKeys: () => songs.map(({id}) => id), onmove: move});

	function move(from: number, to: number) {
		const others = songs.filter((_, index) => index !== from);

		songs = [...others.slice(0, to), songs[from], ...others.slice(to)];
	}
</script>

<Table>
	<tbody>
		{#each songs as {id, title} (id)}
			<tr data-moved={order.isMoved(id)}>
				<td><RowPlace key={id} label={title} low {order}/></td>
				<td>{title}</td>
			</tr>
		{/each}
	</tbody>
</Table>
```

## Props

<!-- props: RowPlaceProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `order` | [`RowOrder`](#roworder) | **required** | Shared by all rows of the table. |
| `key` | `string` \| `number` | **required** | Key of the row, as in `getKeys`. |
| `label` | `string` | **required** | Accessible name of the row. |
| `low` | `boolean` | `false` | Arrows side by side. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

## RowOrder

Shared state of all rows. Create it during component initialisation: `new RowOrder(options)`.

`order.isMoved(key)`: whether the row was moved last. Highlight it with `data-moved` on the `<tr>`.

### RowOrderOptions

<!-- type: RowOrderOptions -->

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| `getKeys` | `() => (string \| number)[]` | **required** | Keys of all rows, in order. |
| `onmove` | `(from: number, to: number) => void` | **required** | Called with the old and the new index. Has to update the rows. |

<!-- end -->

---

[All components](../README.md#components)
