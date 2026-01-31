<script>
	import { Canvas } from '@threlte/core';
	import CubeScene from './CubeScene.svelte';
</script>

<div class="pointer-events-none fixed inset-0 max-h-lvh max-w-lvw">
	<Canvas>
		<CubeScene />
	</Canvas>
</div>
