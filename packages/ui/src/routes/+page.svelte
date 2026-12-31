<!-- Every component in every state. -->
<script lang="ts">
	import Buttons from '../example/Buttons.svelte';
	import Charts from '../example/Charts.svelte';
	import Data from '../example/Data.svelte';
	import Dates from '../example/Dates.svelte';
	import Feedback from '../example/Feedback.svelte';
	import Fields from '../example/Fields.svelte';
	import Layout from '../example/Layout.svelte';
	import Phone from '../example/Phone.svelte';
	import Texts from '../example/Texts.svelte';
	import Windows from '../example/Windows.svelte';
	import {Container, Group, Stack, Switch, Title} from '../lib/index.js';

	let isLight = $state(false);
</script>

<Container py="xl">
	<Stack spacing={40}>
		<Group position="apart">
			<Title>@viancorp/ui</Title>
			<Switch
				bind:checked={isLight}
				label="Light"
				onchange={checked => document.documentElement.classList.toggle('light', checked)}
			/>
		</Group>

		<Buttons/>
		<Fields/>
		<Dates/>
		<Windows/>
		<Feedback/>
		<Data/>
		<Phone/>
		<Charts/>
		<Texts/>
		<Layout/>
	</Stack>
</Container>
