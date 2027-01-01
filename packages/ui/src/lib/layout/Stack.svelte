<script lang="ts" module>
	import type {BoxProps, Length} from '../style.js';

	export interface StackProps extends BoxProps {
		/** Between what is in it. With `fits` it is the one of a page, where nobody says it. */
		spacing?: Length;
		/** How they stand from left to right, as `align-items`: `center`, for example */
		align?: string;
		/** Where they stand when there is more height than they need, as `justify-content` */
		justify?: string;
		/**
		 * As high as there is room on the page or in the window of the whole screen, in a smaller window at most that. A `Scrollable fills` in it takes what
		 * the rest leaves. It has everything that is in its place in it, but for a `TopBar` above it. A window at the bottom of a phone is as high as what
		 * is in it, and scrolls as a whole.
		 */
		fits?: boolean;
	}
</script>

<script lang="ts">
	import {onMount} from 'svelte';
	import {length, styles, takeSpacing} from '../style.js';
	import {checkRoom, getPlace, setPlace} from './place.js';

	let {
		align = 'stretch', fits = false, spacing = fits ? 'var(--ui-gap)' : 'md', justify = fits ? 'flex-start' : 'center',
		class: className, style, children, ...props
	}: StackProps = $props();

	const box = $derived(takeSpacing(props));

	let element: HTMLElement;

	// It never changes.
	// svelte-ignore state_referenced_locally
	if (fits) {
		const place = getPlace();

		// A TopBar in it is a part of its height.
		setPlace({kind: 'column', setBar: () => undefined});

		onMount(() => {
			// Once the place knows how high its TopBar is
			const timer = setTimeout(() => checkRoom(element, place), 100);

			return () => clearTimeout(timer);
		});
	}
</script>

<div
	{...box.rest}
	bind:this={element}
	class={['stack', {fits}, className]}
	data-column={fits ? '' : undefined}
	style={styles(`align-items:${align}`, `justify-content:${justify}`, `--ui-column-gap:${length(spacing)}`, box.spacing, style)}
>
	{@render children?.()}
</div>

<style>
	.stack {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: var(--ui-column-gap);
	}

	/* A list in it is as high as its contents, and gives way when there is no room for that: in a smaller window nothing is empty. */
	.fits {
		--fill: auto;
		--fill-least: 0px;
		height: var(--room-height);
		max-height: var(--room);
	}
</style>
