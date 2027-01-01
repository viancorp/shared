# PasswordInput

A field for a password, with a button that shows it.

## Example

```svelte
<script lang="ts">
	import {PasswordInput} from '@viancorp/ui';

	let password = $state('');
</script>

<PasswordInput autocomplete="current-password" bind:value={password} label="Password"/>
```

## Parameters

<!-- props: PasswordInputProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` \| `null` | | The text. Also `bind:value`. |
| `label` | `string` | | Above the field. |
| `error` | `string` \| `boolean` \| `null` | | The text below the field that says what is wrong. `true` only colours the field. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'sm'` | How high it is, and how large its text. |
| `width` | [`Length`](shared.md#sizes-and-lengths) | | As wide as that. Otherwise it fills its place, and a day is as wide as it is written. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(value: string) => void` | The new text, once, when the user has finished: Enter, or leaving the field. For every letter there is `oninput`. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<input>`.

<!-- end -->

---

[All components](../README.md#components)
