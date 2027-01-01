<script lang="ts" module>
	import type {HTMLAttributes} from 'svelte/elements';

	export interface FactsItemProps extends HTMLAttributes<HTMLDivElement> {
		/** What it is. Its value is what is in it. */
		label: string;
	}
</script>

<script lang="ts">
	let {label, class: className, children, ...rest}: FactsItemProps = $props();
</script>

<div {...rest} class={['item', className]}>
	<dt>{label}</dt>
	<dd>{@render children?.()}</dd>
</div>

<style>
	/* Its two parts are cells of the whole. */
	.item {
		display: contents;
	}

	dt {
		color: var(--ui-text-dimmed);
	}

	dd {
		min-width: 0;
		margin: 0;
	}

	/* As high as a line, which it would make higher */
	dd > :global(.badge) {
		vertical-align: top;
	}
</style>
