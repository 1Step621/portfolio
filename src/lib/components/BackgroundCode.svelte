<script lang="ts">
	import { scrollState } from '../states/scroll.svelte';
	import code from '$lib/assets/code.txt?raw';
	import { windowState } from '$lib/states/window.svelte';

	let positionAnchor: HTMLDivElement | undefined = $state();

	let start = $state(0);
	let end = $state(0);

	$effect(() => {
		if (!positionAnchor) return;
		start = positionAnchor.offsetTop;
		end = positionAnchor.offsetTop + positionAnchor.offsetHeight - windowState.height / 2;
	});

	let maxChars = $derived.by(() => {
		const area = windowState.width * windowState.height;
		return Math.floor(area / (12 * 12));
	});

	let progress = $derived.by(() => {
		if (scrollState.raw <= start) return 0;
		if (scrollState.raw >= end) return 0;
		const up = (scrollState.raw - start) / (end - start);
		const down = (end - scrollState.raw) / (end - start);
		return Math.min(up, down) * 2;
	});

	let repeated = $derived(code.trim().repeat(maxChars / code.length + 2));
	let currentContents = $derived.by(() => {
		const length = Math.floor(repeated.length * progress);
		return repeated.slice(0, length);
	});
</script>

<div class="fixed inset-0 -z-10 flex max-h-lvh max-w-lvw justify-end p-10">
	<pre
		class="overflow-hidden font-mono text-[12px] leading-tight text-wrap wrap-anywhere break-all text-theme-light will-change-contents [column-count:2] [column-fill:auto] [writing-mode:vertical-rl]">{currentContents}</pre>
</div>
<div class="h-1200" bind:this={positionAnchor}></div>
