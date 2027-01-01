# Group

Things side by side, on a new line where there is no room.

## Example

```svelte
<script lang="ts">
	import {Button, Group} from '@viancorp/ui';
</script>

<Group position="right">
	<Button color="gray">Cancel</Button>
	<Button>Save</Button>
</Group>
```

## Parameters

<!-- props: GroupProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `position` | `'left'` \| `'center'` \| `'right'` \| `'apart'` | `'left'` | Where they stand in the line. `apart` puts the first at the left end and the last at the right. |
| `align` | `string` | `'center'` | How they stand to one another in height, as `align-items`: `flex-end`, for example. |
| `spacing` | [`Length`](shared.md#sizes-and-lengths) | `'md'` | Between them. |
| `grow` | `boolean` | `false` | Children share the whole width equally. |
| `noWrap` | `boolean` | `false` | All on one line, also when there is too little room. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

## Notes

- Things below one another: [Stack](Stack.md).

---

[All components](../README.md#components)
