<script lang="ts">
	import Cube from '$lib/components/Cube.svelte';
	import { Canvas } from '@threlte/core';
</script>

<div class="flex flex-col items-center justify-center px-4">
	<div class="flex h-screen w-screen flex-col items-center justify-center">
		<div class="fixed top-0 left-0 h-screen w-screen">
			<Canvas>
				<Cube />
			</Canvas>
		</div>
		<section class="flex flex-col items-center justify-center space-y-3">
			<h1 class="text-5xl font-bold">1Step621</h1>
			<p class="text-xl text-slate-600">Code / Design</p>
		</section>
	</div>
	<div class="flex h-screen flex-col items-center justify-center">
		<section class="prose">
			<h1>Welcome to SvelteKit</h1>
			<p>This is your new SvelteKit app. Start building something amazing!</p>
		</section>
	</div>
</div>
