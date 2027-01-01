<!-- How many of something wait on a page of the main menu. Not exported. -->
<script lang="ts">
	let {value}: {value: number} = $props();
</script>

<span>{value}</span>

<style>
	span {
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: center;
		min-width: 20px;
		height: 18px;
		padding: 0 5px;
		border-radius: 9px;
		background-color: var(--ui-yellow-fill);
		color: var(--ui-yellow-on);
		font-size: 12px;
		font-variant-numeric: tabular-nums;
		font-weight: 700;
		line-height: 1;
	}
</style>
