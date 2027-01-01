# PasswordInput

Password input with show button.

## Example

```svelte
<script lang="ts">
	import {PasswordInput} from '@viancorp/ui';

	let password = $state('');
</script>

<PasswordInput autocomplete="current-password" bind:value={password} label="Password"/>
```

## Props

<!-- props: PasswordInputProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` \| `null` | | Text. Bindable. |
| `label` | `string` | | Label. |
| `error` | `string` \| `boolean` \| `null` | | Error message. `true` only marks the field. |
| `size` | [`Size`](shared.md#size-and-length) | `'sm'` | Size. |
| `width` | [`Length`](shared.md#size-and-length) | | Width of the field. |

| Event | Type | Description |
| --- | --- | --- |
| `onchange` | `(value: string) => void` | Called with the new text on Enter or blur. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<input>`.

<!-- end -->

---

[All components](../README.md#components)
