<script lang="ts">
	import kyuukurarin from '$lib/assets/kyuukurarin.jpg';
	import zuga from '$lib/assets/zuga.png';
	import tr from '$lib/assets/tr.svg';
</script>

<div class="w-full overflow-x-auto p-6">
	<div class="grid w-full min-w-200 grid-cols-4 grid-rows-3 gap-4">
		<a
			href="https://zuga.pages.dev/about"
			class="group relative col-span-2 row-span-2 min-h-60 overflow-hidden rounded-3xl bg-linear-to-br from-cyan-600 to-cyan-700 p-6 transition-transform duration-300 hover:scale-[1.02]"
		>
			<img src={zuga} alt="zuga screenshot" class="absolute inset-0 h-full w-full object-cover opacity-80" />
			<div
				class="absolute inset-0 bg-linear-to-t from-[#264653] via-transparent via-70% to-transparent opacity-70"
			></div>
			<div
				class="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"
			></div>
			<div class="relative z-10 flex h-full flex-col justify-between gap-2">
				<div class="flex items-start justify-between">
					<span class="rounded-full bg-cyan-700 px-3 py-1 text-sm text-white">Solid.js</span>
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
						class="text-white/60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
					>
						<path d="M7 7h10v10" /><path d="M7 17 17 7" />
					</svg>
				</div>
				<div>
					<h3 class="text-2xl font-bold text-white md:text-3xl">
						Zuga
						<span class="text-base text-white/70">- Yet another diagramming tool.</span>
					</h3>
					<p class="mt-2 text-white">
						レポートの回路図を書く良いツールが見つからなかったので作りました。Solid.jsを使ってみました。
					</p>
				</div>
			</div>
		</a>

		<div
			class="group relative col-span-2 min-h-60 cursor-pointer overflow-hidden rounded-3xl bg-linear-to-br from-orange-500 to-orange-600 p-5 transition-transform duration-300 hover:scale-[1.02]"
		>
			<div class="absolute inset-0 z-10 bg-linear-to-l from-orange-600 to-transparent"></div>
			<div
				class="absolute inset-0 z-10 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"
			></div>
			<img
				src={tr}
				alt="tr logo"
				class="absolute top-0 right-0 h-full object-contain p-10 opacity-80"
			/>
			<div class="relative z-10 flex h-full flex-col justify-between gap-2">
				<div class="flex items-start justify-between">
					<span class="rounded-full bg-white/20 px-3 py-1 text-sm text-white">C++</span>
				</div>
				<div>
					<h3 class="text-2xl font-bold text-white">
						tr
						<span class="text-sm text-white/70">- Tokyo Kosen Robocon Library.</span>
					</h3>
					<p class="mt-2 text-white">
						東京高専ロボコンゼミで使っているC++製ライブラリです。コンパイル時検査による安全性、堅牢な設計を特徴としています。
					</p>
				</div>
			</div>
		</div>

		<a
			href="https://www.youtube.com/watch?v=wF-Y7Lioumk"
			class="group relative col-span-2 row-span-2 min-h-60 overflow-hidden rounded-3xl bg-linear-to-br from-amber-500 to-orange-600 p-5 transition-transform duration-300 hover:scale-[1.02]"
		>
			<img src={kyuukurarin} alt="" class="absolute inset-0 h-full w-full object-cover" />
			<div
				class="absolute inset-0 bg-linear-to-t from-[#804a44] via-transparent to-transparent opacity-70"
			></div>
			<div
				class="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"
			></div>
			<div class="relative z-10 flex h-full items-end justify-between gap-2">
				<div>
					<h3 class="text-2xl font-bold text-white">きゅうくらりん 【足立レイカバー】</h3>
					<p class="mt-1 text-base text-white">動画編集と調声を手伝いました。</p>
				</div>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="20"
					height="20"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="text-white/60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
				>
					<path d="M7 7h10v10" /><path d="M7 17 17 7" />
				</svg>
			</div>
		</a>

		<a
			href="https://github.com/1Step621/iva"
			class="group relative min-h-60 overflow-hidden rounded-3xl bg-linear-to-br from-emerald-500 to-emerald-700 p-5 transition-transform duration-300 hover:scale-[1.02]"
		>
			<div
				class="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"
			></div>
			<div class="relative z-10 flex h-full flex-col justify-between gap-2">
				<div class="flex items-start justify-between">
					<span class="rounded-full bg-white/20 px-3 py-1 text-sm text-white">Rust</span>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="self-end text-white/60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
					>
						<path d="M7 7h10v10" /><path d="M7 17 17 7" />
					</svg>
				</div>
				<div>
					<h3 class="text-2xl font-bold text-white">Iva</h3>
					<p class="mt-1 text-xs text-white">
						動画編集ソフトを作りたかったやつです。現在頓挫していますが暇になったらちゃんと作り直します。
					</p>
				</div>
			</div>
		</a>

		<a
			href="https://github.com/1Step621/task-bot-rs"
			class="group relative min-h-60 overflow-hidden rounded-3xl bg-linear-to-br from-violet-500 to-violet-700 p-5 transition-transform duration-300 hover:scale-[1.02]"
		>
			<div
				class="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100"
			></div>
			<div class="relative z-10 flex h-full flex-col justify-between gap-2">
				<div class="flex items-start justify-between">
					<span class="rounded-full bg-white/20 px-3 py-1 text-sm text-white">Rust</span>
					<svg
						xmlns="http://www.w3.org/2000/svg"
						width="20"
						height="20"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-width="2"
						stroke-linecap="round"
						stroke-linejoin="round"
						class="self-end text-white/60 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
					>
						<path d="M7 7h10v10" /><path d="M7 17 17 7" />
					</svg>
				</div>
				<div>
					<h3 class="text-2xl font-bold text-white">課題通知Bot</h3>
					<p class="mt-1 text-xs text-white">クラスDiscordで課題提出を通知するBotです。</p>
				</div>
			</div>
		</a>
	</div>
</div>
