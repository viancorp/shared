# Figure

Large number with label.

## Example

```svelte
<script lang="ts">
	import {Figure} from '@viancorp/ui';
</script>

<Figure align="right" label="Sold" note="1,080 last year" value="1,204"/>
<Figure label="In stock" oneLine size={26} value={32}/>
```

## Props

<!-- props: FigureProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | **required** | Label. |
| `value` | `string` \| `number` \| `null` | | Value. |
| `note` | `string` | | Small additional text. |
| `size` | [`Length`](shared.md#size-and-length) | `22` | Font size of the value. |
| `oneLine` | `boolean` | `false` | Label and value on one line. |
| `color` | `'dimmed'` \| `'strong'` \| [`Color`](shared.md#color) | `'strong'` | Text colour. |
| `align` | `'left'` \| `'center'` \| `'right'` | `'left'` | Text alignment. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
