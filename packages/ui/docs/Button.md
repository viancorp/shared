# Button

A button with a text, and icons beside it.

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

## Parameters

<!-- props: ButtonProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `variant` | `'filled'` \| `'light'` \| `'subtle'` \| `'outline'` \| `'text'` | `'filled'` | `text` looks like the text it stands in, and has no `size`. |
| `color` | [`Color`](shared.md#colours) | | `accent` if not given. A `text` has the colour of its place then. |
| `size` | [`Size`](shared.md#sizes-and-lengths) \| `number` | `'sm'` | A size, or the height in pixels. |
| `radius` | [`Length`](shared.md#sizes-and-lengths) | `'sm'` | Of its corners. |
| `compact` | `boolean` | `false` | Lower, and with less room at its sides. |
| `uppercase` | `boolean` | `false` | In capitals. |
| `fullSize` | `boolean` | `false` | As wide as its place. |
| `loading` | `boolean` | `false` | A ring in place of its text: it stays as large as it is. It can't be pressed then, and does not send a form. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `leftIcon` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Before the text. |
| `rightIcon` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | After the text. |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<button>`.

<!-- end -->

## Notes

- It is a `type="button"`. One that sends a form says `type="submit"`.
- An icon of `1em`, as those of Iconify, gets its size from the button: 18 pixels in the usual ones. A `width` and `height` of its own stay.
- `variant="text"` is for a name in a line that opens something.

---

[All components](../README.md#components)
