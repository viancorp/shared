# SkeletonCards

Stands in for the cards of a list while they load.

## Example

```svelte
<script lang="ts">
	import {ListCard, SkeletonCards} from '@viancorp/ui';

	let albums = $state<string[]>();
</script>

{#each albums as title (title)}
	<ListCard>{title}</ListCard>
{:else}
	<SkeletonCards actions={1} cards={4}/>
{/each}
```

## Parameters

<!-- props: SkeletonCardsProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `cards` | `number` | `6` | How many stand in. |
| `actions` | `number` | `0` | How many buttons a card has at its right end. |
| `low` | `boolean` | `false` | For low rows: cards with a `start`. |

<!-- end -->

## Notes

- They are as high as a [ListCard](ListCard.md) with a name, a line and tags, so nothing moves when the data comes.
- What is quick to load never shows them. They fade towards the last one, because how many there will be is not known.

---

[All components](../README.md#components)
