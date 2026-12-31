<!-- Sizes from svelteui, shape from SVG-Loaders, both MIT. See THIRD-PARTY.md. -->
<script lang="ts" module>
	import type {SVGAttributes} from 'svelte/elements';
	import type {Color, Size, SpacingProps} from '../style.js';

	export interface LoaderProps extends Omit<SVGAttributes<SVGSVGElement>, 'color' | 'children'>, SpacingProps {
		/** A size, or pixels */
		size?: Size | number;
		color?: Color;
		/** The only thing on a page: in the middle, as far down as a CenterTitle */
		centered?: boolean;
	}
</script>

<script lang="ts">
	import {styles, takeSpacing, tone} from '../style.js';

	let {size = 'md', color = 'accent', centered = false, class: className, style, ...props}: LoaderProps = $props();

	const sizes: Record<Size, number> = {xs: 18, sm: 22, md: 36, lg: 44, xl: 58};

	const pixels = $derived(typeof size === 'number' ? size : sizes[size]);

	const {spacing, rest} = $derived(takeSpacing(props));
</script>

<svg
	aria-hidden="true"
	{...rest}
	class={['loader', {centered}, className]}
	width={pixels}
	height={pixels}
	viewBox="0 0 38 38"
	fill="none"
	style={styles(`stroke:${tone(color, 'solid')}`, spacing, style)}
>
	<g transform="translate(2.5 2.5)" stroke-width="5">
		<circle cx="16" cy="16" r="16" stroke-opacity=".5"/>
		<path d="M32 16c0-9.94-8.06-16-16-16"/>
	</g>
</svg>

<style>
	.loader {
		animation: spin 1s linear infinite;
	}

	.centered {
		display: block;
		flex: none;
		margin: var(--ui-empty-top) auto 0;
	}

	@keyframes spin {
		to {
			transform: rotate(360deg);
		}
	}
</style>
