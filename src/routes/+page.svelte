<script lang="ts">
	import Cube from '$lib/components/Cube.svelte';
	import { Canvas } from '@threlte/core';
	import { onMount } from 'svelte';
	import { animate, stagger, splitText, set } from 'animejs';
	import BackgroundCode from '$lib/components/BackgroundCode.svelte';
	import { initScrollState } from '$lib/states/scroll.svelte';

	initScrollState();

	onMount(() => {
		const { chars: titleChars } = splitText('#title', {
			chars: true
		});
		const { chars: textChars } = splitText('#text', {
			chars: true
		});

		set(textChars, {
			opacity: 0
		});
		animate(titleChars, {
			x: ['100px', '0px'],
			opacity: [0, 1],
			duration: 750,
			ease: 'out(3)',
			delay: stagger(20),
			alternate: true
		}).then(() => {
			animate(textChars, {
				y: ['20px', '0px'],
				opacity: [0, 1],
				duration: 750,
				ease: 'out(3)',
				delay: stagger(50),
				alternate: true
			});
		});
	});
</script>

<div class="flex flex-col items-center justify-center px-4">
	<div class="flex h-screen w-screen flex-col items-center justify-center">
		<div class="pointer-events-none fixed top-0 left-0 h-screen w-screen">
			<Canvas>
				<Cube />
			</Canvas>
		</div>
		<section class="flex flex-col items-center justify-center">
			<h1
				id="title"
				class="text-gradient text-[15vh] leading-tight font-bold [writing-mode:vertical-rl] md:text-[20vw] md:[writing-mode:horizontal-tb]"
			>
				1Step621
			</h1>
			<p id="text" class="text-[25px] font-bold text-theme-normal md:text-[3vw]">Code / Design</p>
		</section>
	</div>
	<BackgroundCode />
	<div class="h-500 w-screen"></div>
	<div class="flex h-screen flex-col items-center justify-center">
		<section class="flex flex-col items-center justify-center space-y-3">
			<h1 class="text-3xl font-bold">About Me</h1>
			<p class="w-130 max-w-screen text-center text-lg text-slate-600">
				1Step621です。プログラミングが好きです。 <br />
				Rust, C++, TypeScript, Haskell, ...
			</p>
		</section>
	</div>
	<div class="h-500 w-screen"></div>
</div>
