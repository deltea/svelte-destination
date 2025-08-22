<script lang="ts">
	import "../app.css";

	let { children } = $props();
</script>

<svelte:head>
  <title>DESTINATION</title>
</svelte:head>

{@render children()}
