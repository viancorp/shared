# Textarea

A field for a text of several lines.

## Example

```svelte
<script lang="ts">
	import {Textarea} from '@viancorp/ui';

	let notes = $state('');
</script>

<Textarea bind:value={notes} label="Notes" resize="vertical" rows={4}/>
```

## Parameters

<!-- props: TextareaProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` \| `null` | | The text. Also `bind:value`. |
| `resize` | `'none'` \| `'vertical'` \| `'both'` | `'none'` | Lets the user drag it larger. |
| `label` | `string` | | Above the field. |
| `error` | `string` \| `boolean` \| `null` | | The text below the field that says what is wrong. `true` only colours the field. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'sm'` | How high it is, and how large its text. |
| `width` | [`Length`](shared.md#sizes-and-lengths) | | As wide as that. Otherwise it fills its place, and a day is as wide as it is written. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `rightSection` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Inside the frame, at its right end. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(value: string) => void` | The new text, once, when the cursor leaves the field. For every letter there is `oninput`. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<textarea>`.

<!-- end -->

---

[All components](../README.md#components)
