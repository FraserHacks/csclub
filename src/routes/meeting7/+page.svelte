<script>
	import { SITE_URL } from '#lib/data.js';
	import Attendance from '#lib/attendance.svelte';

	const DESCRIPTION = "Meeting 7: Sprig. Build an original game in Sprig and Hack Club mails you one. You ship, we ship!";
	const IMG = '/assets/meetings/7';
	const EDITOR = 'https://sprig.hackclub.com/editor';
	const TUTORIAL = 'https://sprig.hackclub.com/gallery/getting_started';
	const GALLERY = 'https://sprig.hackclub.com/gallery';
	const FORK = 'https://github.com/hackclub/sprig/fork';
	const ORDER = 'https://sprig-order.hackclub.dev/';

	let { data, form } = $props();

	const metadata = `/*
@title: MY GAME
@author: MY NAME
@description: Short description about the game
@tags: ['example', 'another-example']
@addedOn: YYYY-MM-DD
*/`;

	const steps = [
		{
			id: 'play',
			title: 'Play',
			about: 'Check out some of the cool games other Hack Clubbers have made!',
			steps: [
				'Open the gallery and sort by the beginner tag.',
				'Try Sokoban, Penguin Slide and Nomis.'
			],
			shots: [['gallery', 'Filter by tag → #beginner.']],
			links: [
				['Gallery', GALLERY],
				['Sokoban', 'https://sprig.hackclub.com/gallery/sokoban'],
				['Penguin Slide', 'https://sprig.hackclub.com/gallery/penguin_slide'],
				['Nomis', 'https://sprig.hackclub.com/gallery/nomis']
			]
		},
		{
			id: 'login',
			title: 'Log in',
			about: "So you don't lose your files, Sprig uses an account system.",
			steps: [
				'Click on the "Log in" button at the top right of the page.',
				'Fill in the field with an email and then click on the "Send code" button.',
				'You will receive an email, then just put this code in the field "Code:".',
				"That's it! Your account is ready!"
			],
			shots: [
				['login', 'Click "Log in".'],
				['send_code', 'Fill in your email and click "Send code".'],
				['code_email', 'Put the code from the email in the field "Code:".']
			]
		},
		{
			id: 'tutorial',
			title: 'Tutorial',
			about: 'On the left, we have an editor, and on the right, we have the actual game.',
			steps: [
				'Start by working through the tutorial.',
				'Click on bitmap to open up the pixel editor and draw an image for your sprite.',
				'Click on map to open up the map editor. Make sure you hit Run to load the legend before editing the map.',
				'Stuck on a function? Check the Show Help menu in the editor.'
			],
			shots: [['editor', 'Editor on the left, game on the right.']],
			links: [['Open the tutorial', TUTORIAL]]
		},
		{
			id: 'remix',
			title: 'Make it yours',
			about: 'Often a good way to make an original game is to start with an existing one and add a new mechanic to it.',
			steps: [
				'Check out the games tagged hackable to find remixable bases.',
				'Draw your own character art.',
				'Add more levels to the game (aim for 10).',
				'Change the game mechanics. What if you could push walls?'
			],
			shots: [],
			links: [['Gallery', GALLERY]]
		},
		{
			id: 'save',
			title: 'Save',
			about: 'The most reliable way to save is to download the js file. School computers often get wiped!',
			steps: [
				'Hit the automatically generated name and add a name like my_sprig_game.',
				'Hit menu → Download. Take note of where it was saved!',
				'Save the link somewhere safe and off the computer, like your email.'
			],
			shots: [
				['name', 'Click the name to rename your game.'],
				['share_link', 'Share → as link gives you a link to your game.']
			]
		},
		{
			id: 'ship',
			title: 'Ship it',
			about: "Once your game is approved it appears in the gallery, and if you're in high school or younger we mail you a Sprig.",
			steps: [
				'Sign up for GitHub, then fork the Sprig repository.',
				'Open the games folder in your fork → Add file → Upload file. Add your .js file and commit.',
				'Optional thumbnail: upload a PNG screenshot to games/img, named the same as your game file.',
				'Contribute → Open Pull Request. Name it after your game and fill in the checklist.',
				`Once it's merged, request your Sprig at ${ORDER.replace('https://', '').replace(/\/$/, '')}.`,
				'Show an exec, then add a screenshot to the site so it shows up below!'
			],
			code: metadata,
			shots: [
				['fork', 'Fork the Sprig repository.'],
				['upload', 'games folder → Add file → Upload file.'],
				['thumbnail', 'Thumbnail goes in games/img with the same name.'],
				['contribute', 'Contribute → Open Pull Request.']
			],
			links: [
				['Fork Sprig', FORK],
				['Request your Sprig', ORDER],
				['Add it to the site', '/submit?meeting=7']
			]
		}
	];

	const controls = [
		['Move', 'up, left, down, right', ['W', 'A', 'S', 'D']],
		['Buttons', 'anything you want', ['I', 'J', 'K', 'L']],
		['Draw', 'pixel editor', ['Click bitmap']],
		['Build', 'map editor', ['Click map']]
	];

	const challenges = [
		['Easy', 'Your own art', 'Draw your own character art.'],
		['Easy', '10 levels', 'Add more levels to the game. Aim for 10.'],
		['Medium', 'Push walls', 'What if you could push walls?'],
		['Medium', 'Two blocks', 'What if you could move left and right two blocks instead of one?'],
		['Hard', 'Lasers', 'What if there were laser beams that destroyed the player?'],
		['Boss', 'Club trinket', 'Design something so good we print it for everyone at the next meeting.']
	];

	let active = $state('play');
	const step = $derived(steps.find((s) => s.id === active));
</script>

<svelte:head>
	<title>Meeting 7: Sprig | Fraser Comp Sci Club</title>
	<meta name="description" content={DESCRIPTION}>
	<link rel="canonical" href="{SITE_URL}/meeting7">
	<meta property="og:title" content="Meeting 7: Sprig | Fraser Comp Sci Club">
	<meta property="og:description" content={DESCRIPTION}>
	<meta property="og:url" content="{SITE_URL}/meeting7">
	<meta property="og:image" content="{SITE_URL}/assets/og.png">
</svelte:head>

<div class="bar">
	<a class="brand" href="/#meetings"><img src="/assets/logo_small.webp" alt="Fraser Comp Sci Club" width="36" height="36"><span>Meeting 07</span></a>
	<a class="jump" href="#steps">Steps</a>
</div>

<main>
	<header class="section halftone">
		<div class="wrap">
			<span class="label">Thu Dec 3 · 11:05 AM · Rm 183 · Open meeting, no sign up needed</span>
			<h1 class="section-title"><span class="echo" data-echo="Make a game!!">Make a game!!</span></h1>
			<p class="section-lede">Build an original game in Sprig and we'll personally mail you one. You ship, we ship! <b>Bring a laptop.</b></p>
		</div>
	</header>

	<div class="guide">
		{#if data.attendance}<Attendance attendance={data.attendance} {form} />{/if}

		<section class="row">
			<div class="text">
				<h2>Before Thursday</h2>
				<ul>
					<li><b><a href={EDITOR} target="_blank" rel="noopener">Sprig</a>:</b> log in with your email so you don't lose your files.</li>
					<li><b><a href="https://github.com/signup" target="_blank" rel="noopener">GitHub</a>:</b> to share your game in the gallery.</li>
				</ul>
			</div>
			<div class="media">
				<img class="logo" src="{IMG}/sprig.webp" alt="Sprig console" width="800" height="602">
			</div>
		</section>

		<section class="row warn">
			<div class="text">
				<h2>Get a Sprig</h2>
				<ul>
					<li><b>You must be in high school or younger</b> (this will be checked before mailing).</li>
					<li><b>Your game must use the Sprig editor.</b></li>
					<li><b>Your game has a minimum of 1 min of gameplay.</b></li>
					<li><b>Your game is original.</b> Substantially AI-generated games may not be approved.</li>
					<li><b>One device per game.</b> For games made by a group, we only ship ONE device.</li>
				</ul>
			</div>
		</section>

		<section class="row">
			<div class="text">
				<h2>Controls</h2>
				<p>Sprig has eight inputs.</p>
			</div>
			<div class="keys">
				{#each controls as [name, what, combo]}
					<div class="key-row">
						<span><b>{name}</b>{what}</span>
						<span class="combo">{#each combo as k}<kbd>{k}</kbd>{/each}</span>
					</div>
				{/each}
			</div>
		</section>

		<section class="lab" id="steps">
			<div class="tabs" role="tablist">
				{#each steps as s, i (s.id)}
					<button role="tab" aria-selected={active === s.id} class:on={active === s.id} onclick={() => (active = s.id)}>
						<small>{String(i + 1).padStart(2, '0')}</small>{s.title}
					</button>
				{/each}
			</div>

			<div class="project" role="tabpanel">
				<div class="text">
					<h2>{step.title}</h2>
					<p>{step.about}</p>
					<ol>
						{#each step.steps as s}<li>{s}</li>{/each}
					</ol>
					{#if step.code}<pre>{step.code}</pre>{/if}
					{#if step.links}
						<div class="links">
							{#each step.links as [label, href]}<a class="btn" {href} target={href.startsWith('/') ? undefined : '_blank'} rel="noopener">{label} →</a>{/each}
						</div>
					{/if}
				</div>
				{#if step.shots.length}
					<ol class="shots">
						{#each step.shots as [img, text], i (img)}
							<li><img src="{IMG}/{img}.webp" alt="{step.title} step {i + 1}" loading="lazy"><p><b>{String(i + 1).padStart(2, '0')}</b>{text}</p></li>
						{/each}
					</ol>
				{/if}
			</div>
		</section>

		<section class="challenges" id="challenges">
			<h2>Challenges</h2>
			<p class="lede">Done early? Make it better. Show an exec when yours works!</p>
			<div class="grid">
				{#each challenges as [tier, title, text]}
					<div class="challenge">
						<span class="tier tier--{tier.toLowerCase()}">{tier}</span>
						<b>{title}</b>
						<p>{text}</p>
					</div>
				{/each}
			</div>
		</section>

		{#if data.builds.length}
			<section class="builds">
				<h2>Everyone's games!!</h2>
				<div class="build-grid">
					{#each data.builds as b (b.id)}
						<figure><img src={b.src} alt={b.name} loading="lazy"><figcaption>{b.name}<small>by {b.by}</small></figcaption></figure>
					{/each}
				</div>
			</section>
		{/if}

		<p class="credit">Steps and screenshots from <a href="https://sprig.hackclub.com" target="_blank" rel="noopener">Hack Club Sprig</a> and the <a href="https://workshops.hackclub.com/sprig/" target="_blank" rel="noopener">Sprig workshop</a> by @leomcelroy and @jianmin-chen.</p>

		<a class="btn back" href="/#meetings">← All meetings</a>
	</div>
</main>

<style>
	.bar { position: sticky; top: 0; z-index: 10; display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 10px var(--gutter); background: var(--ink); box-shadow: 0 4px 0 var(--red-deep); }
	.bar .brand { display: flex; align-items: center; gap: 10px; text-decoration: none; font-weight: 800; text-transform: uppercase; }
	.bar .brand img { width: 36px; }
	.jump { font-weight: 800; text-transform: uppercase; font-size: 14px; padding: 8px 12px 5px; border-radius: 5px; background: var(--white); color: var(--ink); text-decoration: none; }

	header { background: linear-gradient(100deg, var(--red) 0%, var(--red-dark) 100%); padding: clamp(40px, 6vw, 72px) 0; }
	header .label { display: block; margin-bottom: 10px; font-size: 14px; }
	.section-lede b { background: var(--ink); padding: 0 5px; }

	.guide { background: var(--cream); color: var(--ink); padding: clamp(32px, 4vw, 56px) var(--gutter) 48px; }
	.row { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; padding: clamp(20px, 3vw, 36px) 0; }
	h2 { font-size: clamp(34px, 4vw, 52px); color: var(--red-deep); margin-bottom: 16px; }
	.text p, .text li { font-size: 18px; line-height: 1.45; color: #3e4650; }
	.text b, .text a { color: var(--ink); }
	.text ul, .text ol { margin: 12px 0 0; padding-left: 22px; display: grid; gap: 8px; }
	.warn { display: block; background: var(--white); border-radius: var(--radius); padding: 20px clamp(20px, 3vw, 40px); border: 3px solid var(--red); margin: 12px auto 32px; }
	.warn h2 { color: var(--red); font-size: clamp(28px, 3vw, 38px); margin-bottom: 4px; }
	.warn ul { margin-top: 8px; }
	.logo { width: 100%; height: auto; border-radius: var(--radius); border: 3px solid var(--ink); }

	.keys { display: grid; gap: 10px; background: var(--white); border: 3px solid var(--ink); border-radius: var(--radius); padding: clamp(16px, 2.5vw, 24px); }
	.key-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; }
	.key-row > span:first-child { display: grid; font-size: 15px; color: #3e4650; }
	.key-row b { font-size: 22px; text-transform: uppercase; color: var(--ink); }
	.combo { display: flex; align-items: center; gap: 6px; }
	kbd { font-family: var(--mono); font-size: 14px; font-weight: 700; padding: 6px 10px; border-radius: 6px; background: var(--ink); color: var(--white); }

	.lab { max-width: 1200px; margin: 0 auto; scroll-margin-top: 60px; }
	.tabs { display: flex; flex-wrap: wrap; gap: 8px; }
	.tabs button { display: flex; align-items: baseline; gap: 8px; font-family: var(--display); font-weight: 800; text-transform: uppercase; font-size: 20px; padding: 10px 16px 7px; border-radius: 6px; border: 3px solid var(--ink); background: var(--white); color: var(--ink); cursor: pointer; }
	.tabs button small { font-family: var(--mono); font-size: 12px; color: var(--red-deep); }
	.tabs button.on { background: var(--red-deep); color: var(--white); box-shadow: 4px 4px 0 var(--ink); }
	.tabs button.on small { color: var(--white); }
	.project { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 48px); margin-top: 16px; background: var(--white); border: 3px solid var(--ink); border-radius: var(--radius); padding: clamp(18px, 3vw, 32px); }
	.project > .text { grid-column: 1 / -1; max-width: 760px; }
	.links { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
	.links .btn { border-color: var(--red-deep); background: var(--red-deep); color: var(--white); }

	pre { margin: 14px 0 0; padding: 14px 16px; border-radius: 8px; background: var(--ink); color: var(--white); font-family: var(--mono); font-size: 14px; overflow-x: auto; }

	.shots { grid-column: 1 / -1; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 16px; }
	.shots li { display: grid; align-content: start; gap: 12px; border: 3px solid var(--ink); border-radius: var(--radius); padding: 12px; }
	.shots img { width: 100%; border-radius: 8px; }
	.shots p { display: flex; gap: 10px; font-size: 17px; line-height: 1.4; color: #3e4650; }
	.shots b { font-family: var(--mono); color: var(--red-deep); }

	.challenges, .builds { max-width: 1200px; margin: 0 auto; padding: clamp(32px, 4vw, 48px) 0 0; scroll-margin-top: 60px; }
	.lede { font-size: 18px; color: #3e4650; margin: -6px 0 20px; }
	.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; }
	.challenge { display: grid; align-content: start; gap: 6px; background: var(--white); border: 3px solid var(--ink); border-radius: var(--radius); padding: 16px 18px; }
	.challenge b { font-size: 22px; text-transform: uppercase; }
	.challenge p { font-size: 16px; line-height: 1.4; color: #3e4650; }
	.tier { justify-self: start; font-family: var(--mono); font-size: 12px; font-weight: 700; text-transform: uppercase; padding: 3px 8px; border-radius: 4px; background: var(--sky-light); }
	.tier--medium { background: var(--cyan); }
	.tier--hard { background: var(--cyan-deep); color: var(--white); }
	.tier--boss { background: var(--red); color: var(--white); }

	.build-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
	.build-grid figure { margin: 0; display: grid; gap: 8px; background: var(--white); border-radius: var(--radius); padding: 10px; }
	.build-grid img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 8px; }
	.build-grid figcaption { font-size: 18px; font-weight: 800; text-transform: uppercase; color: var(--ink); }
	.build-grid small { display: block; font-family: var(--mono); font-size: 13px; font-weight: 400; text-transform: none; color: #4a5560; }
	.credit { max-width: 1200px; margin: 40px auto 0; font-size: 14px; color: #4a5560; }
	.credit a { color: inherit; }
	.back { display: flex; width: max-content; margin: 24px auto 0; border-color: var(--red-deep); background: var(--red-deep); color: var(--white); }

	@media (max-width: 820px) {
		.row, .project { grid-template-columns: minmax(0, 1fr); }
		.shots { grid-template-columns: minmax(0, 1fr); }
		.tabs { display: grid; grid-template-columns: repeat(2, 1fr); }
		.tabs button { justify-content: center; font-size: 16px; padding: 9px 8px 6px; }
		.bar .brand span { display: none; }
	}
</style>
