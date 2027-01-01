# Autocomplete

Text input with suggestions. Free text allowed.

## Example

```svelte
<script lang="ts">
	import {Autocomplete} from '@viancorp/ui';

	let label = $state('');
</script>

<Autocomplete bind:value={label} items={['Blue Note', 'Columbia', 'Impulse!']} label="Label" onselect={name => console.log(name)}/>
```

## Props

<!-- props: AutocompleteProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `string[]` | **required** | Suggestions, filtered by the input. |
| `value` | `string` \| `null` | | Input text. Bindable. |
| `takesFirst` | `boolean` | `false` | Enter selects the first suggestion. |
| `label` | `string` | | Label. |
| `error` | `string` \| `boolean` \| `null` | | Error message. `true` only marks the field. |
| `size` | [`Size`](shared.md#size-and-length) | `'sm'` | Size. |
| `width` | [`Length`](shared.md#size-and-length) | | Width of the field. |

| Event | Type | Description |
| --- | --- | --- |
| `onselect` | `(value: string, event: MouseEvent \| KeyboardEvent) => void` | Called when a suggestion is selected. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<input>`.

<!-- end -->

---

[All components](../README.md#components)
