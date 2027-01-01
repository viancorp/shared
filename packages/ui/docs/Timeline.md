# Timeline

What happened, one after the other, along a line.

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

## Parameters

<!-- props: TimelineProps -->

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<ol>`.

<!-- end -->

## Timeline.Item

One thing that happened.

<!-- props: TimelineItemProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `title` | `string` | **required** | Its first line. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<li>`.

<!-- end -->

---

[All components](../README.md#components)
