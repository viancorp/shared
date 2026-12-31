<script lang="ts" module>
	import type {ComponentProps} from 'svelte';

	export interface TitleProps extends Omit<ComponentProps<typeof Text>, 'element'> {
		/** Level of the heading, 1 to 6. It sets the size too. */
		order?: 1 | 2 | 3 | 4 | 5 | 6;
	}
</script>

<script lang="ts">
	import {styles} from '../style.js';
	import Text from './Text.svelte';

	let {order = 1, size, weight, color, style, ...rest}: TitleProps = $props();

	// What an app says once for all of its titles, see theme.css
	const own = $derived(styles(!weight && 'font-weight:var(--ui-title-weight)', !color && 'color:var(--ui-title)', style));

	const sizes = {1: 34, 2: 26, 3: 22, 4: 18, 5: 16, 6: 14};
</script>

<Text {...rest} {color} element="h{order}" size={size ?? sizes[order]} style={own} {weight}/>
