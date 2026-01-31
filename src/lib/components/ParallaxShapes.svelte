<script lang="ts">
	import { scrollState } from '../states/scroll.svelte';
	import { windowState } from '../states/window.svelte';

	let positionAnchor: HTMLDivElement | undefined;

	let start = $state(0);
	let end = $state(1);

	$effect(() => {
		if (!positionAnchor) return;
		start = positionAnchor.offsetTop - windowState.height;
		end = positionAnchor.offsetTop + positionAnchor.offsetHeight - windowState.height / 2;
	});

	let progress = $derived.by(() => {
		if (scrollState.smoothed <= start) return 0;
		if (scrollState.smoothed >= end) return 1;
		return (scrollState.smoothed - start) / (end - start);
	});

	let visibility = $derived.by(() => {
		if (progress < 0.3) return (progress / 3) * 10;
		if (progress > 0.7) return ((1 - progress) / 3) * 10;
		return 1;
	});

	const color = 'var(--color-theme-normal)';

	interface Shape {
		id: number;
		type: 'circle' | 'ring';
		x: number;
		y: number;
		size: number;
		speed: number;
		opacity: number;
	}

	const shapes: Shape[] = [
		{ id: 1, type: 'ring', x: 12, y: 20, size: 120, speed: 0.08, opacity: 0.12 },
		{ id: 2, type: 'circle', x: 85, y: 65, size: 80, speed: 0.1, opacity: 0.08 },
		{ id: 3, type: 'circle', x: 75, y: 15, size: 24, speed: 0.18, opacity: 0.2 },
		{ id: 4, type: 'ring', x: 25, y: 75, size: 56, speed: 0.15, opacity: 0.15 },
		{ id: 5, type: 'circle', x: 60, y: 45, size: 12, speed: 0.25, opacity: 0.25 },
		{ id: 6, type: 'circle', x: 8, y: 55, size: 16, speed: 0.22, opacity: 0.18 }
	];

	function getTransform(shape: Shape): string {
		const relativeProgress = progress - 0.5;
		const yOffset = relativeProgress * windowState.height * -shape.speed;
		return `translateY(${yOffset}px)`;
	}
</script>

<div class="h-lvh" bind:this={positionAnchor}></div>
<div
	class="pointer-events-none fixed inset-0 max-h-lvh max-w-lvw overflow-hidden"
	style="opacity: {visibility}; z-index: -20;"
>
	{#each shapes as shape (shape.id)}
		<div
			class="absolute will-change-transform"
			style:left="{shape.x}%"
			style:top="{shape.y}%"
			style:transform={getTransform(shape)}
		>
			<svg
				width={shape.size}
				height={shape.size}
				viewBox="0 0 {shape.size} {shape.size}"
				fill="none"
				style="opacity: {shape.opacity};"
			>
				{#if shape.type === 'circle'}
					<circle cx={shape.size / 2} cy={shape.size / 2} r={shape.size / 2} fill={color} />
				{:else if shape.type === 'ring'}
					{@const strokeWidth = Math.max(2, shape.size * 0.08)}
					<circle
						cx={shape.size / 2}
						cy={shape.size / 2}
						r={shape.size / 2 - strokeWidth / 2}
						stroke={color}
						stroke-width={strokeWidth}
						fill="none"
					/>
				{/if}
			</svg>
		</div>
	{/each}
</div>
