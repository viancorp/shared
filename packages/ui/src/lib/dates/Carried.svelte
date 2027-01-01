<!-- What travels from day to day of a `MonthGrid`: the name, and what speaks against the day it is on. Not exported. -->
<script lang="ts">
	import {onMount} from 'svelte';
	import {prefersReducedMotion} from 'svelte/motion';
	import Icon from '../icons/Icon.svelte';
	import type {DragPoint} from '../press/drag.js';

	interface Props {
		label: string;
		ink: string;
		warnings: readonly string[];
	}

	let {label, ink, warnings}: Props = $props();

	/** To the edge of the screen, and from the pointer */
	const MARGIN = 4;
	const BESIDE = {x: 8, y: 10};
	const ABOVE_FINGER = 26;

	let element: HTMLElement;
	let name: HTMLElement;
	/** Where `position: fixed` counts from: not the corner of the screen while something around it moves, a window that opens for example */
	let origin = {x: 0, y: 0};
	let place = {x: 0, y: 0};
	let point: DragPoint | undefined;

	onMount(() => {
		const {left, top} = element.getBoundingClientRect();
		origin = {x: left - place.x, y: top - place.y};
	});

	const toTransform = (x: number, y: number, size = 1) => `translate(${x - origin.x}px, ${y - origin.y}px) scale(${size})`;

	function put(x: number, y: number) {
		place = {x: x - origin.x, y: y - origin.y};
		element.style.transform = toTransform(x, y);
	}

	/** Beside the mouse, above a finger, and all of it on the screen */
	export function follow(next: DragPoint | undefined = point) {
		point = next;
		if (!point) return;

		const {x, y, isFinger} = point;
		const {offsetWidth: width, offsetHeight: height} = element;
		const {clientWidth, clientHeight} = document.documentElement;
		const clamp = (value: number, most: number) => Math.max(MARGIN, Math.min(value, most - MARGIN));

		put(
			clamp(isFinger ? x - width / 2 : x + BESIDE.x, clientWidth - width),
			clamp(isFinger ? y - height - ABOVE_FINGER : y + BESIDE.y, clientHeight - height),
		);
	}

	// It is as large as its texts.
	$effect(() => {
		void warnings;
		follow();
	});

	export function putOn({left, top}: DOMRect) {
		point = undefined;
		put(left, top);
	}

	/** So that its name ends on the one of that item, and as large as it */
	function onto(item: HTMLElement): string {
		const label = [...item.querySelectorAll<HTMLElement>('.label')].find(({offsetHeight}) => offsetHeight) ?? item;
		const size = parseFloat(getComputedStyle(label).fontSize) / parseFloat(getComputedStyle(name).fontSize);
		const {left, top, height} = label.getBoundingClientRect();

		return toTransform(left - name.offsetLeft * size, top + height / 2 - (name.offsetTop + name.offsetHeight / 2) * size, size);
	}

	/** Slides onto an item in a day, or goes out where it is. */
	export async function slideTo(item: HTMLElement | undefined): Promise<void> {
		point = undefined;
		if (prefersReducedMotion.current) return;

		const end = item ? {transform: onto(item), opacity: .7} : {opacity: 0};

		try {
			await element.animate([{}, end], {duration: 180, easing: 'cubic-bezier(.2, .8, .2, 1)', fill: 'forwards'}).finished;
		} catch {
			// It was taken away meanwhile.
		}
	}
</script>

<div bind:this={element} aria-hidden="true" class="carried">
	<div bind:this={name} class="name" style:color={ink}>{label}</div>
	{#each warnings as warning (warning)}
		<div class="warning"><Icon name="warning" size={18}/>{warning}</div>
	{/each}
</div>

<style>
	.carried {
		position: fixed;
		z-index: var(--ui-z-tooltip);
		top: 0;
		left: 0;
		box-sizing: border-box;
		width: max-content;
		max-width: min(400px, calc(100vw - 8px));
		padding: 7px 10px;
		border: 1px solid var(--ui-text-dimmed);
		border-radius: 6px;
		background-color: var(--ui-hover);
		box-shadow: var(--ui-shadow);
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-sm);
		line-height: 1.25;
		pointer-events: none;
		transform-origin: 0 0;
		will-change: transform;
	}

	.name {
		overflow: hidden;
		font-weight: 700;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.warning {
		display: flex;
		align-items: flex-start;
		gap: 6px;
		margin-top: 4px;
		color: var(--ui-orange-ink);
	}

	.warning > :global(svg) {
		flex: none;
	}
</style>
