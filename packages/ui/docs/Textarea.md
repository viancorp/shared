# Textarea

Multi-line text input.

## Example

```svelte
<script lang="ts">
	import {Textarea} from '@viancorp/ui';

	let notes = $state('');
</script>

<Textarea bind:value={notes} label="Notes" resize="vertical" rows={4}/>
```

## Props

<!-- props: TextareaProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` \| `null` | | Text. Bindable. |
| `resize` | `'none'` \| `'vertical'` \| `'both'` | `'none'` | Directions the user can resize it in. |
| `label` | `string` | | Label. |
| `error` | `string` \| `boolean` \| `null` | | Error message. `true` only marks the field. |
| `size` | [`Size`](shared.md#size-and-length) | `'sm'` | Size. |
| `width` | [`Length`](shared.md#size-and-length) | | Width of the field. |

| Snippet | Type | Description |
| --- | --- | --- |
| `rightSection` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content at the right end of the field. |

| Event | Type | Description |
| --- | --- | --- |
| `onchange` | `(value: string) => void` | Called with the new text on blur. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<textarea>`.

<!-- end -->

---

[All components](../README.md#components)
