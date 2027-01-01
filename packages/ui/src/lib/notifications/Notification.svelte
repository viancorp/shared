<!--
	One message with a coloured edge, or a spinner. On its own in a page, or shown by `notifications`.
	Sizes and colours from svelteui, MIT, Copyright (c) 2022 Kamell. See THIRD-PARTY.md.
-->
<script lang="ts" module>
	import type {BoxProps, Color} from '../style.js';
	import type {NotificationAction} from './notifications.js';

	export interface NotificationProps extends Omit<BoxProps, 'title' | 'onclose'> {
		/** The message. More about it is what is in it. */
		title: string;
		/** Of its edge */
		color?: Color;
		/** A spinner in place of the edge */
		loading?: boolean;
		/** One button, to undo for example */
		action?: NotificationAction;
		/** Shows a cross */
		onclose?: () => void;
	}
</script>

<script lang="ts">
	import ActionIcon from '../buttons/ActionIcon.svelte';
	import Loader from '../feedback/Loader.svelte';
	import Icon from '../icons/Icon.svelte';
	import {styles, takeSpacing, tone} from '../style.js';
	import {getTexts} from '../texts.svelte.js';

	let {title, color = 'accent', loading = false, action, onclose, class: className, style, children, ...props}: NotificationProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<div
	role="alert"
	{...rest}
	class={['notification', {loading}, className]}
	style={styles(`--edge:${tone(color, 'solid')}`, spacing, style)}
>
	{#if loading}
		<Loader {color} size={28}/>
	{/if}

	<div class="content">
		<div class="title">{title}</div>

		{#if children}
			<div class="details">{@render children()}</div>
		{/if}
	</div>

	{#if action}
		<button type="button" class="action" onclick={action.onclick}>{action.label}</button>
	{/if}

	{#if onclose}
		<ActionIcon label={getTexts().close} onclick={onclose}>
			<Icon name="close" size={16}/>
		</ActionIcon>
	{/if}
</div>

<style>
	.notification {
		position: relative;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		min-height: 50px;
		padding: 11px 5px 11px 22px;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-surface);
		box-shadow: var(--ui-shadow);
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-sm);
		line-height: 1.4;
	}

	.notification::before {
		content: '';
		position: absolute;
		top: 4px;
		bottom: 4px;
		left: 4px;
		width: 6px;
		border-radius: var(--ui-radius-sm);
		background-color: var(--edge);
	}

	.loading {
		gap: 16px;
		padding-left: 11px;
	}

	.loading::before {
		content: none;
	}

	.content {
		flex: 1;
		min-width: 0;
		margin-right: 10px;
		overflow-wrap: anywhere;
	}

	.title {
		color: var(--ui-text-strong);
		font-weight: 500;
	}

	.details {
		margin-top: 2px;
		color: var(--ui-text-dimmed);
	}

	.action {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		min-width: 44px;
		height: 44px;
		margin: -8px 0;
		padding: 0 12px;
		border: 0;
		border-radius: var(--ui-radius-sm);
		background-color: transparent;
		color: var(--ui-accent-line);
		cursor: pointer;
		font-family: inherit;
		font-size: inherit;
		font-weight: 600;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	.action:focus-visible {
		outline: 2px solid var(--ui-focus);
	}

	.action:active {
		transform: translateY(1px);
	}

	@media (hover: hover) {
		.action:hover {
			background-color: var(--ui-hover);
		}
	}

	/* `Press` answers there. */
	@media (pointer: coarse) and (max-width: 600px) {
		.action:active {
			transform: none;
		}
	}
</style>
