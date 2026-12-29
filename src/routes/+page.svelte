<!-- Every component in every state. -->
<script lang="ts">
	import Buttons from '../example/Buttons.svelte';
	import Data from '../example/Data.svelte';
	import Dates from '../example/Dates.svelte';
	import Feedback from '../example/Feedback.svelte';
	import Fields from '../example/Fields.svelte';
	import Layout from '../example/Layout.svelte';
	import Texts from '../example/Texts.svelte';
	import Windows from '../example/Windows.svelte';
	import {Container, Stack, Title} from '../lib/index.js';
</script>

<Container py="xl">
	<Stack spacing={40}>
		<Title>@viancorp/ui</Title>

		<Buttons/>
		<Fields/>
		<Dates/>
		<Windows/>
		<Feedback/>
		<Data/>
		<Texts/>
		<Layout/>
	</Stack>
</Container>
