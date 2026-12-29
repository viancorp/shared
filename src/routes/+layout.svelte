<script lang="ts">
	import '../lib/theme.css';
	import {Modals, Notifications, setTexts} from '../lib/index.js';

	let {children} = $props();

	setTexts({
		yes: 'Yes',
		no: 'No',
		ok: 'OK',
		confirm: 'Confirm',
		cancel: 'Cancel',
		close: 'Close',
		loading: 'One moment',
		error: 'Something went wrong',
		invalidValue: 'Not a valid value',
		editValue: 'New value',
		page: 'Page',
		previousPage: 'Previous page',
		nextPage: 'Next page',
		previousMonth: 'Previous month',
		nextMonth: 'Next month',
		clear: 'No date',
		increase: 'More',
		decrease: 'Less',
		showPassword: 'Show password',
		hidePassword: 'Hide password',
	});
</script>

<Modals/>
<Notifications/>

{@render children()}
