# RowText

Editable text in a table row.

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

## Props

<!-- props: RowTextProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | **required** | Text. |
| `oneLine` | `boolean` | `false` | Single line, truncated. |
| `isCode` | `boolean` | `false` | Accepts barcode scanner input. See `onScan`. |

| Event | Type | Default | Description |
| --- | --- | --- | --- |
| `onchange` | `(value: string) => void \| Promise<void>` | **required** | Called with the new text on Enter or blur. |

Also: `aria-label`, `disabled`, `placeholder`, `title`.

<!-- end -->

## Notes

- Only inside an element with `data-fields`. See [Table](Table.md#editable-rows).

---

[All components](../README.md#components)
