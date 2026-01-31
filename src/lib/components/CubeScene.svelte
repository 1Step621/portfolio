<script lang="ts">
	import { T } from '@threlte/core';
	import { RoundedBoxGeometry } from 'three-stdlib';
	import textureImage from '$lib/assets/texture.png';
	import { useTexture } from '@threlte/extras';
	import { scrollState } from '../states/scroll.svelte';
	import { windowState } from '$lib/states/window.svelte';

	const texture = useTexture(textureImage);

	let position: [number, number, number] = $derived.by(() => {
		const t = scrollState.smoothed * 0.0005;
		const x = 2 * Math.min(windowState.width / 1000, 1) * Math.cos(t * 2.3);
		const y = 8.5 - 4 * t;
		const z = -3 + 2.5 * t;
		return [x, y, z];
	});

	let rotation: [number, number, number] = $derived.by(() => [
		scrollState.smoothed * 0.0025,
		scrollState.smoothed * 0.0005,
		0
	]);
</script>

<T.PerspectiveCamera position={[2, 2, 2]} fov={360} />
<T.AmbientLight intensity={1} color="#4e7682" />
<T.DirectionalLight position={[5, 5, 5]} intensity={2} color="#8daeb8" />

<T.Mesh {position} {rotation}>
	<T is={RoundedBoxGeometry} args={[1.7, 1.7, 1.7, 8, 1.7 / 3]} />
	{#await texture then map}
		<T.MeshToonMaterial {map} />
	{:catch}
		<T.MeshToonMaterial color="black" />
	{/await}
</T.Mesh>
