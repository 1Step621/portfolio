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

	interface Blob {
		id: number;
		x: number;
		y: number;
		size: number;
		speed: number;
		opacity: number;
		color: string;
		blur: number;
		floatDurationX: number;
		floatDurationY: number;
		floatDelayX: number;
		floatDelayY: number;
		floatAmplitudeX: number;
		floatAmplitudeY: number;
	}

	const colors = [
		'#FF6B9D', // pink
		'#C084FC', // purple
		'#60A5FA', // blue
		'#34D399', // green
		'#FBBF24', // yellow
		'#F87171', // red
		'#A78BFA', // violet
		'#22D3EE', // cyan
		'#FB923C' // orange
	];

	const blobs: Blob[] = [
		{
			id: 1,
			x: 5,
			y: 10,
			size: 400,
			speed: 0.06,
			opacity: 0.35,
			color: colors[0],
			blur: 100,
			floatDurationX: 23,
			floatDurationY: 17,
			floatDelayX: 0,
			floatDelayY: -5,
			floatAmplitudeX: 240,
			floatAmplitudeY: 300
		},
		{
			id: 2,
			x: 70,
			y: 20,
			size: 350,
			speed: 0.09,
			opacity: 0.3,
			color: colors[1],
			blur: 90,
			floatDurationX: 19,
			floatDurationY: 29,
			floatDelayX: -7,
			floatDelayY: -3,
			floatAmplitudeX: 300,
			floatAmplitudeY: 240
		},
		{
			id: 3,
			x: 20,
			y: 60,
			size: 300,
			speed: 0.12,
			opacity: 0.38,
			color: colors[2],
			blur: 80,
			floatDurationX: 31,
			floatDurationY: 21,
			floatDelayX: -11,
			floatDelayY: -8,
			floatAmplitudeX: 210,
			floatAmplitudeY: 270
		},
		{
			id: 4,
			x: 75,
			y: 70,
			size: 380,
			speed: 0.07,
			opacity: 0.28,
			color: colors[3],
			blur: 95,
			floatDurationX: 27,
			floatDurationY: 37,
			floatDelayX: -4,
			floatDelayY: -13,
			floatAmplitudeX: 330,
			floatAmplitudeY: 360
		}
	];

	function getParallaxOffset(blob: Blob): number {
		const relativeProgress = progress - 0.5;
		return relativeProgress * windowState.height * -blob.speed;
	}
</script>

<div class="h-lvh" bind:this={positionAnchor}></div>
<div
	class="pointer-events-none fixed inset-0 max-h-lvh max-w-lvw overflow-hidden"
	style="opacity: {visibility}; z-index: -20;"
>
	{#each blobs as blob (blob.id)}
		<div
			class="blob-wrapper absolute"
			style:left="{blob.x}%"
			style:top="{blob.y}%"
			style:transform="translateY({getParallaxOffset(blob)}px)"
		>
			<div
				class="blob-x"
				style:--float-duration-x="{blob.floatDurationX}s"
				style:--float-delay-x="{blob.floatDelayX}s"
				style:--float-amplitude-x="{blob.floatAmplitudeX}px"
			>
				<div
					class="blob-y"
					style:--float-duration-y="{blob.floatDurationY}s"
					style:--float-delay-y="{blob.floatDelayY}s"
					style:--float-amplitude-y="{blob.floatAmplitudeY}px"
				>
					<div
						class="rounded-full"
						style:width="{blob.size}px"
						style:height="{blob.size}px"
						style:background-color={blob.color}
						style:opacity={blob.opacity}
						style:filter="blur({blob.blur}px)"
					></div>
				</div>
			</div>
		</div>
	{/each}
</div>

<style>
	.blob-wrapper {
		will-change: transform;
	}

	.blob-x {
		animation: float-x var(--float-duration-x) ease-in-out infinite;
		animation-delay: var(--float-delay-x);
	}

	.blob-y {
		animation: float-y var(--float-duration-y) ease-in-out infinite;
		animation-delay: var(--float-delay-y);
	}

	@keyframes float-x {
		0%,
		100% {
			transform: translateX(0);
		}
		50% {
			transform: translateX(var(--float-amplitude-x));
		}
	}

	@keyframes float-y {
		0%,
		100% {
			transform: translateY(0);
		}
		50% {
			transform: translateY(calc(var(--float-amplitude-y) * -1));
		}
	}
</style>
