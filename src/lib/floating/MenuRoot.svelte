<!-- A button that opens a list of things to do, each a `Menu.Item`. The arrows, Home and End go through them. -->
<script lang="ts" module>
	import type {DropdownProps} from './Dropdown.svelte';

	export interface MenuProps extends Omit<DropdownProps, 'role'> {}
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
