# Code

A short code, or a number that is read letter by letter.

## Example

```svelte
<script lang="ts">
	import {Code, Text} from '@viancorp/ui';
</script>

<Text>Press <Code>F2</Code> to search</Text>
```

## Parameters

<!-- props: CodeProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `color` | [`Color`](shared.md#colours) | `'gray'` | Of its ground and its text. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `children` | [`Snippet`](https://svelte.dev/docs/svelte/snippet) | What is in it. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<code>`.

<!-- end -->

---

[All components](../README.md#components)
