<!--
	The main menu, at the left, the top or the bottom, and the page beside it. In the root layout around `children()`, once someone is signed in. How large
	the menus are the app says in its CSS: `--ui-side-bar`, `--ui-top-bar`, `--ui-bottom-bar`. The rest of its props goes to <main>.
-->
<script lang="ts" module>
	import type {Snippet} from 'svelte';
	import type {HTMLAttributes} from 'svelte/elements';
	import type {SpacingProps} from '../style.js';

	export interface AppFrameProps extends HTMLAttributes<HTMLElement>, SpacingProps {
		/** At the left, `--ui-side-bar` wide */
		side?: Snippet;
		/** At the top, `--ui-top-bar` high */
		header?: Snippet;
		/** At the bottom, `--ui-bottom-bar` high: a `BottomMenu` */
		footer?: Snippet;
		/** At the top edge over everything, windows too, for as long as there is something in it: a new version of the app, for example */
		banner?: Snippet;
		/** The page */
		children: Snippet;
	}
</script>

<script lang="ts">
	import {styles, takeSpacing} from '../style.js';
	import {wheelsList} from './page-lists.js';
	import {type Bar, setPlace} from './place.js';

	let {side, header, footer, banner, class: className, style, children, ...props}: AppFrameProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	let bar = $state<Bar>();
	setPlace({kind: 'page', setBar: next => bar = next});

	// What gets the cursor comes out between the menus and bars, below the TopBar, where the titles of a table are too: see `--ui-table-header-top` below.
	$effect(() => {
		const menu = header ? 'var(--ui-top-bar) + env(safe-area-inset-top, 0px)' : '0px';
		const {style} = document.documentElement;
		style.scrollPaddingBottom = 'calc(var(--ui-bottom-bar) + env(safe-area-inset-bottom, 0px) + var(--ui-action-bar))';
		style.scrollPaddingTop = bar?.isSticky ? `calc(${menu} - var(--ui-bar-hides) + ${bar.height}px)` : `calc(${menu})`;

		return () => style.scrollPaddingTop = style.scrollPaddingBottom = '';
	});
</script>

{#if header}
	<header {@attach wheelsList}>{@render header()}</header>
{/if}

{#if side}
	<nav {@attach wheelsList}>{@render side()}</nav>
{/if}

<main
	{...rest}
	{@attach wheelsList}
	class={[{hasHeader: header, hasStickyBar: bar?.isSticky}, className]}
	data-column
	style={styles(bar && `--bar-height:${bar.height}px`, spacing, style)}
>
	{@render children()}
</main>

{#if footer}
	<div class="footer" {@attach wheelsList}>{@render footer()}</div>
{/if}

{#if banner}
	<div class="banner">{@render banner()}</div>
{/if}

<style>
	header,
	nav,
	.footer {
		position: fixed;
		z-index: var(--ui-z-frame);
		right: 0;
		bottom: 0;
		left: 0;
	}

	header,
	nav {
		top: 0;
		box-sizing: border-box;
		background-color: var(--ui-background);
	}

	header {
		bottom: auto;
		height: calc(var(--ui-top-bar) + env(safe-area-inset-top, 0px));
		padding-top: env(safe-area-inset-top, 0px);
		border-bottom: 1px solid var(--ui-field-border);
	}

	nav {
		top: var(--ui-top-bar);
		right: auto;
		width: var(--ui-side-bar);
		border-right: 1px solid var(--ui-field-border);
	}

	.banner {
		position: fixed;
		z-index: var(--ui-z-notification);
		top: 0;
		right: 0;
		left: 0;
	}

	main {
		--menu-top: 0px;
		--edge-top: calc(var(--ui-page-padding) + env(safe-area-inset-top, 0px));
		--edge-side: var(--ui-page-padding);
		--edge-end: var(--ui-page-padding);
		--edge-bottom: calc(var(--ui-page-padding) + var(--ui-bottom-bar) + env(safe-area-inset-bottom, 0px));
		--bar-above: var(--edge-top);
		--bar-below: var(--ui-gap);
		--bar-end: var(--edge-end);
		--bar-top: calc(var(--menu-top) - var(--ui-bar-hides));
		--room: calc(var(--ui-screen) - var(--menu-top) - var(--bar-height, var(--edge-top)) - var(--edge-bottom));
		--room-height: var(--room);
		--fill: 0px;
		--fill-least: var(--ui-list-least);
		--stay-top: calc(var(--menu-top) + var(--edge-top));
		--stay-bottom: var(--edge-bottom);
		--ui-table-header-top: var(--menu-top);
		--ui-column-gap: var(--ui-gap);
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		gap: var(--ui-column-gap);
		min-height: var(--ui-screen);
		padding: calc(var(--menu-top) + var(--edge-top)) var(--edge-end) calc(var(--edge-bottom) + var(--ui-action-bar)) calc(var(--ui-side-bar) + var(--edge-side));
	}

	/* Half of what is above a TopBar scrolls away there: then it has as much above it as below it. */
	@media (pointer: coarse) and (max-width: 600px) {
		main {
			--bar-below: var(--ui-bar-below);
		}
	}

	/* That one has the line of an iPhone above it. */
	.hasHeader {
		--menu-top: calc(var(--ui-top-bar) + env(safe-area-inset-top, 0px));
		--edge-top: var(--ui-page-padding);
	}

	.hasStickyBar {
		--ui-table-header-top: calc(var(--bar-top) + var(--bar-height));
		--stay-top: var(--ui-table-header-top);
	}
</style>
