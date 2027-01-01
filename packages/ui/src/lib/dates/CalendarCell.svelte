<!-- A day, month or year to choose in the calendar. Not exported. -->
<script lang="ts" module>
	import type {HTMLButtonAttributes} from 'svelte/elements';

	/** What the calendar says about a date */
	export interface CellState {
		/** Tab leads to it */
		isCursor: boolean;
		isSelected: boolean;
		/** Between the first and the last of a period, or one of them */
		isInRange: boolean;
		isFirst: boolean;
		isLast: boolean;
		/** Holds today. Only months and years. */
		isCurrent: boolean;
		disabled: boolean;
		onclick: () => void;
	}

	interface Props extends CellState, Omit<HTMLButtonAttributes, keyof CellState> {
		/** Not of the month that is shown */
		isOutside?: boolean;
		isMarked?: boolean;
		isUnderlined?: boolean;
		/** If Tab leads to it */
		autofocus?: boolean;
	}
</script>

<script lang="ts">
	let {isCursor, isSelected, isInRange, isFirst, isLast, isCurrent, isOutside, isMarked, isUnderlined, autofocus, children, ...rest}: Props = $props();
</script>

<!-- Opened by someone who wants to pick a day. -->
<!-- svelte-ignore a11y_autofocus -->
<button
	type="button"
	{...rest}
	aria-current={isCurrent ? 'date' : undefined}
	aria-pressed={isSelected}
	autofocus={autofocus && isCursor}
	class={{isOutside, isMarked, isUnderlined, isInRange, isFirst, isLast, isCurrent, isSelected}}
	tabindex={isCursor ? 0 : -1}
>
	{@render children?.()}
</button>

<style>
	button {
		-webkit-appearance: none;
		appearance: none;
		-webkit-tap-highlight-color: transparent;
		display: block;
		width: 100%;
		min-height: 46px;
		padding: 0;
		border: 0;
		border-radius: var(--ui-radius-sm);
		background-color: transparent;
		color: inherit;
		cursor: pointer;
		font-family: inherit;
		font-size: inherit;
		font-variant-numeric: tabular-nums;
		text-transform: capitalize;
		touch-action: manipulation;
		-webkit-user-select: none;
		user-select: none;
	}

	@media (hover: hover) {
		button:hover {
			background-color: var(--ui-hover);
		}

		/* What a day is stays to be seen under the mouse. */
		.isMarked:hover,
		.isInRange:hover {
			box-shadow: inset 0 0 0 99px var(--ui-press);
		}

		.isMarked:hover {
			background-color: var(--ui-day-marked);
		}

		.isInRange:hover {
			background-color: var(--ui-accent-tint);
		}

		.isSelected:hover {
			background-color: var(--ui-accent-fill-hover);
			box-shadow: none;
		}
	}

	button:focus-visible {
		outline: 2px solid var(--ui-focus);
		outline-offset: 1px;
	}

	.isOutside,
	button:disabled {
		color: var(--ui-text-faint);
	}

	button:disabled {
		pointer-events: none;
	}

	.isMarked {
		background-color: var(--ui-day-marked);
	}

	.isMarked.isOutside {
		color: var(--ui-text-dimmed);
	}

	.isInRange {
		border-radius: 0;
		background-color: var(--ui-accent-tint);
	}

	/* Also within a period */
	.isMarked.isInRange:not(.isSelected) {
		background-image: linear-gradient(var(--ui-day-marked), var(--ui-day-marked));
	}

	.isUnderlined {
		position: relative;
	}

	.isUnderlined::after {
		content: '';
		position: absolute;
		bottom: 7px;
		left: calc(50% - 10px);
		width: 20px;
		height: 3px;
		border-radius: 2px;
		background-color: var(--ui-day-underlined);
	}

	.isFirst {
		border-top-left-radius: var(--ui-radius-sm);
		border-bottom-left-radius: var(--ui-radius-sm);
	}

	.isLast {
		border-top-right-radius: var(--ui-radius-sm);
		border-bottom-right-radius: var(--ui-radius-sm);
	}

	.isCurrent {
		box-shadow: inset 0 0 0 1px var(--ui-accent-line);
	}

	button.isSelected {
		background-color: var(--ui-accent-fill);
		color: var(--ui-accent-on);
	}
</style>
