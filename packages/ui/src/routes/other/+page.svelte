<!-- Somewhere to go, for the tests of the Back button. -->
<script lang="ts">
	import {Button, Center, modals} from '../../lib/index.js';
	import SmallWindow from '../../example/SmallWindow.svelte';
</script>

<Center mt="40vh">
	<Button onclick={() => modals.open(SmallWindow, {level: 1}, {title: 'Window 1', size: 'sm'})}>Other page</Button>
</Center>
