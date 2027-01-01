# TextInput

A field for a text of one line.

## Example

```svelte
<script lang="ts">
	import {TextInput} from '@viancorp/ui';

	let title = $state('');
</script>

<TextInput bind:value={title} error={title ? undefined : 'A title is missing'} label="Title" placeholder="Blue Train"/>
```

## Parameters

<!-- props: TextInputProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` \| `null` | | The text. Also `bind:value`. |
| `label` | `string` | | Above the field. |
| `error` | `string` \| `boolean` \| `null` | | The text below the field that says what is wrong. `true` only colours the field. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'sm'` | How high it is, and how large its text. |
| `width` | [`Length`](shared.md#sizes-and-lengths) | | As wide as that. Otherwise it fills its place, and a day is as wide as it is written. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `rightSection` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Inside the frame, at its right end. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(value: string) => void` | The new text, once, when the user has finished: Enter, or leaving the field. For every letter there is `oninput`. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<input>`.

<!-- end -->

## Notes

- `type`, `inputmode`, `autocomplete` and all else of an `<input>` go to it.
- For a number there is [NumberInput](NumberInput.md), for a day [DatePicker](DatePicker.md), for a password [PasswordInput](PasswordInput.md).

---

[All components](../README.md#components)
