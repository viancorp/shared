# Table

A table whose titles stay in view, for ordinary rows and cells.

## Example

```svelte
<script lang="ts">
	import {Table} from '@viancorp/ui';

	const albums = [{id: 1, title: 'Blue Train', price: 28}, {id: 2, title: 'Time Out', price: 24}];
</script>

<Table>
	<thead>
		<tr><th>Album</th><th data-number>Price</th></tr>
	</thead>
	<tbody>
		{#each albums as {id, title, price} (id)}
			<tr data-opens onclick={() => console.log(id)}><td data-strong>{title}</td><td data-number>{price}</td></tr>
		{:else}
			<tr><td colspan={2} data-empty>No albums</td></tr>
		{/each}
	</tbody>
</Table>
```

## Parameters

<!-- props: TableProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `dense` | `boolean` | `false` | Rows close together, and a rule between the columns: a sheet with many cells, a line for each day for example. |
| `columns` | [`TableColumn`](#widths-of-columns)`[]` | | All columns, from the first on. They stay as they are whatever is in them, and a table they make too wide goes into a `Scrollable sideways`. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<table>`.

<!-- end -->

## Rows and cells

Attributes say what a row or a cell is:

| Attribute | What it says |
| --- | --- |
| `<td data-number>`, and its `<th>` | Numbers: at the right, on one line |
| `<tr data-opens>` | A click opens something. The row answers more clearly to the mouse. The click itself, and a button for the keyboard, are up to the app |
| `<tr data-strong>`, `<td data-strong>` | Its text stands out: a name, a total |
| `<tr data-faded>` | All of it steps back: what is hidden, or over |
| `<tr data-chosen={id === chosen}>` | The one that is open beside the table, or about to be changed |
| `<tr data-moved={order.isMoved(id)}>` | The one that was moved last, see [RowPlace](RowPlace.md) |
| `<tr data-fields>` | Its values are changed where they stand, see below |
| `<td data-stays>`, and its `<th>` | Stays at the left when the table is moved sideways |
| `<td data-stays="tick">`, and its `<th>` | The same for a first column with nothing but a box to tick. The next one with `data-stays` stays beside it |
| `<tfoot data-stays>` | Totals that stay in view while the rows pass |
| `<td colspan={4} data-empty>` | "No orders", when there is nothing to show |

A row or a cell has the `background-color` the app gives it, also under the mouse. A row in `<tfoot>` is the total.

## Widths of columns

Columns are as wide as what is in them, and move when that changes. In a list that is filled again and again `columns` gives them a width, all of them from the first on:

| Width | What it means |
| --- | --- |
| `110` | Pixels |
| `'30%'` | A share, or any CSS length |
| `'auto'` | What the others leave |
| `{atLeast: 120}` | The same, but never less |

```svelte
<Scrollable sideways height={400}>
	<Table columns={[110, ...people.map(() => ({atLeast: 120}))]}>...</Table>
</Scrollable>
```

A table that is too wide goes into a [Scrollable](Scrollable.md) that is `sideways`. It then moves sideways below its titles, and the columns with `data-stays` stay.

## Rows with fields

The fields in a `<tr data-fields>` look like texts, in line with the titles, and show their frames when the mouse is on the row. Enter ends an entry, Escape takes it back. Any field can be in it, without a `label` but with an
`aria-label`. [RowText](RowText.md) is a text on as many lines as it takes, and for numbers there is `format`:

```svelte
<tr data-fields>
	<td><RowText aria-label="Title" onchange={title => save({title})} value={album.title}/></td>
	<td data-number><NumberInput aria-label="Price" buttons="none" format={euros} onchange={price => save({price})} value={album.price}/></td>
</tr>
```

`data-fields` is not only for a `<tr>`: a row can be any element, with columns of the app's own.

| In such a row | What it does |
| --- | --- |
| `<button data-field>` | An app's own element stands like a field: its text in line with the others, its ground around it, as high as they are. The colours are the app's |
| `<div data-field="group">` | The fields in it are one frame: a day and its hour, for example |
| `--ui-row-field-rest` | The ground of fields while the mouse is elsewhere. On a cell it lights it up, under the mouse as well: `<td style="--ui-row-field-rest: var(--ui-yellow-4); color: ...">` |
| `--ui-row-field-line` | Their frame meanwhile |
| `--ui-row-field-arrows` | `flex`: the arrows of a choice or a number are there meanwhile, too |
| `--ui-row-field-space` | The room between a text and its frame, for narrow columns |

A field that is `disabled` stays a text under the mouse. `data-fields="shown"` is a row whose fields always show, for example one above the titles that changes all rows.

## Notes

- `<thead>` and `<tbody>` have to be written out: the browser adds them otherwise, and Svelte does not find its rows.
- The titles stay below a [TopBar](TopBar.md), if there is one.
- While the data is on its way [SkeletonRows](SkeletonRows.md) stands in the `<tbody>`.

---

[All components](../README.md#components)
