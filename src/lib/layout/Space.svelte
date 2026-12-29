<script lang="ts">
	import {type Length, length} from '../style.js';

	interface Props {
		w?: Length;
		h?: Length;
	}

	let {w = 0, h = 0}: Props = $props();
</script>

<div style:min-width={length(w)} style:min-height={length(h)}></div>
