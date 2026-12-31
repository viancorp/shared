<!-- Always has something to lose. -->
<script lang="ts">
	import {modals, TextInput} from '../../lib/index.js';

	modals.beforeClose(() => modals.confirm('Leave without saving?'));
</script>

<TextInput label="Name" value="Ada"/>
