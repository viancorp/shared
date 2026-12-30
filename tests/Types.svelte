<!-- What TypeScript must work out for components with values of their own kind. What it must refuse is in types.ts. -->
<script lang="ts">
	import {ChipGroup, DatePicker, EditableText, NativeSelect, NumberInput, OrderedList, RadioGroup, SegmentedControl, TextInput} from '../src/lib/index.js';

	type Status = 'free' | 'busy';

	let status = $state<Status>('free');
	let day = $state(new Date());
	let amount = $state(1);
	let name = $state('');
	let maybe = $state<number | null>(null);
</script>

<NativeSelect bind:value={status} items={['free', 'busy']} onchange={next => status = next}/>
<SegmentedControl items={[{value: 'free', label: 'Free'}, {value: 'busy', label: 'Busy'}]} onchange={next => status = next} value={status}/>
<SegmentedControl bind:value={status} items={['free', 'busy']}/>
<RadioGroup items={[{value: 1, label: 'One'}, 2]} onchange={next => amount = next} value={amount}/>
<ChipGroup items={['free', 'busy']} onchange={next => status = next[0]} value={[status]}/>

<TextInput onchange={next => name = next} value={name}/>

<NumberInput onchange={next => amount = next}/>
<NumberInput nullable onchange={next => maybe = next}/>
<DatePicker onchange={next => day = next} value={day}/>

<EditableText isNumber onchange={next => amount = next}/>
<EditableText isNumber nullable onchange={next => maybe = next}/>
<EditableText items={['a']} onchange={next => next.trim()}/>

<OrderedList getKey={({id}) => id} getLabel={({name}) => name} items={[{id: 1, name: 'a'}]} onmove={(from, to) => amount = to - from}>
	{#snippet children({name})}{name.trim()}{/snippet}
</OrderedList>

{maybe}
