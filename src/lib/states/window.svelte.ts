import { onMount } from 'svelte';

export const windowState = $state({
	width: 0,
	height: 0
});

export const initWindowState = () => {
	onMount(() => {
		const updateWindowState = () => {
			windowState.width = window.innerWidth;
			windowState.height = window.innerHeight;
		};

		updateWindowState();
		window.addEventListener('resize', updateWindowState);

		return () => {
			window.removeEventListener('resize', updateWindowState);
		};
	});
};
