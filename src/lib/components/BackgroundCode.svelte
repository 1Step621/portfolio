<script lang="ts">
	import { onMount } from 'svelte';
	import { scrollState } from '../states/scroll.svelte';
	import code from '$lib/assets/code.txt?raw';

	let positionAnchor: HTMLDivElement | undefined;

	let start = $state(0);
	onMount(() => {
		start = positionAnchor!.offsetTop;
	});
	let end = $derived(start + 1500);

	let progress = $derived.by(() => {
		if (scrollState.smoothed <= start) return 0;
		if (scrollState.smoothed >= end) return 0;
		const up = (scrollState.smoothed - start) / (end - start);
		const down = (end - scrollState.smoothed) / (end - start);
		return Math.min(up, down) * 2;
	});

	const repeated = code.trim().repeat(5);
	let currentContents = $derived.by(() => {
		const length = Math.floor(repeated.length * progress);
		return repeated.slice(0, length);
	});
</script>

<div bind:this={positionAnchor}></div>
<div class="fixed top-0 left-0 -z-10 flex h-screen w-screen justify-end p-10 text-theme-light">
	<pre
		class="max-w-full overflow-hidden font-mono text-[12px] leading-tight text-wrap wrap-anywhere break-all [column-count:2] [column-fill:auto] [writing-mode:vertical-rl]">{currentContents}</pre>
</div>
