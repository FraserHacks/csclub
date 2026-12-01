<script>
	import { SITE_URL } from '#lib/data.js';

	const DESCRIPTION = 'Meeting 7: Fusering. Draw your own keyring, make it 3D in Onshape, and Hack Club prints it and ships it to you with stickers.';
	const IMG = '/assets/meetings/5';
	const SUBMIT = 'https://submit.hackclub.com/fusering-v2';

	let { data } = $props();

	const steps = [
		{
			id: 'draw',
			title: 'Draw',
			about: 'Onshape needs flat shapes, not pixels. Draw your keyring in Figma: chunky letters or an icon, with one thick outline around everything.',
			steps: [
				'figma.com → New design file. Press F and drag out a frame.',
				'Type a word with T in a thick, rounded font, or draw your own icon with the pen (P). Thin bits snap when printed.',
				'Select it all, Ctrl + D to copy, and give the copy a fat stroke, like 24. Ctrl + [ sends it behind.',
				'Right click the copy → Outline stroke, then Ctrl + E to flatten it into one blob. That blob is your keyring body.'
			],
			shots: [
				['figma_outline', 'Right click → Outline stroke. Keep the new "(Stroke)" shape and delete the old one.'],
				['figma_nodes', 'Hide the letters, double click the outline, and lasso-delete any gaps you don\'t want.'],
				['figma_export', 'Unhide the letters. Click the frame\'s # in Layers, then Export → SVG.']
			]
		},
		{
			id: 'dxf',
			title: 'To DXF',
			about: 'Onshape imports DXF files, not SVG. Converting takes ten seconds.',
			steps: [
				'Open cloudconvert.com/svg-to-dxf.',
				'Select File → your SVG → Convert.',
				'Download the .dxf.'
			],
			shots: [
				['convert_upload', 'Select File and pick your SVG.'],
				['convert_download', 'Hit Download when it says Finished.']
			]
		},
		{
			id: 'import',
			title: 'Import',
			about: 'Get your drawing into Onshape as a sketch.',
			steps: [
				'cad.onshape.com → Create → Document. Give it a name.',
				'Click Top on the view cube. Click Sketch (top left), then click the Top plane.',
				'Click Import DXF on the toolbar → Import → pick your file. Units: millimeter. Green tick.',
				'Green tick again to save the sketch.'
			],
			shots: [
				['import_sketch', 'Top on the view cube, then Sketch, then the Top plane.'],
				['import_dxf', 'Import DXF → Import → your file → green tick.'],
				['import_done', 'Your drawing is in! Green tick to save the sketch.']
			]
		},
		{
			id: 'extrude',
			title: 'Extrude',
			about: 'Extrude pulls a flat shape up into 3D. Each piece of the sketch you can click is a face.',
			steps: [
				'Click the big outline face. That\'s the body of your keyring.',
				'Shift + E (or the Extrude icon). Depth between 2.5 and 6 mm.',
				'Green tick. You made your first 3D body!'
			],
			shots: [
				['extrude_select', 'Click the outline face.'],
				['extrude_depth', 'Shift + E, set the depth, green tick.'],
				['extrude_done', 'It\'s 3D!']
			]
		},
		{
			id: 'details',
			title: 'Details',
			about: 'Make your letters and icons stand up off the body.',
			steps: [
				'Extruding hides the sketch. Find it in the Features list and click the eye to show it again.',
				'Click every letter and icon face you want raised.',
				'Extrude them taller than the body, like 4 mm on a 2.5 mm body. Keep it on Add so it all stays one part.',
				'Green tick. Play with the heights until you like it, max 6 mm.'
			],
			shots: [
				['details_show', 'Show the sketch again with the eye in Features.'],
				['details_select', 'Pick the faces you want raised and extrude them taller.'],
				['details_done', 'Looking like a keyring already.']
			]
		},
		{
			id: 'scale',
			title: 'Scale',
			about: 'Your keyring is probably way too big right now. Measure it, then shrink it to fit your keys.',
			steps: [
				'Top on the view cube. Click the two points furthest apart. The distance shows bottom right.',
				'Pick how long you want it (max 80 mm) and put both numbers in the calculator.',
				'Click your part in the Parts list, then the Transform tool → Scale.',
				'Uncheck Scale uniformly. X and Y = your scale factor. Leave Z at 1 so the thickness stays.',
				'Click the mate connector box, click anywhere on your design, green tick.'
			],
			calc: true,
			shots: [
				['scale_measure', 'Click the two furthest points. Min dist is your current length.'],
				['scale_select', 'Select the part, then Transform.'],
				['scale_transform', 'Scale, uncheck uniform, set X and Y, click a mate connector.'],
				['scale_done', 'Keyring sized!']
			]
		},
		{
			id: 'hole',
			title: 'Hole',
			about: 'Add a loop for the carabiner and it\'s officially a keyring.',
			steps: [
				'Top on the view cube → Sketch, but click the top of your keyring body instead of the Top plane.',
				'Circle tool (C). Click near the edge, type 8, Enter. Then a 5 mm circle on the same centre.',
				'Green tick. Extrude the ring between the circles down by your body depth (like −2.5 mm), on Add.',
				'Show the sketch again. Extrude → Remove, pick the inner circle, set it to Through all. Green tick.',
				'Hide all your sketches. Done!'
			],
			shots: [
				['hole_sketch', 'New sketch on top of the keyring body.'],
				['hole_circles', '8 mm circle, then a 5 mm one inside it.'],
				['hole_extrude', 'Extrude the ring down to match the body.'],
				['hole_cut', 'Extrude → Remove the inner circle.'],
				['hole_done', 'Hide the sketches. Finished!']
			]
		},
		{
			id: 'ship',
			title: 'Ship it',
			about: 'Hack Club prints your keyring and mails it to you with a carabiner and stickers.',
			steps: [
				'Right click your part in Parts → Export. Format: STEP → Export. Do it again as STL.',
				'Upload it to printables.com (free account) with a screenshot.',
				`Submit your Printables link at ${SUBMIT.replace('https://', '')}. Use your real name and address or it won't arrive.`,
				'Show an exec, then add a screenshot to the site so it shows up below!'
			],
			shots: [['export_step', 'Right click the part → Export → STEP.']],
			links: [
				['Submit to Fusering', SUBMIT],
				['Add it to the site', '/submit?meeting=7']
			]
		}
	];

	const controls = [
		['Orbit', 'spin around it', ['Right click', 'Drag']],
		['Pan', 'slide around', ['Scroll click', 'Drag']],
		['Zoom', 'in and out', ['Scroll wheel']]
	];

	const challenges = [
		['Easy', 'Round it off', 'Fillet (Shift + F) the top edges so it\'s nice to hold.'],
		['Easy', 'Sign it', 'Cut your initials into the back with Extrude → Remove, about 0.6 mm deep.'],
		['Medium', 'Three levels', 'Body, letters, and a third layer on top. Still under 6 mm.'],
		['Medium', 'Not a circle', 'Make the carabiner loop a heart, a star or your own shape.'],
		['Hard', 'It moves', 'A spinner or slider that prints in one piece. Leave a 0.4 mm gap between moving parts.'],
		['Boss', 'Club trinket', 'Design something so good we print it for everyone at the next meeting.']
	];

	let active = $state('draw');
	const step = $derived(steps.find((s) => s.id === active));

	let current = $state();
	let target = $state(70);
	const factor = $derived(current > 0 && target > 0 ? target / current : null);
</script>

<svelte:head>
	<title>Meeting 7: Fusering | Fraser Comp Sci Club</title>
	<meta name="description" content={DESCRIPTION}>
	<link rel="canonical" href="{SITE_URL}/meeting5">
	<meta property="og:title" content="Meeting 7: Fusering | Fraser Comp Sci Club">
	<meta property="og:description" content={DESCRIPTION}>
	<meta property="og:url" content="{SITE_URL}/meeting5">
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
			<h1 class="section-title"><span class="echo" data-echo="Design a keyring!!">Design a keyring!!</span></h1>
			<p class="section-lede">Draw it, make it 3D in Onshape, and Hack Club prints it and mails it to you with stickers. <b>Bring a laptop and a mouse.</b></p>
		</div>
	</header>

	<div class="guide">
		<section class="row">
			<div class="text">
				<h2>Before Thursday</h2>
				<p>Make these accounts at home. Email codes eat half of lunch.</p>
				<ul>
					<li><b><a href="https://cad.onshape.com/signup" target="_blank" rel="noopener">Onshape</a>:</b> free CAD in your browser. Use your personal email.</li>
					<li><b><a href="https://www.figma.com/signup" target="_blank" rel="noopener">Figma</a>:</b> where you draw it.</li>
					<li><b><a href="https://www.printables.com/" target="_blank" rel="noopener">Printables</a></b> and <b><a href={SUBMIT} target="_blank" rel="noopener">Hack Club</a>:</b> to submit it and get it shipped.</li>
					<li><b>A mouse with a scroll wheel.</b> CAD on a trackpad is pain.</li>
				</ul>
			</div>
			<div class="media">
				<img class="logo" src="{IMG}/logo.webp" alt="Fusering keyring logo" width="1552" height="841">
			</div>
		</section>

		<section class="row warn">
			<div class="text">
				<h2>The rules</h2>
				<ul>
					<li><b>Your own art.</b> No AI and no logos you didn't make. They get rejected.</li>
					<li><b>At most 80 × 80 mm, 6 mm thick.</b> At least 2.5 mm everywhere, thinner snaps.</li>
					<li><b>Flat bottom, made in Onshape.</b> Not Tinkercad, and not just a rectangle with your name on it.</li>
					<li><b>Ages 13 to 18.</b> It ships to your house, so use your real address.</li>
				</ul>
			</div>
		</section>

		<section class="row">
			<div class="text">
				<h2>Moving around</h2>
				<p>Onshape runs in your browser. Learn these three first, everything else is clicking.</p>
			</div>
			<div class="keys">
				{#each controls as [name, what, combo]}
					<div class="key-row">
						<span><b>{name}</b>{what}</span>
						<span class="combo">{#each combo as k, i}{#if i}<i>+</i>{/if}<kbd>{k}</kbd>{/each}</span>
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
					{#if step.links}
						<div class="links">
							{#each step.links as [label, href]}<a class="btn" {href} target={href.startsWith('/') ? undefined : '_blank'} rel="noopener">{label} →</a>{/each}
						</div>
					{/if}
				</div>
				{#if step.calc}
					<div class="calc">
						<label>Now (mm)<input type="number" min="1" step="any" placeholder="107.5" bind:value={current}></label>
						<span class="op">→</span>
						<label>Want (mm)<input type="number" min="1" max="80" step="any" bind:value={target}></label>
						<div class="result">
							<small>X and Y scale</small>
							<b>{factor ? factor.toFixed(3) : '—'}</b>
							{#if target > 80}<em>Max is 80 mm!</em>{/if}
						</div>
					</div>
				{/if}
				<ol class="shots">
					{#each step.shots as [img, text], i (img)}
						<li><img src="{IMG}/{img}.webp" alt="{step.title} step {i + 1}" loading="lazy"><p><b>{String(i + 1).padStart(2, '0')}</b>{text}</p></li>
					{/each}
				</ol>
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
				<h2>Everyone's keyrings!!</h2>
				<div class="build-grid">
					{#each data.builds as b (b.id)}
						<figure><img src={b.src} alt={b.name} loading="lazy"><figcaption>{b.name}<small>by {b.by}</small></figcaption></figure>
					{/each}
				</div>
			</section>
		{/if}

		<p class="credit">Steps and screenshots from the <a href="https://fusering.hackclub.com" target="_blank" rel="noopener">Hack Club Fusering</a> guide by David (@pixelglide), <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>.</p>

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
	.combo i { font-style: normal; font-weight: 800; }
	kbd { font-family: var(--mono); font-size: 14px; font-weight: 700; padding: 6px 10px; border-radius: 6px; background: var(--ink); color: var(--white); }

	.lab { max-width: 1200px; margin: 0 auto; scroll-margin-top: 60px; }
	.tabs { display: flex; flex-wrap: wrap; gap: 8px; }
	.tabs button { display: flex; align-items: baseline; gap: 8px; font-family: var(--display); font-weight: 800; text-transform: uppercase; font-size: 20px; padding: 10px 16px 7px; border-radius: 6px; border: 3px solid var(--ink); background: var(--white); color: var(--ink); cursor: pointer; }
	.tabs button small { font-family: var(--mono); font-size: 12px; color: var(--red-deep); }
	.tabs button.on { background: var(--red-deep); color: var(--white); box-shadow: 4px 4px 0 var(--ink); }
	.tabs button.on small { color: var(--white); }
	.project { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 48px); margin-top: 16px; background: var(--white); border: 3px solid var(--ink); border-radius: var(--radius); padding: clamp(18px, 3vw, 32px); }
	.project > .text { grid-column: 1 / -1; max-width: 760px; }
	.project:has(.calc) > .text { grid-column: auto; }
	.links { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
	.links .btn { border-color: var(--red-deep); background: var(--red-deep); color: var(--white); }

	.calc { align-self: start; display: flex; flex-wrap: wrap; align-items: end; gap: 12px; background: var(--ink); color: var(--white); border-radius: var(--radius); padding: 20px 22px; }
	.calc label { display: grid; gap: 6px; font-family: var(--mono); font-size: 13px; text-transform: uppercase; }
	.calc input { width: 120px; font-family: var(--mono); font-size: 20px; font-weight: 700; padding: 8px 10px; border-radius: 6px; border: none; }
	.calc .op { font-size: 26px; font-weight: 800; padding-bottom: 8px; }
	.result { display: grid; flex-basis: 100%; gap: 2px; padding-top: 12px; border-top: 2px solid rgba(255,255,255,.25); }
	.result small { font-family: var(--mono); font-size: 13px; text-transform: uppercase; opacity: .8; }
	.result b { font-family: var(--mono); font-size: 44px; color: var(--red-hot); line-height: 1.1; }
	.result em { font-style: normal; font-weight: 800; color: var(--red-hot); }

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
