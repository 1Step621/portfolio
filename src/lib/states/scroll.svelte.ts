import { onMount } from 'svelte';

export let scrollState = $state({
	raw: 0,
	smoothed: 0
});

let animationFrameId: number | undefined = $state();

export const initScrollState = () => {
	onMount(() => {
		const handleScroll = () => {
			scrollState.raw = window.scrollY;
		};

		scrollState.raw = window.scrollY;
		scrollState.smoothed = window.scrollY;

		window.addEventListener('scroll', handleScroll);

		const smoothFactor = 0.1;
		let previousTime = performance.now();
		const animate = (time: number) => {
			const deltaTime = Math.min(time - previousTime, 100);
			scrollState.smoothed +=
				(scrollY - scrollState.smoothed) * smoothFactor * (deltaTime / (1000 / 60));
			animationFrameId = requestAnimationFrame(animate);
			previousTime = time;
		};
		animate(performance.now());

		return () => {
			window.removeEventListener('scroll', handleScroll);
			cancelAnimationFrame(animationFrameId!);
		};
	});
};
