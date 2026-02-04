<script lang="ts">
	import ApproachingCube from '$lib/components/ApproachingCube.svelte';
	import { onMount } from 'svelte';
	import { animate, stagger, splitText, set, svg, onScroll } from 'animejs';
	import BackgroundCode from '$lib/components/BackgroundCode.svelte';
	import { initScrollState } from '$lib/states/scroll.svelte';
	import { initWindowState } from '$lib/states/window.svelte';
	import ParallaxShapes from '$lib/components/ParallaxShapes.svelte';
	import FloatingPlus from '$lib/components/FloatingPlus.svelte';
	import SineWaves from '$lib/components/SineWaves.svelte';
	import WorkCards from '$lib/components/WorkCards.svelte';

	initScrollState();
	initWindowState();

	onMount(async () => {
		set('#title', { opacity: 1 });
		const { chars: titleChars } = splitText('#title', {
			chars: {
				class: 'title-char'
			}
		});
		await animate(titleChars, {
			opacity: [0, 1],
			x: ['20px', '0px'],
			duration: 750,
			ease: 'out(3)',
			delay: stagger(20)
		});

		set('#text', { opacity: 1 });
		const { chars: textChars } = splitText('#text', {
			chars: true
		});
		await animate(textChars, {
			y: ['20px', '0px'],
			opacity: [0, 1],
			duration: 750,
			ease: 'out(3)',
			delay: stagger(50)
		});

		set('#scroll', { opacity: 1 });
		animate('#scroll', {
			height: ['0px', '40px'],
			opacity: [0, 1],
			duration: 2000,
			ease: 'out(3)',
			loop: true,
			loopDelay: 500,
			alternate: true
		});

		set('#scroll-down', { opacity: 1 });
		animate('#scroll-down', {
			opacity: [0, 1],
			duration: 2000,
			ease: 'out(3)',
			loop: true,
			loopDelay: 500,
			alternate: true
		});
	});

	onMount(() => {
		set(svg.createDrawable('#spiral-path'), {
			draw: '0 0'
		});
		animate(svg.createDrawable('#spiral-path'), {
			draw: ['0 0', '0 1', '1 1'],
			color: ['#4e768200', '#4e7682ff', '#4e768200'],
			ease: 'outSine',
			duration: 4000,
			loop: true,
			autoplay: onScroll()
		});
	});
</script>

<svelte:head>
	<title>1Step621 - Code / Design</title>
</svelte:head>

<div class="flex flex-col items-stretch justify-center">
	<div class="relative overflow-visible">
		<ApproachingCube />
	</div>
	<div class="relative flex h-svh flex-col items-center justify-center">
		<section
			class="flex transform-none flex-col items-center justify-center md:transform-[translateY(-20px)]"
		>
			<h1
				id="title"
				class="text-gradient-h align-text-top text-[15vh] leading-tight font-bold opacity-0 [writing-mode:vertical-rl] md:text-[18vw] md:[writing-mode:horizontal-tb]"
			>
				1Step621
			</h1>
			<p id="text" class="text-[25px] font-bold text-theme-normal opacity-0 md:text-[2vw]">
				Code / Design
			</p>
		</section>
		<div class="absolute bottom-10 hidden flex-col items-center md:flex">
			<div id="scroll" class="h-0 w-0.5 rounded-full bg-theme-normal opacity-0"></div>
			<span id="scroll-down" class="mt-2 text-sm text-theme-normal opacity-0">Scroll Down</span>
		</div>
	</div>
	<BackgroundCode />
	<div class="mt-100 mb-100 flex justify-center p-10" id="visual-guidance">
		<svg
			width="115.88mm"
			height="73.401mm"
			version="1.1"
			viewBox="0 0 115.88 73.401"
			xmlns="http://www.w3.org/2000/svg"
		>
			<g transform="translate(-64.858 -65.378)">
				<path
					id="spiral-path"
					d="m180.62 65.443c-9.577 17.201-25.282 30.907-43.622 38.068-4.1322 1.6134-8.4666 2.9169-12.903 2.929-2.218 6e-3 -4.4462-0.31616-6.5355-1.061-2.0892-0.74486-4.0373-1.9195-5.5911-3.5024-1.7478-1.7804-2.9885-4.1241-3.1597-6.6131-0.0856-1.2445 0.0974-2.5114 0.5706-3.6656 0.47325-1.1542 1.2398-2.1924 2.2295-2.9518 1.0425-0.8 2.3198-1.28 3.6275-1.4089 1.3077-0.12891 2.6427 0.08861 3.8595 0.58455 2.4337 0.99189 4.3325 3.0726 5.4193 5.4654 0.93765 2.0644 1.3132 4.3656 1.2017 6.6302-0.11146 2.2647-0.70117 4.4934-1.6129 6.5695-1.8234 4.1521-4.8834 7.6394-8.1691 10.765-13.673 13.006-32.211 20.773-51.072 21.396"
					fill="none"
					stroke="currentColor"
					stroke-width=".26458px"
				/>
			</g>
		</svg>
	</div>
	<div class="h-0 overflow-visible">
		<ParallaxShapes />
	</div>
	<div class="flex h-svh flex-col items-center justify-center">
		<section class="flex flex-col items-center justify-center gap-3">
			<h1 class="text-gradient text-6xl font-bold">About Me</h1>
			<p class="w-130 max-w-lvw px-10 text-lg text-pretty text-slate-500" id="about-me">
				1Step621です。プログラミングが好きです。Webサイトとか便利ツールとか作ってがちです。あと東京高専ロボコンゼミでモーター回してます。あと指をめっちゃ反対向きに曲げられます。あとたまに動画編集とかBlenderとかもしてます。足立レイが好きです。
			</p>
		</section>
	</div>
	<div
		class="flex min-h-[130vh] flex-col items-center justify-center bg-theme-dark py-32 [clip-path:polygon(0_15vh,100%_0vh,100%_calc(100%-15vh),0_100%)]"
	>
		<section class="flex w-full flex-col items-center justify-center gap-8 py-70">
			<h1 class="text-6xl font-bold text-white">Works</h1>
			<WorkCards />
		</section>
	</div>
	<div class="h-0 overflow-visible">
		<FloatingPlus />
	</div>
	<div class="relative flex h-svh flex-col items-center justify-center">
		<SineWaves />
		<section class="relative z-10 flex flex-col items-center justify-center gap-3">
			<div class="contents">
				<h1 class="text-gradient text-6xl font-bold">Contact</h1>
				<p class="w-130 max-w-lvw px-10 text-center text-lg text-slate-500">
					この辺にいますのでよろしくどうぞ
				</p>
				<div
					class="grid items-center justify-center gap-4"
					style="grid-template-columns: 1fr 1px 1fr;"
				>
					<a
						href="https://x.com/onestep621"
						class="flex items-center gap-2 text-theme-normal hover:underline"
						title="Twitter"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="icon icon-tabler icons-tabler-outline icon-tabler-brand-twitter"
						>
							<path stroke="none" d="M0 0h24v24H0z" fill="none" />
							<path
								d="M22 4.01c-1 .49 -1.98 .689 -3 .99c-1.121 -1.265 -2.783 -1.335 -4.38 -.737s-2.643 2.06 -2.62 3.737v1c-3.245 .083 -6.135 -1.395 -8 -4c0 0 -4.182 7.433 4 11c-1.872 1.247 -3.739 2.088 -6 2c3.308 1.803 6.913 2.423 10.034 1.517c3.58 -1.04 6.522 -3.723 7.651 -7.742a13.84 13.84 0 0 0 .497 -3.753c0 -.249 1.51 -2.772 1.818 -4.013l0 .001"
							/>
						</svg> Twitter
					</a>
					<div class="h-6 bg-theme-normal"></div>
					<a
						href="https://github.com/1Step621"
						class="flex items-center gap-2 text-theme-normal hover:underline"
						title="GitHub"
					>
						<svg
							xmlns="http://www.w3.org/2000/svg"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							stroke-width="2"
							stroke-linecap="round"
							stroke-linejoin="round"
							class="icon icon-tabler icons-tabler-outline icon-tabler-brand-github"
						>
							<path stroke="none" d="M0 0h24v24H0z" fill="none" />
							<path
								d="M9 19c-4.3 1.4 -4.3 -2.5 -6 -3m12 5v-3.5c0 -1 .1 -1.4 -.5 -2c2.8 -.3 5.5 -1.4 5.5 -6a4.6 4.6 0 0 0 -1.3 -3.2a4.2 4.2 0 0 0 -.1 -3.2s-1.1 -.3 -3.5 1.3a12.3 12.3 0 0 0 -6.2 0c-2.4 -1.6 -3.5 -1.3 -3.5 -1.3a4.2 4.2 0 0 0 -.1 3.2a4.6 4.6 0 0 0 -1.3 3.2c0 4.6 2.7 5.7 5.5 6c-.6 .6 -.6 1.2 -.5 2v3.5"
							/>
						</svg> GitHub
					</a>
				</div>
			</div>
		</section>
	</div>
	<footer
		class="flex h-20 items-center justify-center border-t border-t-slate-300 bg-bg text-sm text-slate-500"
	>
		&copy; 2026- 1Step621
	</footer>
</div>

<style>
	:global(.title-char:nth-of-type(0)) {
		--n: 0;
	}
	:global(.title-char:nth-of-type(1)) {
		--n: 1;
	}
	:global(.title-char:nth-of-type(2)) {
		--n: 2;
	}
	:global(.title-char:nth-of-type(3)) {
		--n: 3;
	}
	:global(.title-char:nth-of-type(4)) {
		--n: 4;
	}
	:global(.title-char:nth-of-type(5)) {
		--n: 5;
	}
	:global(.title-char:nth-of-type(6)) {
		--n: 6;
	}
	:global(.title-char:nth-of-type(7)) {
		--n: 7;
	}
	:global(.title-char:nth-of-type(8)) {
		--n: 8;
	}

	:global(.title-char) {
		--p: calc((var(--n) / 8) * 100%);
		color: color-mix(in oklab, var(--color-theme-dark), var(--color-theme-normal) var(--p));
	}
</style>
