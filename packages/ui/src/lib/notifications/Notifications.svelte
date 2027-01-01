<!--
	What `notifications` shows. Once, in the root layout. What is in it is a line that stays for as long as the app says, in the middle at the bottom: a
	`Notification` about lost data, for example. On a phone the others stand above it, and all of them above its keyboard.
-->
<script lang="ts" module>
	import type {Snippet} from 'svelte';

	export interface NotificationsProps {
		/** A line that stays at the bottom for as long as it is there: a `Notification` */
		children?: Snippet;
	}
</script>

<script lang="ts">
	import {flip} from 'svelte/animate';
	import {prefersReducedMotion} from 'svelte/motion';
	import {fly} from 'svelte/transition';
	import {getHiddenByKeyboard} from '../keyboard.js';
	import {onPhone} from '../phone.js';
	import {getTexts} from '../texts.svelte.js';
	import Notification from './Notification.svelte';
	import {type NotificationItem, notifications} from './notifications.js';

	let {children}: NotificationsProps = $props();

	const hidden = $derived(onPhone.current ? getHiddenByKeyboard().bottom : 0);

	const colors = {success: 'teal', warn: 'yellow', error: 'red', loading: 'accent'};

	function run({id, action}: NotificationItem) {
		notifications.close(id);
		action?.onclick();
	}
</script>

<div class="notifications" style:--hidden="{hidden}px">
	<div class="line">{@render children?.()}</div>

	{#each $notifications as item (item.id)}
		<div class="item" transition:fly={{x: prefersReducedMotion.current ? 0 : 200, duration: 200}} animate:flip={{duration: prefersReducedMotion.current ? 0 : 200}}>
			<Notification
				action={item.action && {...item.action, onclick: () => run(item)}}
				color={colors[item.status]}
				loading={item.status === 'loading'}
				onclose={item.status === 'loading' ? undefined : () => notifications.close(item.id)}
				role={item.status === 'error' || item.status === 'warn' ? 'alert' : 'status'}
				title={item.message ?? (item.status === 'loading' ? getTexts().loading : getTexts().error)}
			/>
		</div>
	{/each}
</div>

<style>
	/* The oldest at the bottom. Above the bars at the bottom or the keyboard, which covers those, and out of the way of clicks beside it. */
	.notifications {
		--edge: var(--ui-space-lg);
		--width: calc(100vw - 2 * var(--edge));
		position: fixed;
		z-index: var(--ui-z-notification);
		right: var(--edge);
		bottom: calc(var(--edge) + max(var(--hidden), var(--ui-bottom-bar) + env(safe-area-inset-bottom, 0px) + var(--ui-action-bar)));
		display: flex;
		flex-direction: column-reverse;
		align-items: flex-end;
		gap: 2px;
		max-width: min(480px, var(--width));
		pointer-events: none;
		transition: bottom .2s;
	}

	.item,
	.line {
		min-width: min(300px, var(--width));
		pointer-events: auto;
	}

	.line:empty {
		display: none;
	}

	@media not all and (pointer: coarse) and (max-width: 600px) {
		.line {
			position: fixed;
			right: 0;
			bottom: inherit;
			left: 0;
			width: fit-content;
			max-width: inherit;
			margin: 0 auto;
		}
	}

	@media (pointer: coarse) and (max-width: 600px) {
		.line {
			width: var(--width);
		}
	}
</style>
