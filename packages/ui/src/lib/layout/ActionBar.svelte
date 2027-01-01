<!--
	Comes up at the bottom of a page, above its `BottomMenu`, for as long as there is something to do: to save what was changed, or to ask for the days
	that were chosen. It lies over the page and moves nothing on it, and the page can be scrolled further by as much. In an `{#if}`, anywhere on the page.
-->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {HTMLAttributes} from 'svelte/elements';
	import type {SpacingProps} from '../style.js';

	export interface ActionBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onclose'>, SpacingProps {
		/** In one line with the cross: a `Title`, and what belongs beside it */
		title?: Snippet;
		/** With it there is a cross, and Escape closes too. */
		onclose?: () => void;
	}
</script>

<script lang="ts">
	import {prefersReducedMotion} from 'svelte/motion';
	import {fly} from 'svelte/transition';
	import ActionIcon from '../buttons/ActionIcon.svelte';
	import Icon from '../icons/Icon.svelte';
	import {hotkeys} from '../keys/hotkeys.js';
	import {styles, takeSpacing} from '../style.js';
	import {getTexts} from '../texts.svelte.js';
	import {makeRoom} from './action-room.js';
	import {getPlace} from './place.js';

	let {title, onclose, class: className, style, children, ...props}: ActionBarProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	const place = getPlace();
	if (!place || place.kind === 'window') throw new Error('An ActionBar only works on a page (AppFrame). In a window there is the TopBar');

	let height = $state(0);

	$effect(() => makeRoom(height));

	hotkeys([['Escape', () => onclose?.()]]);
</script>

<section
	{...rest}
	bind:offsetHeight={height}
	class={['bar', className]}
	style={styles(spacing, style)}
	transition:fly|global={{y: prefersReducedMotion.current ? 0 : height || 120, duration: 200, opacity: prefersReducedMotion.current ? 0 : 1}}
>
	{#if title || onclose}
		<div class="top">
			<div class="title">{@render title?.()}</div>
			{#if onclose}<ActionIcon label={getTexts().close} mr="var(--cross)" onclick={onclose} size="lg"><Icon name="close" size={20}/></ActionIcon>{/if}
		</div>
	{/if}

	{@render children?.()}
</section>

<style>
	.bar {
		--cross: calc(8px - var(--ui-page-padding)); /* as far from the side as in a window at the bottom */
		position: fixed;
		z-index: calc(var(--ui-z-frame) - 1);
		right: 0;
		bottom: calc(var(--ui-bottom-bar) + env(safe-area-inset-bottom, 0px));
		left: var(--ui-side-bar);
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: var(--ui-space-xs);
		max-width: 480px;
		max-height: 60vh;
		margin: 0 auto;
		padding: var(--ui-page-padding);
		overflow-y: auto;
		border-radius: var(--ui-radius-lg) var(--ui-radius-lg) 0 0;
		background-color: var(--ui-hover);
		box-shadow: var(--ui-shadow);
		color: var(--ui-text);
		font-family: var(--ui-font);
	}

	/* The first line is as high as the cross, whether it is there or not. */
	.top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--ui-bar-gap);
		min-height: var(--ui-icon-lg);
	}

	.title {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--ui-bar-gap);
		min-width: 0;
	}
</style>
