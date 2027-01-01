<script lang="ts" module>
	import type {HTMLLiAttributes} from 'svelte/elements';

	export interface LegendItemProps extends HTMLLiAttributes {
		/** What its sample means. The sample is what is in it: a `Swatch`, an icon, a `MonthGrid.Item`. */
		label: string;
	}
</script>

<script lang="ts">
	let {label, class: className, children, ...rest}: LegendItemProps = $props();
</script>

<li {...rest} class={['item', className]}>
	<span class="sample">{@render children?.()}</span>
	{label}
</li>

<style>
	.item {
		display: flex;
		gap: 8px;
		min-width: 0;
		overflow-wrap: anywhere;
	}

	/* In the middle of the first line */
	.sample {
		display: flex;
		flex: none;
		align-items: center;
		height: 20px;
	}
</style>
