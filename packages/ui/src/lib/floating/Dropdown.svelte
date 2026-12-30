<!--
	A button that opens a small panel, for filters for example. For things to do there is `Menu`.
	It closes with Escape, a click beside it, or when the focus goes elsewhere or the button scrolls away.
-->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {HTMLButtonAttributes} from 'svelte/elements';
	import type {BoxProps} from '../style.js';

	/** What makes a button open it. */
	export interface DropdownControl extends Required<Pick<HTMLButtonAttributes, 'id' | 'aria-haspopup' | 'aria-expanded' | 'onclick'>> {
		'aria-controls'?: string;
	}

	export interface DropdownProps extends Omit<BoxProps, 'role'> {
		/** The button, with the attributes it is given: `<Button {...attributes}>Filters</Button>` */
		control: Snippet<[DropdownControl]>;
		/** `menu` is for `Menu`. */
		role?: 'dialog' | 'menu';
	}
</script>

<script lang="ts">
	import {setContext} from 'svelte';
	import {inView} from '../in-view.js';
	import {styles, takeSpacing} from '../style.js';
	import {CLOSE_DROPDOWN} from './dropdown.js';
	import Floating from './Floating.svelte';

	let {control, role = 'dialog', onkeydown, onfocusout, class: className, style, children, ...props}: DropdownProps = $props();

	const uid = $props.id();
	const controlID = `${uid}-control`;
	const panelID = `${uid}-panel`;

	const {spacing, rest} = $derived(takeSpacing(props));

	let anchor: HTMLElement;
	let isOpen = $state(false);

	/** Closes it for the user, whose focus goes back to the button. */
	function close() {
		document.getElementById(controlID)?.focus({preventScroll: true});
		isOpen = false;
	}

	setContext(CLOSE_DROPDOWN, close);

	function keydown(event: KeyboardEvent) {
		if (!isOpen) return;

		if (event.key === 'Escape') {
			// Not the window around it as well
			event.preventDefault();
			event.stopPropagation();
			close();
		}

		// On from the button. The entries of a menu are no stops.
		if (event.key === 'Tab' && role === 'menu') close();
	}

	/** The panel itself, never a button in it: a barcode scanner ends with Enter and would press it. */
	function focus(panel: HTMLElement) {
		panel.focus({preventScroll: true});
	}

	const isInside = (target: EventTarget | null) => target instanceof Node && anchor.contains(target);
</script>

<svelte:document
	onpointerdowncapture={({target}) => {
		if (isOpen && !isInside(target)) isOpen = false;
	}}
/>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	{...rest}
	bind:this={anchor}
	class={['dropdown', className]}
	onfocusout={event => {
		// Without a target the focus left the page, not the panel.
		if (event.relatedTarget && !isInside(event.relatedTarget)) isOpen = false;
		onfocusout?.(event);
	}}
	onkeydown={event => {
		onkeydown?.(event);
		keydown(event);
	}}
	style={styles(spacing, style)}
	{@attach inView(isInView => {
		if (!isInView) isOpen = false;
	})}
>
	{@render control({
		id: controlID,
		'aria-haspopup': role,
		'aria-expanded': isOpen,
		'aria-controls': isOpen ? panelID : undefined,
		onclick: () => isOpen = !isOpen,
	})}

	{#if isOpen}
		<Floating id={panelID} aria-labelledby={controlID} class={role} {role} tabindex={-1} {@attach focus}>
			{@render children?.()}
		</Floating>
	{/if}
</div>

<style>
	/* As wide as its button, also in a Stack */
	.dropdown {
		display: inline-block;
		width: fit-content;
	}

	.dropdown > :global(.dialog) {
		padding: var(--ui-space-md);
	}

	.dropdown > :global(.menu) {
		padding: 4px;
	}
</style>
