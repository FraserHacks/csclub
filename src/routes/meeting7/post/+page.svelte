<script>
	import { INSTAGRAM } from '#lib/data.js';

	const tags = ['JavaScript', 'Game dev', 'Pixel art'];

	let w = $state(1080);
	let h = $state(1080);
	const scale = $derived(Math.min(1, w / 1080, h / 1080));
</script>

<svelte:window bind:innerWidth={w} bind:innerHeight={h} />

<svelte:head>
	<title>Meeting 7 post | Fraser Comp Sci Club</title>
	<meta name="robots" content="noindex">
</svelte:head>

<div class="stage">
	<div class="frame" style="width: {1080 * scale}px; height: {1080 * scale}px">
		<article class="post halftone" style="transform: scale({scale})">
			<div class="top">
				<span class="brand"><img src="/assets/logo_small.webp" alt="" width="56" height="56">Meeting 07</span>
				<span class="open">Open meeting · No sign up needed</span>
			</div>

			<h1><span class="echo" data-echo="Make a game!!">Make a game!!</span></h1>
			<p class="when"><span>Thu Dec 3</span><span>11:05 AM</span><span>Rm 183</span></p>
			<div class="pitch">
				<p class="lede">Build your own game and get a game console mailed to you!</p>
				<ul class="tags">
					{#each tags as t}<li>{t}</li>{/each}
				</ul>
			</div>

			<img class="logo" src="/assets/meetings/7/sprig.webp" alt="">

			<div class="bottom">
				<span>cs.fraserhacks.dev/meeting7</span>
				<span>@{INSTAGRAM}</span>
			</div>
		</article>
	</div>
</div>

<style>
	.stage { min-height: 100vh; display: grid; place-items: center; background: var(--ink); }
	.frame { overflow: hidden; }
	.post { position: relative; width: 1080px; height: 1080px; transform-origin: top left; overflow: hidden; padding: 64px 72px; background: linear-gradient(140deg, var(--red) 0%, var(--red-dark) 100%); color: var(--white); }

	.top { display: flex; justify-content: space-between; align-items: center; font-family: var(--mono); font-weight: 700; font-size: 26px; text-transform: uppercase; }
	.brand { display: flex; align-items: center; gap: 14px; }
	.brand img { width: 56px; }
	.open { background: var(--white); color: var(--ink); padding: 10px 18px 8px; border-radius: 999px; font-size: 22px; }

	h1 { margin-top: 40px; font-size: 118px; }
	.when { display: inline-flex; margin-top: 24px; background: var(--white); color: var(--ink); border-radius: 12px; box-shadow: 8px 8px 0 var(--ink); font-size: 46px; font-weight: 800; text-transform: uppercase; line-height: 1; }
	.when span { padding: 18px 26px 12px; }
	.when span + span { border-left: 4px solid var(--red-deep); }
	.when span:first-child { background: var(--ink); color: var(--white); border-radius: 12px 0 0 12px; }
	.echo::after { -webkit-text-stroke-width: 3px; }
	.pitch { position: absolute; left: 72px; top: 430px; bottom: 120px; display: flex; flex-direction: column; justify-content: center; gap: 40px; }
	.lede { font-size: 56px; font-weight: 800; max-width: 420px; line-height: 1.05; }
	.tags { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 12px; max-width: 420px; }
	.tags li { font-family: var(--mono); font-size: 24px; font-weight: 700; background: var(--ink); padding: 10px 16px 8px; border-radius: 8px; }

	.logo { position: absolute; right: -40px; bottom: 150px; width: 620px; transform: rotate(-6deg); border: 5px solid var(--ink); border-radius: 16px; background: var(--white); box-shadow: 12px 14px 0 rgba(42, 26, 30, .45); }

	.bottom { position: absolute; left: 72px; right: 72px; bottom: 56px; display: flex; justify-content: space-between; font-family: var(--mono); font-weight: 700; font-size: 26px; border-top: 3px solid rgba(255,255,255,.4); padding-top: 22px; }
</style>
