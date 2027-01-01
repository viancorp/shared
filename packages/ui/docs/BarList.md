# BarList

Compares things that have a name: a bar for each, with its number beside it.

## Example

```svelte
<script lang="ts">
	import {BarList} from '@viancorp/ui';
</script>

<BarList
	format={value => `${Math.round(value * 100)} %`}
	headings={['2026', '2025']}
	items={[{label: 'Vinyl', value: .4, before: .3}, {label: 'Streaming', value: .6, before: .7}]}
	label="How people listen"
	max={1}
/>
```

## Parameters

<!-- props: BarListProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | **required** | What it shows, for screen readers. |
| `items` | [`BarListItem`](#barlistitem)`[]` | **required** | A bar for each, in this order. |
| `headings` | `string[]` | **required** | Titles of the numbers: of the value, and of the one before if there is any. |
| `format` | `(value: number) => string` | as the page's language does | How a number is written. |
| `max` | `number` | `0` | The end of the scale. The largest value goes beyond it if it must. |

| Event | Type | What it does |
| --- | --- | --- |
| `onselect` | `(index: number) => void` | Makes the rows something to click, with their index. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<table>`.

<!-- end -->

### BarListItem

<!-- type: BarListItem -->

| Name | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | **required** | Its name, and what tells it from the others. |
| `value` | `number` \| `null` | **required** | `null` where there is none. |
| `before` | `number` \| `null` | | What to compare it with: a thin bar below, and the last number of the row. |
| `color` | [`Color`](shared.md#colours) | | The thing's own colour, as a small square. The bars all have one: they say how much, not what. |
| `muted` | `boolean` | | Not what this is about. |

<!-- end -->

## Notes

- It is a table, also for a screen reader. The number stands beside each bar, so there is nothing to point at.
- All bars have one colour: their length is what they say.

---

[All components](../README.md#components)
