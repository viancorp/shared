# Button

Button with optional icons.

## Example

```svelte
<script lang="ts">
	import {Button} from '@viancorp/ui';

	let isSaving = $state(false);

	async function save() {
		isSaving = true;
		await fetch('/api/album', {method: 'POST'});
		isSaving = false;
	}
</script>

<Button loading={isSaving} onclick={save}>Save</Button>
<Button color="red" variant="light">Remove</Button>
<Button size={50}>A height in pixels</Button>
```

## Props

<!-- props: ButtonProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'filled'` \| `'light'` \| `'subtle'` \| `'outline'` \| `'text'` | `'filled'` | Style. `text` looks like plain text and ignores `size`. |
| `color` | [`Color`](shared.md#color) | | Colour. Default: `accent`, inherited with `variant="text"`. |
| `size` | [`Size`](shared.md#size-and-length) \| `number` | `'sm'` | Size, or height in pixels. |
| `radius` | [`Length`](shared.md#size-and-length) | `'sm'` | Corner radius. |
| `compact` | `boolean` | `false` | Smaller height and padding. |
| `uppercase` | `boolean` | `false` | Uppercase text. |
| `fullSize` | `boolean` | `false` | Full width. |
| `loading` | `boolean` | `false` | Shows a spinner and disables the button. |

| Snippet | Type | Description |
| --- | --- | --- |
| `leftIcon` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Icon before the text. |
| `rightIcon` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Icon after the text. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<button>`.

<!-- end -->

## Notes

- Default `type`: `button`. Set `type="submit"` to submit a form.

---

[All components](../README.md#components)
