<script lang="ts">
	import '../lib/theme.css';
	import '../example/light.css';
	import {Modals, Notifications, Press} from '../lib/index.js';

	let {children} = $props();
</script>

<Modals/>
<Notifications/>
<Press/>

{@render children()}
