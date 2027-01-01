# RowText

A text in a table row that is changed where it stands.

## Example

```svelte
<script lang="ts">
	import {RowText, Table} from '@viancorp/ui';

	let albums = $state([{id: 1, title: 'Blue Train'}]);

	async function save(album: {title: string}, title: string) {
		await fetch('/api/album', {method: 'POST', body: title});
		album.title = title;
	}
</script>

<Table>
	<tbody>
		{#each albums as album (album.id)}
			<tr data-fields>
				<td><RowText aria-label="Title" onchange={title => save(album, title)} value={album.title}/></td>
			</tr>
		{/each}
	</tbody>
</Table>
```

## Parameters

<!-- props: RowTextProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` | **required** | The text. |
| `oneLine` | `boolean` | `false` | On one line. What has no room is cut off, and its tooltip says it. |
| `isCode` | `boolean` | `false` | Asks for a code: a scanner may type it, and the next one takes its place. See `onScan`. |

| Event | Type | Default | What it does |
| --- | --- | --- | --- |
| `onchange` | `(value: string) => void \| Promise<void>` | **required** | The new text without spaces around it, once, when the user has finished. It stays until the promise ends. Then `value` is shown again: a text that was refused is gone. |


Of its element it takes `aria-label`, `disabled`, `placeholder`, `title`.

<!-- end -->

## Notes

- It needs a row with `data-fields`. See [Table](Table.md#rows-with-fields).
- While the promise of `onchange` is not over it shows the new text, then `value`. So the app can ask, or refuse.
- Enter ends an entry, Escape takes it back.
- It has no margins and widths: it is a part of its cell.
- With `isCode` a scanner may type the text: the first click chooses all of it, so that the next code takes its place.

---

[All components](../README.md#components)
