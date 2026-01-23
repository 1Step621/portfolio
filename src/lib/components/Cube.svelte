<script lang="ts">
	import { T, useTask } from '@threlte/core';
	import { RoundedBoxGeometry } from '@threlte/extras';
	import { onMount } from 'svelte';

	let scrollY = $state(0);
	let width = $state(0);
	let height = $state(0);
	onMount(() => {
		width = window.innerWidth;
		height = window.innerHeight;
	});
	let smoothedScrollY = $state(0);
	useTask((dt) => {
		smoothedScrollY += (scrollY - smoothedScrollY) * dt * 5;
	});

	let position: [number, number, number] = $derived.by(() => {
		console.log({ width, height });
		const t = smoothedScrollY * 0.003;
		const x = -5 - 3 * Math.sin(t) + 3 * t;
		const y = 8 - 3 * t;
		const z = -3 + 2 * t;
		return [x * (width / 1566), y * (height / 963), z];
	});

	let rotation: [number, number, number] = $derived.by(() => [
		smoothedScrollY * 0.005,
		smoothedScrollY * 0.005,
		smoothedScrollY * 0.005
	]);
</script>

<svelte:window
	on:scroll={() => {
		scrollY = window.scrollY;
	}}
	on:resize
/>

<T.PerspectiveCamera position={[2, 2, 2]} fov={75} />
<T.AmbientLight intensity={0.5} />
<T.DirectionalLight position={[5, 5, 5]} intensity={1} />

<T.Mesh {position} {rotation}>
	<RoundedBoxGeometry args={[2, 2, 2]} radius={2 / 3} smoothness={4} />
	<T.MeshStandardMaterial color="orange" />
</T.Mesh>
