# NativeSelect

One of a list, with the list of the browser or the phone.

## Example

```svelte
<script lang="ts">
	import {NativeSelect} from '@viancorp/ui';

	let size = $state('12');
</script>

<NativeSelect bind:value={size} items={[{value: '7', label: '7 inch'}, {value: '12', label: '12 inch'}]} label="Size"/>
```

## Parameters

<!-- props: NativeSelectProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `items` | [`Choice`](shared.md#things-to-choose-from)`[]` | **required** | What there is to choose from. |
| `value` | `string` \| `number` \| `null` | | Always what is shown, also if it is not in `items`. To be able to refuse a choice: `bind:value={() => value, ask}`. Also `bind:value`. |
| `placeholder` | `string` | `''` | Shown while there is no value. |
| `label` | `string` | | Above the field. |
| `error` | `string` \| `boolean` \| `null` | | The text below the field that says what is wrong. `true` only colours the field. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'sm'` | How high it is, and how large its text. |
| `width` | [`Length`](shared.md#sizes-and-lengths) | | As wide as that. Otherwise it fills its place, and a day is as wide as it is written. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `rightSection` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | In place of the arrows. A click on it opens the list. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(value: string \| number) => void` | The value that was chosen. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<select>`.

<!-- end -->

## Notes

- It always shows its `value`, also one that is not in `items`.
- `onchange` gives the value as it is in `items`, a text or a number.

---

[All components](../README.md#components)
