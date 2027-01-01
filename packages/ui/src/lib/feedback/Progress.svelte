<!-- How much of something is done, with a text on it. -->
<script lang="ts" module>
	import type {BoxProps, Color} from '../style.js';

	export interface ProgressProps extends Omit<BoxProps, 'color' | 'children'> {
		/** 0 to 100 */
		value: number;
		/** What it says: `3 of 10` */
		label: string;
		/** Of the part that is done */
		color?: Color;
	}
</script>

<script lang="ts">
	import {styles, takeSpacing, tone} from '../style.js';

	let {value, label, color = 'accent', class: className, style, ...props}: ProgressProps = $props();

	const {spacing, rest} = $derived(takeSpacing(props));

	// 0 of 0 is no number.
	const done = $derived(Math.min(Math.max(value || 0, 0), 100));
</script>

<div
	aria-label={label}
	{...rest}
	aria-valuemax={100}
	aria-valuemin={0}
	aria-valuenow={done}
	class={['progress', className]}
	role="progressbar"
	style={styles(spacing, style)}
>
	<div class="label">{label}</div>
	<!-- The same text once more, in the colour that can be read on the bar. It ends where the bar ends. -->
	<div class="label done" aria-hidden="true" style="--rest:{100 - done}%;background-color:{tone(color, 'fill')};color:{tone(color, 'on')}">{label}</div>
</div>

<style>
	.progress {
		position: relative;
		box-sizing: border-box;
		height: 25px;
		overflow: hidden;
		border-radius: var(--ui-radius-sm);
		background-color: var(--ui-border);
		color: var(--ui-text-strong);
		font-family: var(--ui-font);
		font-size: var(--ui-font-size-md);
		font-variant-numeric: tabular-nums;
		font-weight: 600;
	}

	.label {
		position: absolute;
		top: 0;
		right: 0;
		bottom: 0;
		left: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		white-space: nowrap;
	}

	.done {
		clip-path: inset(0 var(--rest) 0 0);
		transition: clip-path 400ms ease-out, background-color 400ms ease-out;
	}

	@media (prefers-reduced-motion: reduce) {
		.done {
			transition: none;
		}
	}
</style>
