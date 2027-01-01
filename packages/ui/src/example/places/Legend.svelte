<!-- What the looks of a day mean -->
<script lang="ts">
	import {Legend, MonthGrid, Swatch} from '../../lib/index.js';
	import {CLOSED_NOTE} from './days-off.svelte.js';

	let {isAdmin = false}: {isAdmin?: boolean} = $props();
</script>

<Legend>
	<Legend.Item label="Approved"><MonthGrid.Item label="Name"/></Legend.Item>
	<Legend.Item label="Asked"><MonthGrid.Item color={isAdmin ? 'yellow' : undefined} label="Name" variant={isAdmin ? 'light' : 'outline'}/></Legend.Item>
	<Legend.Item label={CLOSED_NOTE}><Swatch hatched/></Legend.Item>
</Legend>
