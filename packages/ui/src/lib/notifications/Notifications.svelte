<!-- What `notifications` shows. Once, in the root layout. -->
<script lang="ts">
	import {flip} from 'svelte/animate';
	import {prefersReducedMotion} from 'svelte/motion';
	import {fly} from 'svelte/transition';
	import {getTexts} from '../texts.svelte.js';
	import Notification from './Notification.svelte';
	import {type NotificationItem, notifications} from './notifications.js';

	const colors = {success: 'teal', warn: 'yellow', error: 'red', loading: 'accent'};

	function run({id, action}: NotificationItem) {
		notifications.close(id);
		action?.onclick();
	}
</script>

<div class="notifications">
	{#each $notifications as item (item.id)}
		<div transition:fly={{x: prefersReducedMotion.current ? 0 : 200, duration: 200}} animate:flip={{duration: 200}}>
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
	/* The oldest at the bottom. Above a bar at the bottom, and out of the way of clicks beside it. */
	.notifications {
		position: fixed;
		z-index: var(--ui-z-notification);
		right: 20px;
		bottom: calc(20px + var(--ui-bottom-bar) + env(safe-area-inset-bottom, 0px));
		display: flex;
		flex-direction: column-reverse;
		align-items: flex-end;
		gap: 2px;
		max-width: min(480px, calc(100vw - 40px));
		pointer-events: none;
	}

	.notifications > div {
		min-width: min(300px, calc(100vw - 40px));
		pointer-events: auto;
	}
</style>
