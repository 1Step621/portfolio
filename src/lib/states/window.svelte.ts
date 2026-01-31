import { onDestroy, onMount } from 'svelte';

export let windowState = $state({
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

		onDestroy(() => {
			window.removeEventListener('resize', updateWindowState);
		});
	});
};
