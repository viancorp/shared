<script lang="ts" module>
	import type {ComponentProps} from 'svelte';

	export interface TitleProps extends Omit<ComponentProps<typeof Text>, 'element'> {
		/** Level of the heading, 1 to 6. It sets the size too. */
		order?: 1 | 2 | 3 | 4 | 5 | 6;
	}
</script>

<script lang="ts">
	import Text from './Text.svelte';

	let {order = 1, size, ...rest}: TitleProps = $props();

	const sizes = {1: 34, 2: 26, 3: 22, 4: 18, 5: 16, 6: 14};
</script>

<Text {...rest} element="h{order}" size={size ?? sizes[order]}/>
