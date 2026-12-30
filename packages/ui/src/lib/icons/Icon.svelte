<script lang="ts">
	import {icons} from './icons.js';

	interface Props {
		name: keyof typeof icons;
		size?: number;
	}

	let {name, size = 24}: Props = $props();
</script>

<!-- Not in em: the apps give every svg a font size of its own. -->
<svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
	<path d={icons[name]} stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
