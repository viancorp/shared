<!-- What a DatePicker opens. It closes with the day, or with null for none. Not exported. -->
<script lang="ts">
	import Button from '../buttons/Button.svelte';
	import type {WindowProps} from '../modals/modals.js';
	import {getTexts} from '../texts.svelte.js';
	import Calendar, {type CalendarLimits} from './Calendar.svelte';

	interface Props extends CalendarLimits, WindowProps<Date | null> {
		value?: Date | null;
		nullable: boolean;
	}

	let {nullable, close, modalID: _, value, ...rest}: Props = $props();
</script>

<Calendar {...rest} {value} autofocus={Boolean(value)} onchange={close}/>

{#if nullable && value}
	<Button color="gray" fullSize mt="xs" onclick={() => close(null)} size="md" variant="subtle">{getTexts().clear}</Button>
{/if}
