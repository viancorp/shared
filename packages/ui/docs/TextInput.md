# TextInput

Single-line text input.

## Example

```svelte
<script lang="ts">
	import {TextInput} from '@viancorp/ui';

	let title = $state('');
</script>

<TextInput bind:value={title} error={title ? undefined : 'A title is missing'} label="Title" placeholder="Blue Train"/>
```

## Props

<!-- props: TextInputProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` \| `null` | | Text. Bindable. |
| `label` | `string` | | Label. |
| `error` | `string` \| `boolean` \| `null` | | Error message. `true` only marks the field. |
| `size` | [`Size`](shared.md#size-and-length) | `'sm'` | Size. |
| `width` | [`Length`](shared.md#size-and-length) | | Width of the field. |

| Snippet | Type | Description |
| --- | --- | --- |
| `rightSection` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content at the right end of the field. |

| Event | Type | Description |
| --- | --- | --- |
| `onchange` | `(value: string) => void` | Called with the new text on Enter or blur. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<input>`.

<!-- end -->

---

[All components](../README.md#components)
