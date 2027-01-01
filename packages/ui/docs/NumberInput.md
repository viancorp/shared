# NumberInput

A field for a number, with arrows to step.

## Example

```svelte
<script lang="ts">
	import {NumberInput} from '@viancorp/ui';

	let price = $state(28);
</script>

<NumberInput bind:value={price} format={value => `${value.toFixed(2)} €`} label="Price" min={0} precision={2}/>
```

## Parameters

<!-- props: NumberInputProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `number` \| `null` | | The number, `null` for none. Also `bind:value`. |
| `nullable` | `boolean` | | May be left empty: that is `null`. Otherwise an emptied field gets its number back. |
| `step` | `number` | `1` | How far an arrow goes. |
| `buttons` | `'arrows'` \| `'sides'` \| `'large'` \| `'none'` | `'arrows'` | Small arrows inside the field, a button on each side, or none: then the arrow keys don't step either. On a phone the arrows are buttons too. `large` is for the one number a page is about: it stands big between two wide buttons. |
| `format` | `(value: number) => string` | | What it shows while nobody types in it, "28,00 €" for example. |
| `locale` | `string` | that of the page | How decimals are written. The language of the page if not given. |
| `label` | `string` | | Above the field. |
| `error` | `string` \| `boolean` \| `null` | | The text below the field that says what is wrong. `true` only colours the field. |
| `size` | [`Size`](shared.md#sizes-and-lengths) | `'sm'` | How high it is, and how large its text. |
| `width` | [`Length`](shared.md#sizes-and-lengths) | | As wide as that. Otherwise it fills its place, and a day is as wide as it is written. |
| `min` | `number` | | The smallest number it takes. Below 0 phones show the keyboard with letters: the one with numbers has no minus on an iPhone. |
| `max` | `number` | | The largest number it takes. |
| `precision` | `number` | | Digits after the point. Only whole numbers if not given. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `rightSection` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Inside the frame, at its right end. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(value: number \| null) => void` | The new number, once, when the user has finished: Enter, leaving the field, or a step. Not if it is the same as before. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<input>`.

<!-- end -->

## Notes

- `onchange` speaks once, when the user has finished: Enter, leaving the field, or a step. Not if the number is as before.
- **A number is never made to fit.** One outside `min` and `max`, with more decimals than `precision`, or that is no number stays in the field with the reason below it, and `value` stays as it was. A button that saves asks
  [`fieldsAreValid()`](functions.md#fieldsarevalid) first. A `<form>` is not sent either.
- A `value` with more decimals than `precision` is shown with all of them.
- Point and comma both begin the decimals, and 1.234,50 is 1234,50.
- An emptied field gets its number back, unless it is `nullable`.
- Phones show the keyboard with numbers, with a point where there is a `precision`.

---

[All components](../README.md#components)
