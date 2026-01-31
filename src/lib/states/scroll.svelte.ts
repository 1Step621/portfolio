import { onDestroy, onMount } from 'svelte';

export let scrollState = $state({
	raw: 0,
	smoothed: 0
});

export const initScrollState = () => {
	onMount(() => {
		let animationFrameId: number;
		const handleScroll = () => {
			scrollState.raw = window.scrollY;
		};

		scrollState.raw = window.scrollY;
		scrollState.smoothed = window.scrollY;

		window.addEventListener('scroll', handleScroll);

		const smoothFactor = 0.1;
		let previousTime = performance.now();
		const animate = (time: number) => {
			const deltaTime = time - previousTime;
			scrollState.smoothed +=
				(scrollY - scrollState.smoothed) * smoothFactor * (deltaTime / (1000 / 60));
			animationFrameId = requestAnimationFrame(animate);
			previousTime = time;
		};
		animate(performance.now());

		onDestroy(() => {
			window.removeEventListener('scroll', handleScroll);
			cancelAnimationFrame(animationFrameId);
		});
	});
};
