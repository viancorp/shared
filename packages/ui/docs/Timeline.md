# Timeline

Vertical list of events.

## Example

```svelte
<script lang="ts">
	import {Timeline} from '@viancorp/ui';
</script>

<Timeline>
	<Timeline.Item title="Recorded">15 September 1957</Timeline.Item>
	<Timeline.Item title="Released">January 1958</Timeline.Item>
</Timeline>
```

## Props

<!-- props: TimelineProps -->

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<ol>`.

<!-- end -->

## Timeline.Item

Event.

<!-- props: TimelineItemProps -->

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | **required** | Title. |

| Snippet | Type | Description |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | Content. |

Also: [spacing and width props](shared.md#spacing-and-width), attributes of `<li>`.

<!-- end -->

---

[All components](../README.md#components)
