<!--
	A button that opens a list of things to do, each a `Menu.Item`. The arrows, Home and End go through them. Or the list alone, beside the element `at`.
-->
<script lang="ts" module>
	import type {BoxProps} from '../style.js';
	import type {DropdownPlace} from './Dropdown.svelte';

	export type MenuProps = Omit<BoxProps, 'role' | 'title' | 'onclose'> & DropdownPlace;
</script>

<script lang="ts">
	import Dropdown from './Dropdown.svelte';

	let {onkeydown, ...props}: MenuProps = $props();

	function move(event: KeyboardEvent & {currentTarget: HTMLElement}) {
		const items = [...event.currentTarget.querySelectorAll<HTMLElement>('[role=menuitem]:not(:disabled)')];
		const current = items.findIndex(item => item === document.activeElement);

		const next = {ArrowDown: current + 1, ArrowUp: Math.max(current, 0) - 1, Home: 0, End: -1}[event.key];
		if (next === undefined || !items.length) return;

		event.preventDefault();
		event.stopPropagation();
		items[(next + items.length) % items.length].focus();
	}
</script>

<Dropdown
	{...props}
	onkeydown={event => {
		move(event);
		onkeydown?.(event);
	}}
	role="menu"
/>
