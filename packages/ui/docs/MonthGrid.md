# MonthGrid

A month over the whole width, with room in each day for what the app has there.

## Example

```svelte
<script lang="ts">
	import {DateSwitch, MonthGrid} from '@viancorp/ui';

	let month = $state(new Date());

	const concerts = [{id: 1, name: 'Trio', day: 12, isOpen: false}, {id: 2, name: 'Quartet', day: 20, isOpen: true}];
</script>

<DateSwitch bind:value={month} unit="month"/>

<MonthGrid bind:month getState={date => ({hatched: date.getDay() === 1, note: date.getDay() === 1 ? 'Closed' : undefined})} lines={3}>
	{#snippet day(date)}
		{#each concerts.filter(concert => concert.day === date.getDate()) as {id, name, isOpen} (id)}
			<MonthGrid.Item label={name} note={isOpen ? 'not confirmed' : undefined} variant={isOpen ? 'outline' : 'filled'}/>
		{/each}
	{/snippet}
</MonthGrid>
```

## Parameters

<!-- props: MonthGridProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `month` | `Date` | **required** | Any day of it. Also `bind:month`. |
| `getState` | `(date: Date) => MonthDayState \| undefined` | | How a day looks. |
| `adds` | `boolean` | `false` | A click on a day adds something: a plus shows under the mouse. |
| `loading` | `boolean` | `false` | The days are there, what is in them is on its way. |
| `lines` | `number` | `2` | So many items fit in a day. One more, and all of them are lower. What does not fit then is cut off. |
| `fills` | `boolean` | `false` | Takes the height that is left on a page, in a window of the whole screen or in a `Stack fits`, but no less than its `lines` need. |
| `today` | `Date` | now | The day that is marked as such, if the clock of this device is not the one that counts. |
| `locale` | `string` | that of the page | Language of the names. The page's own if not given. |
| `checkMove` | `(key: string, to: Date, from: Date) => boolean \| string \| string[]` | every day does | Whether a day takes it. A text, or several: it does, but this speaks against it. |

| Snippet | Type | What it does |
| --- | --- | --- |
| `day` | [`Snippet`](https://svelte.dev/docs/svelte/snippet)`<[date: Date]>` | What is in a day, below its number: a `MonthGrid.Item` for each thing. |

| Event | Type | What it does |
| --- | --- | --- |
| `onchange` | `(month: Date) => void` | The first day of another month: with the keys, or when a move is taken back. |
| `onselect` | `(date: Date, element: HTMLElement) => void` | A click on a day, not on something in it. The element is there for a `Menu` beside the day. |
| `onmove` | `(key: string, to: Date, from: Date) => unknown` | An item with this `key` was dropped on another day. With a promise it waits there until that is over. If it fails, or gives `false`, the item goes back. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<div>`.

<!-- end -->

### MonthDayState

What `getState` gives for a day.

<!-- type: MonthDayState -->

| Name | Type | What it does |
| --- | --- | --- |
| `hatched` | `boolean` | Closed, for whatever reason. It can still be clicked, and take what is moved. |
| `warning` | `boolean` | Something needs a look: a sign and an orange frame. |
| `chosen` | `boolean` | Chosen by the user: an accent frame. |
| `faded` | `boolean` | Over, for example. |
| `note` | `string` | Why, for a mouse that rests on it and for screen readers: "Closed: Christmas". |

<!-- end -->

## MonthGrid.Item

One line in a day. Outside of a grid it is a sample, for a [Legend](Legend.md).

<!-- props: MonthItemProps -->

| Parameter | Type | Default | What it does |
| --- | --- | --- | --- |
| `label` | `string` | **required** | Its name. |
| `short` | `string` | | In place of it where that does not fit, and always on a phone. |
| `note` | `string` | | More about it, for a mouse that rests on it and for screen readers: "approved". |
| `key` | `string` | | Its own among the items of a day. `MonthGrid` can move those that have one, if it has an `onmove`. |
| `color` | [`Color`](shared.md#colours) | | Gray if not given. |
| `variant` | `'filled'` \| `'light'` \| `'outline'` \| `'subtle'` | `'filled'` | How strong its colour is. `outline` is for what is not certain yet. |

| Event | Type | What it does |
| --- | --- | --- |
| `onclick` | `(event: MouseEvent) => void` | A click on it. The day does not hear of it. |
| `onremove` | `() => void` | Shows a cross under the mouse. The Delete key does the same. A finger needs another way: `onclick` with a `Menu`, for example. |

It also takes [margins, paddings and widths](shared.md#margins-paddings-and-widths), and everything else goes to its `<span>`.

<!-- end -->

## Moving things to another day

With an `onmove` each item that has a `key` can be taken to another day.

```svelte
<MonthGrid
	bind:month
	checkMove={(key, to) => {
		if (isClosed(to)) return false;                                  // this day does not take it
		return othersOn(to).map(({name}) => `Same day: ${name}`);        // it does, but this speaks against it
	}}
	onmove={(key, to, from) => save(key, to, from)}
>
	{#snippet day(date)}
		{#each concertsOn(date) as {id, name} (id)}<MonthGrid.Item key={id} label={name}/>{/each}
	{/snippet}
</MonthGrid>
```

- **With a mouse** at once. **With a finger** after it was held for a moment: one that moves sooner scrolls the page. **With the keyboard** Tab leads to the items, Space lifts one, the arrows and Page up and down choose
  the day, Enter drops it, Escape gives up. Enter lifts one too, if it has no `onclick`.
- `checkMove` is asked for every day of the month, and again when the data changes. Days that take the item light up, the others step back. A text, or several, turns the day orange and travels along with the name.
- Held at an arrow of a [DateSwitch](DateSwitch.md) with `unit="month"` the month turns. At the end of the screen the page scrolls.
- Let go anywhere else, or after Escape, it slides back, and the month it came from is open again.
- With a promise from `onmove` the item waits in its new day until that is over. If it fails or gives `false`, the item goes back. What to say about it is up to the app: a message with "Undo", or an error.
- If the item disappears from its day meanwhile, it is let go.

## Notes

- It always has six weeks, so nothing moves from month to month or while it loads.
- `lines` makes the days as high as so many items. What does not fit is cut off: let the last one say "+3" where there can be many.
- `onselect` gives the day and its element, for a [Menu](Menu.md) beside it. With `adds` a plus shows under the mouse.
- Several days are chosen by the app: `onselect` tells of each click, and `chosen` shows them. An [ActionBar](ActionBar.md) is there for what comes next.
- `short` of an item stands there where its `label` does not fit, and always on a phone. The cross of `onremove` needs a mouse: a finger needs another way, an `onclick` with a `Menu`, for example.
- To choose a day there is the small [Calendar](Calendar.md).

---

[All components](../README.md#components)
