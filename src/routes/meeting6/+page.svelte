<script>
	import { SITE_URL } from '#lib/data.js';

	const DESCRIPTION = 'Meeting 7: BakeBuild. Make your own cookie cutter in Onshape and get it shipped to you!';
	const IMG = '/assets/meetings/6';
	const SUBMIT = 'https://forms.hackclub.com/t/cecBQMan6Jus';

	let { data } = $props();

	const steps = [
		{
			id: 'start',
			title: 'Start',
			about: 'Decide what you want to make. Make sure it has a simple outline, like this loch ness monster!',
			steps: [
				'Log in or sign up to Onshape.',
				'Click "Create" → "Document". Name it "Cookie Cutter".',
				'Talk to your friends and brainstorm ideas. Sketch an outline of it using either digital tools or paper.',
				'Once you\'ve got your outline, save an image of it and return to Onshape.'
			],
			shots: [
				['getting_started', 'Click "Create" → "Document" and name it "Cookie Cutter".'],
				['design_time', 'Make sure it has a simple outline, like this loch ness monster!']
			]
		},
		{
			id: 'import',
			title: 'Import',
			about: 'Now that you have your template, we can start designing!',
			steps: [
				'Click the Plus Sign next to Part Studio (bottom left corner). Click on the last option "Import".',
				'Select your chosen file and click "Open". A message will confirm when the image has been imported.',
				'Click "Sketch" in the top left, then click the "Top" plane. It might help to click the top side of the cube in the top right.',
				'Find the folder icon (top middle), click the drop down and press "Insert image".',
				'Choose your image. When it says "Draw image rectangle", click and drag to insert the image. Do not confirm your sketch yet!'
			],
			shots: [
				['import_image', 'Plus Sign next to Part Studio → "Import".'],
				['insert_image', 'Folder icon drop down → "Insert image".'],
				['insert_image2', 'Click and drag to insert the image.']
			]
		},
		{
			id: 'dimension',
			title: 'Dimension',
			about: 'In general your outline probably shouldn\'t be over 4in x 4in or 100mm x 100mm.',
			steps: [
				'Click the "Dimension" tool or press D.',
				'Click any 2 corners.',
				'Drag your mouse to the outside of the border, and lines and a number should appear, then click again.',
				'The number is the size of your image.'
			],
			shots: [['dimension', 'The number is the size of your image.']]
		},
		{
			id: 'trace',
			title: 'Trace',
			about: 'Once your image is inserted and dimensioned you can start tracing! Do not press the green checkmark yet!',
			steps: [
				'Use the spline tool and click along your outline to trace it out.',
				'Use the middle mouse button to navigate around.',
				'You can edit the points of your spline after confirming it. Do not try undoing while making the outline!',
				'Once you\'re happy with your outline, confirm your sketch with the green checkmark.'
			],
			shots: [['tracing', 'Click along your outline with the spline tool.']]
		},
		{
			id: 'extrude',
			title: '3D time',
			about: 'Turn your outline into a cutter, then give it a pretty little border.',
			steps: [
				'Click the Extrude tool (to the right of "Sketch") and choose "Thin". Select the outline of your sketch.',
				'Thickness: 2mm/.08in works best. Depth: about 12.7mm/0.5in. Confirm the extrude.',
				'Click "Extrude" again. Select the BOTTOM side of the extrude and use Thin to make a pretty border. Use right click to rotate.',
				'Border thickness ~5mm, depth ~2mm.'
			],
			shots: [
				['3d_time', 'Extrude → Thin, select the outline.'],
				['border', 'Thin extrude the bottom for a pretty little border.']
			]
		},
		{
			id: 'export',
			title: 'Export',
			about: 'Look at your finished design! Isn\'t it pretty?',
			steps: [
				'Take a screenshot of your design and save it to your computer. You will need this for submission!',
				'Right click the "Part Studio" tab in the bottom left → "Export".',
				'Name it something relevant and boring like "Cookie Cutter" again. Select "STEP" for the format.',
				'Click the blue export button. You should now have a STEP file of your cookie cutter.'
			],
			shots: [
				['admire', 'Take a screenshot like this one.'],
				['export', 'Right click "Part Studio" → "Export".'],
				['export2', 'STEP format, then the blue export button.']
			]
		},
		{
			id: 'check',
			title: 'Check',
			about: 'Maximum 100x100x100mm on each cutter.',
			steps: [
				'Visit 3dviewer.net and upload your file (you can drag the entire zip).',
				'Make sure the XYZ sizes don\'t exceed 100mm.',
				'If it exceeds 100mm you can reshape the file with the help from this video.'
			],
			shots: [['double_check', 'Check the XYZ sizes.']],
			links: [
				['3dviewer.net', 'https://3dviewer.net'],
				['Resize video', 'https://www.youtube.com/watch?v=_cFTrdposH0']
			]
		},
		{
			id: 'bake',
			title: 'Bake it',
			about: 'Finally your hard work paid off and you can submit your cookie cutters!!',
			steps: [
				'Submit your project with your screenshot and STEP file.',
				'You can print your own cookie cutters on your own 3d printer (no filament grants tho) or you may request them to be shipped to your house from Hack Club hq.',
				'Show an exec, then add your screenshot to the site so it shows up below!'
			],
			shots: [['bake_it', 'Get cookies!!!!']],
			links: [
				['Submit to BakeBuild', SUBMIT],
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
		['Easy', 'Cutter #2', 'Up to 3 cutters per person for clubs!'],
		['Medium', 'Cutter #3', '3 cutters REQUIRED for individuals!'],
		['Boss', 'Club trinket', 'Design something so good we print it for everyone at the next meeting.']
	];

	let active = $state('start');
	const step = $derived(steps.find((s) => s.id === active));
</script>

<svelte:head>
	<title>Meeting 7: BakeBuild | Fraser Comp Sci Club</title>
	<meta name="description" content={DESCRIPTION}>
	<link rel="canonical" href="{SITE_URL}/meeting6">
	<meta property="og:title" content="Meeting 7: BakeBuild | Fraser Comp Sci Club">
	<meta property="og:description" content={DESCRIPTION}>
	<meta property="og:url" content="{SITE_URL}/meeting6">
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
			<h1 class="section-title"><span class="echo" data-echo="Design a cookie cutter!!">Design a cookie cutter!!</span></h1>
			<p class="section-lede">Make your own cookie cutter and get it shipped to you! <b>Bring a laptop and a mouse.</b></p>
		</div>
	</header>

	<div class="guide">
		<section class="row">
			<div class="text">
				<h2>Before Thursday</h2>
				<ul>
					<li><b><a href="https://cad.onshape.com/signup" target="_blank" rel="noopener">Onshape</a>:</b> log in or sign up. Use your personal email.</li>
					<li><b>Decide what you want to make.</b> Talk to your friends and brainstorm ideas.</li>
					<li><b>Sketch an outline of it</b> using either digital tools or paper, and save an image of it.</li>
					<li><b>A mouse with a scroll wheel.</b> CAD on a trackpad is pain.</li>
				</ul>
			</div>
			<div class="media">
				<img class="logo" src="{IMG}/logo.webp" alt="Onshape to cookies" width="1045" height="474">
			</div>
		</section>

		<section class="row warn">
			<div class="text">
				<h2>The rules</h2>
				<ul>
					<li><b>Maximum 100x100x100mm on each cutter.</b></li>
					<li><b>Any CAD software accepted, but Onshape preferred!</b></li>
					<li><b>Up to 3 cutters per person for clubs!</b> 3 cutters REQUIRED for individuals.</li>
					<li><b>Time tracking not required!</b></li>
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
				<h2>Everyone's cookie cutters!!</h2>
				<div class="build-grid">
					{#each data.builds as b (b.id)}
						<figure><img src={b.src} alt={b.name} loading="lazy"><figcaption>{b.name}<small>by {b.by}</small></figcaption></figure>
					{/each}
				</div>
			</section>
		{/if}

		<p class="credit">Steps and screenshots from the <a href="https://bakebuild.hackclub.com" target="_blank" rel="noopener">Hack Club BakeBuild</a> guide.</p>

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
	.logo { width: 100%; height: auto; border-radius: var(--radius); border: 3px solid var(--ink); background: var(--white); }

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
	.links { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 18px; }
	.links .btn { border-color: var(--red-deep); background: var(--red-deep); color: var(--white); }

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
