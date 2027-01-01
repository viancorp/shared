# NativeSelect

Native `<select>`.

## Example

```svelte
<script lang="ts">
	import {NativeSelect} from '@viancorp/ui';

	let size = $state('12');
</script>

<NativeSelect bind:value={size} items={[{value: '7', label: '7 inch'}, {value: '12', label: '12 inch'}]} label="Size"/>
```

## Props

<!-- props: NativeSelectProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | [`Choice`](shared.md#choice)`[]` | **required** | Options. |
| `value` | `string` \| `number` \| `null` | | Selected value. Bindable. |
| `placeholder` | `string` | `''` | Text while nothing is selected. |
| `label` | `string` | | Label. |
| `error` | `string` \| `boolean` \| `null` | | Error message. `true` only marks the field. |
| `size` | [`Size`](shared.md#size-and-length) | `'sm'` | Size. |
| `width` | [`Length`](shared.md#size-and-length) | | Width of the field. |

| Snippet | Type | Description |
| --- | --- | --- |
| `rightSection` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content instead of the arrows. |

| Event | Type | Description |
| --- | --- | --- |
| `onchange` | `(value: string \| number) => void` | Called with the new value. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<select>`.

<!-- end -->

---

[All components](../README.md#components)
