<script lang="ts">
	import { onMount } from 'svelte';

	let path1: SVGPathElement;
	let path2: SVGPathElement;
	let animationFrameId: number;

	const width = 1600;
	const height = 600;

	let phase1 = 0;
	let phase2 = Math.PI * 0.7;

	function generateSmoothWavePath(
		amplitude: number,
		frequency: number,
		phase: number,
		yOffset: number,
		secondaryAmp: number = 0,
		secondaryFreq: number = 0
	): string {
		const points: [number, number][] = [];
		const step = 8;

		for (let x = 0; x <= width; x += step) {
			const primary = amplitude * Math.sin(frequency * x + phase);
			const secondary = secondaryAmp * Math.sin(secondaryFreq * x + phase * 1.5);
			const y = yOffset + primary + secondary;
			points.push([x, y]);
		}

		// Generate smooth bezier curve through points
		if (points.length < 2) return '';

		let d = `M ${points[0][0]} ${points[0][1]}`;

		for (let i = 0; i < points.length - 1; i++) {
			const p0 = points[Math.max(0, i - 1)];
			const p1 = points[i];
			const p2 = points[i + 1];
			const p3 = points[Math.min(points.length - 1, i + 2)];

			const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
			const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
			const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
			const cp2y = p2[1] - (p3[1] - p1[1]) / 6;

			d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2[0]} ${p2[1]}`;
		}

		return d;
	}

	function animate() {
		phase1 += 0.008;
		phase2 -= 0.006;

		if (path1) {
			path1.setAttribute(
				'd',
				generateSmoothWavePath(35, 0.004, phase1, height / 2 - 20, 15, 0.009)
			);
		}
		if (path2) {
			path2.setAttribute(
				'd',
				generateSmoothWavePath(28, 0.005, phase2, height / 2 + 25, 12, 0.011)
			);
		}

		animationFrameId = requestAnimationFrame(animate);
	}

	onMount(() => {
		if (path1) {
			path1.setAttribute(
				'd',
				generateSmoothWavePath(35, 0.004, phase1, height / 2 - 20, 15, 0.009)
			);
		}
		if (path2) {
			path2.setAttribute(
				'd',
				generateSmoothWavePath(28, 0.005, phase2, height / 2 + 25, 12, 0.011)
			);
		}

		animate();

		return () => {
			if (animationFrameId) {
				cancelAnimationFrame(animationFrameId);
			}
		};
	});
</script>

<div class="sine-waves-container">
	<svg viewBox="0 0 {width} {height}" preserveAspectRatio="xMidYMid slice" class="sine-waves-svg">
		<defs>
			<linearGradient id="wave-gradient-1" x1="0%" y1="0%" x2="100%" y2="0%">
				<stop offset="0%" style="stop-color: var(--color-theme-dark); stop-opacity: 0" />
				<stop offset="20%" style="stop-color: var(--color-theme-dark); stop-opacity: 0.15" />
				<stop offset="50%" style="stop-color: var(--color-theme-normal); stop-opacity: 0.25" />
				<stop offset="80%" style="stop-color: var(--color-theme-normal); stop-opacity: 0.15" />
				<stop offset="100%" style="stop-color: var(--color-theme-normal); stop-opacity: 0" />
			</linearGradient>
			<linearGradient id="wave-gradient-2" x1="0%" y1="0%" x2="100%" y2="0%">
				<stop offset="0%" style="stop-color: var(--color-theme-normal); stop-opacity: 0" />
				<stop offset="25%" style="stop-color: var(--color-theme-normal); stop-opacity: 0.12" />
				<stop offset="50%" style="stop-color: var(--color-theme-dark); stop-opacity: 0.18" />
				<stop offset="75%" style="stop-color: var(--color-theme-dark); stop-opacity: 0.12" />
				<stop offset="100%" style="stop-color: var(--color-theme-dark); stop-opacity: 0" />
			</linearGradient>
			<filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
				<feGaussianBlur stdDeviation="2" result="blur" />
				<feMerge>
					<feMergeNode in="blur" />
					<feMergeNode in="SourceGraphic" />
				</feMerge>
			</filter>
		</defs>
		<path
			bind:this={path1}
			fill="none"
			stroke="url(#wave-gradient-1)"
			stroke-width="1.5"
			stroke-linecap="round"
			filter="url(#glow)"
			opacity="0.8"
		/>
		<path
			bind:this={path2}
			fill="none"
			stroke="url(#wave-gradient-2)"
			stroke-width="1"
			stroke-linecap="round"
			filter="url(#glow)"
			opacity="0.6"
		/>
	</svg>
</div>

<style>
	.sine-waves-container {
		position: absolute;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
		z-index: 0;
	}

	.sine-waves-svg {
		width: 100%;
		height: 100%;
	}
</style>
