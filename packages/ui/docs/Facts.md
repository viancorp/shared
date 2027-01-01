# Facts

List of labels and values.

## Example

```svelte
<script lang="ts">
	import {Facts} from '@viancorp/ui';
</script>

<Facts>
	<Facts.Item label="Artist">John Coltrane</Facts.Item>
	<Facts.Item label="Recorded">15 September 1957</Facts.Item>
</Facts>
```

## Props

<!-- props: FactsProps -->

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<dl>`.

<!-- end -->

## Facts.Item

Label and value.

<!-- props: FactsItemProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | **required** | Label. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: attributes of `<div>`.

<!-- end -->

---

[All components](../README.md#components)
