<script lang="ts">
	import { scrollState } from '../states/scroll.svelte';
	import { windowState } from '../states/window.svelte';
	import { onMount } from 'svelte';

	let positionAnchor: HTMLDivElement | undefined;

	let start = $state(0);
	let end = $state(1);

	$effect(() => {
		if (!positionAnchor) return;
		start = positionAnchor.offsetTop - windowState.height;
		end = positionAnchor.offsetTop + positionAnchor.offsetHeight - windowState.height / 2;
	});

	let progress = $derived.by(() => {
		if (scrollState.smoothed <= start) return 0;
		if (scrollState.smoothed >= end) return 1;
		return (scrollState.smoothed - start) / (end - start);
	});

	let visibility = $derived.by(() => {
		if (progress < 0.3) return (progress / 3) * 10;
		if (progress > 0.7) return ((1 - progress) / 3) * 10;
		return 1;
	});

	// スクロールによる追加の上方向オフセット
	let scrollOffset = $derived(progress * windowState.height * 0.5);

	const color = 'var(--color-theme-normal)';

	interface PlusSymbol {
		id: number;
		x: number;
		size: number;
		duration: number;
		delay: number;
		opacity: number;
		rotation: number;
		speed: number; // スクロール影響度
	}

	const plusSymbols: PlusSymbol[] = [
		{ id: 1, x: 8, size: 24, duration: 24, delay: 0, opacity: 0.25, rotation: 15, speed: 0.8 },
		{ id: 2, x: 22, size: 16, duration: 20, delay: -6, opacity: 0.2, rotation: -20, speed: 1.2 },
		{ id: 3, x: 35, size: 32, duration: 30, delay: -14, opacity: 0.15, rotation: 12, speed: 0.6 },
		{ id: 4, x: 50, size: 20, duration: 22, delay: -4, opacity: 0.22, rotation: -18, speed: 1.0 },
		{ id: 5, x: 65, size: 28, duration: 26, delay: -10, opacity: 0.18, rotation: 25, speed: 0.9 },
		{ id: 6, x: 78, size: 18, duration: 18, delay: -2, opacity: 0.24, rotation: -15, speed: 1.3 },
		{ id: 7, x: 92, size: 22, duration: 28, delay: -16, opacity: 0.2, rotation: 22, speed: 0.7 },
		{ id: 8, x: 15, size: 14, duration: 16, delay: -8, opacity: 0.16, rotation: -28, speed: 1.4 },
		{ id: 9, x: 42, size: 26, duration: 32, delay: -12, opacity: 0.14, rotation: 16, speed: 0.5 },
		{ id: 10, x: 70, size: 12, duration: 14, delay: -18, opacity: 0.28, rotation: -22, speed: 1.5 },
		{ id: 11, x: 85, size: 30, duration: 34, delay: -20, opacity: 0.12, rotation: 10, speed: 0.4 },
		{ id: 12, x: 5, size: 20, duration: 24, delay: -22, opacity: 0.19, rotation: -14, speed: 1.1 }
	];

	// アニメーション用の時間管理
	let time = $state(0);
	let lastTime = 0;

	onMount(() => {
		function animate(currentTime: number) {
			const delta = (currentTime - lastTime) / 1000;
			lastTime = currentTime;
			time += delta;
			requestAnimationFrame(animate);
		}
		requestAnimationFrame((t) => {
			lastTime = t;
			requestAnimationFrame(animate);
		});
	});

	function getPosition(symbol: PlusSymbol): { y: number; rotation: number } {
		// CSSアニメーションの代わりにJSで位置計算
		const cycle = ((time - symbol.delay) % symbol.duration) / symbol.duration;
		const normalizedCycle = cycle < 0 ? cycle + 1 : cycle;

		// 基本の浮き上がり（150vh → -100px）画面下のさらに下から発生
		const startY = windowState.height * 1.5;
		const endY = -100;
		const baseY = (1 - normalizedCycle) * (startY - endY) + endY;

		// スクロールによる追加オフセット
		const scrollBoost = scrollOffset * symbol.speed;

		const y = baseY - scrollBoost;
		const rotation = normalizedCycle * symbol.rotation;

		return { y, rotation };
	}

	function getOpacity(symbol: PlusSymbol): number {
		const cycle = ((time - symbol.delay) % symbol.duration) / symbol.duration;
		const normalizedCycle = cycle < 0 ? cycle + 1 : cycle;

		// フェードイン/アウト
		if (normalizedCycle < 0.1) return (normalizedCycle / 0.1) * symbol.opacity;
		if (normalizedCycle > 0.9) return ((1 - normalizedCycle) / 0.1) * symbol.opacity;
		return symbol.opacity;
	}
</script>

<div class="h-lvh" bind:this={positionAnchor}></div>
<div
	class="pointer-events-none fixed inset-0 max-h-lvh max-w-lvw overflow-hidden"
	style="opacity: {visibility}; z-index: -20;"
>
	{#each plusSymbols as symbol (symbol.id)}
		{@const pos = getPosition(symbol)}
		<div
			class="absolute will-change-transform"
			style:left="{symbol.x}%"
			style:transform="translateY({pos.y}px) rotate({pos.rotation}deg)"
			style:opacity={getOpacity(symbol)}
		>
			<svg width={symbol.size} height={symbol.size} viewBox="0 0 24 24" fill="none">
				<path d="M12 5v14M5 12h14" stroke={color} stroke-width="2" stroke-linecap="round" />
			</svg>
		</div>
	{/each}
</div>
