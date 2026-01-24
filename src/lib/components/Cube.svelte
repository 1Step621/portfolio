<script lang="ts">
	import { T } from '@threlte/core';
	import { RoundedBoxGeometry } from 'three-stdlib';
	import textureImage from '$lib/assets/icon-for-texture.png';
	import { useTexture } from '@threlte/extras';
	import { onMount } from 'svelte';
	import { scrollState } from '../states/scroll.svelte';

	const texture = useTexture(textureImage);

	let width = $state(0);
	onMount(() => {
		width = window.innerWidth;
	});

	let position: [number, number, number] = $derived.by(() => {
		const t = scrollState.smoothed * 0.001;
		const x = -5 - 8 * Math.sin(t * 1.3 - 1) + 6 * t;
		const y = 9 - 4 * t;
		const z = -3 + 2.5 * t;
		return [x * (width / 1000), y, z];
	});

	let rotation: [number, number, number] = $derived.by(() => [
		scrollState.smoothed * 0.005,
		scrollState.smoothed * 0.001,
		0
	]);
</script>

<T.PerspectiveCamera position={[2, 2, 2]} />
<T.AmbientLight intensity={0.5} />
<T.DirectionalLight position={[5, 5, 5]} intensity={1} />

<T.Mesh {position} {rotation}>
	<T is={RoundedBoxGeometry} args={[2, 2, 2, 8, 2 / 3]} />
	{#await texture then map}
		<T.MeshToonMaterial {map} />
	{:catch}
		<T.MeshToonMaterial color="black" />
	{/await}
</T.Mesh>
