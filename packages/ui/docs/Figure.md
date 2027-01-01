# Figure

A number that counts, with what it is.

## Example

```svelte
<script lang="ts">
	import {Figure} from '@viancorp/ui';
</script>

<Figure align="right" label="Sold" note="1,080 last year" value="1,204"/>
<Figure label="In stock" oneLine size={26} value={32}/>
```

## Parameters

<!-- props: FigureProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | **required** | What the number is. |
| `value` | `string` \| `number` \| `null` | | Keeps its room while it is not known. |
| `note` | `string` | | More about it, small: the same of the year before. |
| `size` | [`Length`](shared.md#sizes-and-lengths) | `22` | Of the value. |
| `oneLine` | `boolean` | `false` | The value beside its label. Where there is more room it is at the right end: several of them line up, and so do their digits. |
| `color` | `'dimmed'` \| `'strong'` \| [`Color`](shared.md#colours) | `'strong'` | `strong` stands out, `dimmed` steps back. |
| `align` | `'left'` \| `'center'` \| `'right'` | `'left'` | In its width. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- It is as high as a field with its `label`, and the value stands in line with what is in that field.
- Without a `value` it keeps its room.

---

[All components](../README.md#components)
