# Tooltip

A few words beside something, under the mouse or with the focus.

## Example

```svelte
<script lang="ts">
	import {Button, Tooltip} from '@viancorp/ui';
</script>

<Tooltip label="Recorded in 1957" position="right">
	<Button color="gray">Blue Train</Button>
</Tooltip>
```

## Parameters

<!-- props: TooltipProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` \| `number` \| [`Snippet`](https://svelte.dev/docs/svelte/snippet) | **required** | A text, or a snippet to draw more. |
| `position` | `'top'` \| `'right'` \| `'bottom'` \| `'left'` | `'top'` | The side it stands at. Where it has no room it takes the other one. |
| `open` | `boolean` | | Opened and closed by the app, not by the mouse. |
| `disabled` | `boolean` | `false` | Shows nothing. |
| `gutter` | `number` | `5` | Pixels between the two. |
| `color` | [`Color`](shared.md#colours) | | Of its ground. |
| `allowPointerEvents` | `boolean` | `false` | Lets it be clicked, if there is something to click. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- It is for what is good to know, not for what is needed: fingers don't hover.
- A `label` that is a snippet can hold more than a text.
- A list or window that scrolls does not cut it off.

---

[All components](../README.md#components)
