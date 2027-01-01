# EditableText

A text that asks for a new value when it is clicked.

## Example

```svelte
<script lang="ts">
	import {EditableText} from '@viancorp/ui';

	let title = $state('Blue Train');
	let year = $state(1957);
</script>

<EditableText onchange={next => title = next} value={title}>{title}</EditableText>

<EditableText isNumber min={1900} onchange={next => year = next} value={year}>{year}</EditableText>
```

## Parameters

<!-- props: EditableTextProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `value` | `string` \| `number` \| `null` | | What the question starts with. Without it that is empty. |
| `items` | [`Choice`](shared.md#things-to-choose-from)`[]` | | To choose from, in place of typing. |
| `isNumber` | `boolean` | | `min`, `max` and `precision` are for a number. |
| `nullable` | `boolean` | | A number that may be left empty: that is `null`. |
| `isCode` | `boolean` | | Asks for a code: a scanner may type it. See `onScan`. |
| `on` | `'click'` \| `'dblclick'` | `'click'` | With `dblclick` a single click does nothing: for a list full of them. Enter asks all the same. |
| `disabled` | `boolean` | `false` | Only the text, without a question. |
| `min` | `number` | | The smallest number it takes. Below 0 phones show the keyboard with letters: the one with numbers has no minus on an iPhone. |
| `max` | `number` | | The largest number it takes. |
| `precision` | `number` | | Digits after the point. Only whole numbers if not given. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

| Event | Type | Default | What it does |
| --- | --- | --- | --- |
| `onchange` | `(value: string \| number \| null) => void` | **required** | The new value, once it was confirmed: a number with `isNumber`, `null` only with `nullable`. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<button>`.

<!-- end -->

## Notes

- What it shows is up to the app: text, a [Code](Code.md), a [Badge](Badge.md).
- It asks in a window, as `modals.prompt` does, or `modals.select` with `items`. See [Modals](Modals.md).
- In a list full of them a click happens by accident: `on="dblclick"`.
- To change a text where it stands there is [RowText](RowText.md).

---

[All components](../README.md#components)
