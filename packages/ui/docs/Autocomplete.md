# Autocomplete

A text field with suggestions below it. Any other text is as good.

## Example

```svelte
<script lang="ts">
	import {Autocomplete} from '@viancorp/ui';

	let label = $state('');
</script>

<Autocomplete bind:value={label} items={['Blue Note', 'Columbia', 'Impulse!']} label="Label" onselect={name => console.log(name)}/>
```

## Parameters

<!-- props: AutocompleteProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | `string[]` | **required** | All there is to suggest. The field finds what fits the text. They may come, or change, while someone types. |
| `value` | `string` \| `null` | | The text, with every letter. Also `bind:value`. |
| `takesFirst` | `boolean` | `false` | Enter takes the first suggestion, without the arrow down. The suggestions keep the order of `items`: whoever types learns which one is first. |
| `label` | `string` | | Above the field. |
| `error` | `string` \| `boolean` \| `null` | | The text below the field that says what is wrong. `true` only colours the field. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'sm'` | How high it is, and how large its text. |
| `width` | [`Length`](shared.md#sizes-and-lengths) | | As wide as that. Otherwise it fills its place, and a day is as wide as it is written. |

| Event | Type | What it does |
| --- | --- | --- |
| `onselect` | `(value: string, event: MouseEvent \| KeyboardEvent) => void` | Only when one of `items` was chosen, not with every text. The event tells a click from Enter. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<input>`.

<!-- end -->

## Notes

- `bind:value` has every letter. `onselect` speaks only when one of the `items` was chosen: with the mouse, with the arrows and Enter, or with Enter after typing all of it, as a scanner does.
- Enter never takes a suggestion that only looks like the text. With `takesFirst` it does: the first one is marked from the start.
- It looks for what fits the text by itself, and shows ten at most.
- To choose from a fixed list there is [NativeSelect](NativeSelect.md).

---

[All components](../README.md#components)
