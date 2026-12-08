<script>
	import { SITE_URL } from '#lib/data.js';
	import Attendance from '#lib/attendance.svelte';

	const DESCRIPTION = 'Meeting 8: Sprig part 2. Turn the basics into your own original game with levels, score, winning and losing. Every line explained.';
	const IMG = '/assets/meetings/7';
	const EDITOR = 'https://sprig.hackclub.com/editor';
	const DOCS = 'https://github.com/hackclub/sprig/blob/main/docs/docs.md';

	let { data, form } = $props();

	const words = [
		['let score = 0', 'A name that holds a value. const if it never changes.'],
		['a === b', 'Is a the same as b? (One = sets a value.)'],
		['if (...) { }', 'Runs the inside only when ( ) is true.'],
		['() => { }', 'Steps to run later, like on a key press.'],
		['[a, b, c]', 'A list. list[0] is the first item.'],
		['for (const e of list) { }', 'Runs the inside once per item.']
	];

	const steps = [
		{
			id: 'plan',
			title: 'Plan it',
			about: 'Fill in the blanks before you code:',
			steps: [
				'My player is a ___. They win by ___. They lose when ___.',
				"The twist nobody else has: ___. (Gravity? Ice? You're the enemy?)",
				'Aim for 1+ minute of play, like 10 short levels.'
			],
			code: [],
			links: [["Last week's guide", '/meeting7']]
		},
		{
			id: 'levels',
			title: 'Levels',
			about: 'Put your maps in a list and load the next one when the player reaches the goal.',
			steps: [],
			code: [
				{
					code: `const goal = "g" // add it to setLegend too

let level = 0 // which level you're on, starting at the first

// a list of all your levels
const levels = [
  map\`...\`,
  map\`...\`,
]

setMap(levels[level]) // load the level you're on`,
					notes: ['Copy a `map` line to add a level. Click it to draw.']
				},
				{
					code: `// runs after every key press
afterInput(() => {
  // is the player standing on the goal?
  if (tilesWith(player, goal).length > 0) {
    level += 1 // go to the next level

    if (level < levels.length) {
      setMap(levels[level]) // there's another level, load it
    } else {
      // no levels left, the player won
      addText("You win!", { y: 4, color: color\`3\` })
    }
  }
})`,
					notes: []
				}
			],
			links: []
		},
		{
			id: 'lose',
			title: 'Win and lose',
			about: 'When a bullet or enemy touches the player, freeze the game and let them restart with K.',
			steps: [],
			code: [
				{
					code: `let gameOver = false // the game isn't over yet

// checks if the player got hit
function checkHit() {
  // is the player on the same square as a bullet or an enemy?
  if (tilesWith(player, bullet).length > 0 || tilesWith(player, enemy).length > 0) {
    gameOver = true // turn the game over switch on
    addText("Game over", { y: 4, color: color\`3\` })
    addText("K to restart", { y: 6, color: color\`3\` })
  }
}

// check after every move
afterInput(() => {
  checkHit()
})`,
					notes: ['`||` means "or".']
				},
				{
					code: `onInput("w", () => {
  if (gameOver) return // game over? stop here, don't move
  getFirst(player).y -= 1 // move the player up one square
})`,
					notes: ['Add the `if (gameOver) return` line to all your movement keys.']
				},
				{
					code: `onInput("k", () => {
  // only restart if the game is over
  if (gameOver) {
    gameOver = false // turn the switch back off
    clearText() // wipe "Game over" off the screen
    setMap(levels[level]) // reload the level, which also clears the bullets
  }
})`,
					notes: []
				}
			],
			links: []
		},
		{
			id: 'score',
			title: 'Score',
			about: 'Coins disappear when stepped on and add 1 to the score.',
			steps: [],
			code: [
				{
					code: `const coin = "c" // add it to setLegend too
let score = 0 // how many coins you have

afterInput(() => {
  const p = getFirst(player) // the player

  // look at everything on the player's square for a coin
  const c = getTile(p.x, p.y).find((s) => s.type === coin)

  // found one?
  if (c) {
    c.remove() // take the coin off the map
    score += 1 // add 1 to the score
    clearText() // wipe the old score
    addText("Score: " + score, { x: 1, y: 1, color: color\`3\` }) // show the new one
  }
})`,
					notes: []
				}
			],
			links: []
		},
		{
			id: 'move',
			title: 'Make it move',
			about: 'setInterval runs a function over and over on a timer. Use it for bullets and enemies.',
			steps: [],
			code: [
				{
					code: `function tick() {
  if (gameOver) return // game over? freeze everything

  // do this for every bullet
  for (const b of getAll(bullet)) {
    if (b.x === 0) {
      b.remove() // at the left edge, delete it
    } else {
      b.x -= 1 // otherwise move it one square left
    }
  }

  checkHit() // did a bullet fly into the player?
}

setInterval(tick, 250) // run tick every 250 milliseconds`,
					notes: [
						'Smaller number = faster.',
						'Add `if (gameOver) return` to your shooting code from last week too.'
					]
				},
				{
					code: `function chase() {
  if (gameOver) return // game over? freeze everything
  const p = getFirst(player) // the player

  // every enemy takes one step towards the player
  for (const e of getAll(enemy)) {
    if (e.x < p.x) e.x += 1 // player is to the right, go right
    else if (e.x > p.x) e.x -= 1 // player is to the left, go left
    else if (e.y < p.y) e.y += 1 // player is below, go down
    else if (e.y > p.y) e.y -= 1 // player is above, go up
  }

  checkHit() // did an enemy catch the player?
}

setInterval(chase, 800) // run chase every 800 milliseconds`,
					notes: ['Take `enemy` out of `setSolids`, or it can never touch the player.']
				}
			],
			links: []
		},
		{
			id: 'polish',
			title: 'Polish',
			about: 'Sound and a background make it feel finished.',
			steps: [],
			code: [
				{
					code: `const coinSound = tune\`...\` // click tune to draw your notes
playTune(coinSound) // play it once, e.g. inside the coin if

const music = tune\`...\`
playTune(music, Infinity) // play it forever

const floor = "f" // add it to setLegend too
setBackground(floor) // fill every square with floor`,
					notes: []
				}
			],
			links: [['Sprig docs', DOCS]]
		},
		{
			id: 'fix',
			title: 'When it breaks',
			about: '',
			steps: [
				'Red error? Check that line and the one above it.',
				'Every ( { [ and ` needs a matching ) } ] `.',
				'Player and player are different names.',
				'Walking through walls? Both need to be in setSolids.',
				'console.log(score) prints a value under the editor.',
				'Still stuck? Ask an exec.'
			],
			code: [],
			links: []
		},
		{
			id: 'ship',
			title: 'Ship it',
			about: 'Download your game, then follow last week\'s steps to get it in the gallery and a Sprig in the mail.',
			steps: [],
			code: [],
			links: [
				['How to ship', '/meeting7#steps'],
				['Add it to the site', '/submit?meeting=8']
			]
		}
	];

	const challenges = [
		['Easy', 'Lives', 'Survive 3 hits instead of 1.'],
		['Easy', 'Locked door', 'The goal only opens once every coin is collected.'],
		['Medium', 'Walls stop bullets', 'Bullets disappear when they hit a wall.'],
		['Medium', 'Countdown', 'Beat the level before time runs out.'],
		['Hard', 'Fight back', 'Press I to shoot back at a boss that takes 3 hits.'],
		['Boss', 'Ship it', 'Get your game into the gallery and a Sprig in the mail.']
	];

	const inline = (s) => s.split('`');

	const KEYWORDS = new Set(['const', 'let', 'if', 'else', 'for', 'of', 'return', 'function']);
	const ATOMS = new Set(['true', 'false', 'null', 'undefined']);
	const TOKEN = /(\/\/.*)|\b(bitmap|map|tune|color)`[^`]*`|("[^"]*"|'[^']*')|(\b\d+\b)|([A-Za-z_$][\w$]*)|(\s+|.)/g;

	function highlight(line) {
		const out = [];
		let prev = '';
		for (const m of line.matchAll(TOKEN)) {
			const [text, comment, widget, str, num, word] = m;
			let cls = '';
			if (comment) cls = 'comment';
			else if (widget) cls = 'widget';
			else if (str) cls = 'string';
			else if (num) cls = 'number';
			else if (word) {
				if (KEYWORDS.has(word)) cls = 'keyword';
				else if (ATOMS.has(word)) cls = 'atom';
				else if (['const', 'let', 'function'].includes(prev)) cls = 'def';
				else if (/^\s*:/.test(line.slice(m.index + text.length))) cls = 'prop';
			}
			out.push([cls, widget ?? text]);
			if (text.trim()) prev = text;
		}
		return out;
	}
</script>

<svelte:head>
	<title>Meeting 8: Sprig part 2 | Fraser Comp Sci Club</title>
	<meta name="description" content={DESCRIPTION}>
	<link rel="canonical" href="{SITE_URL}/meeting8">
	<meta property="og:title" content="Meeting 8: Sprig part 2 | Fraser Comp Sci Club">
	<meta property="og:description" content={DESCRIPTION}>
	<meta property="og:url" content="{SITE_URL}/meeting8">
	<meta property="og:image" content="{SITE_URL}/assets/og.png">
	<link rel="preconnect" href="https://fonts.googleapis.com">
	<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fira+Mono&family=Inter:wght@400;600;700&display=swap">
</svelte:head>

<div class="sprig">
	<nav class="bar">
		<a class="brand" href="/#meetings"><img src="/assets/logo_small.webp" alt="Fraser Comp Sci Club" width="28" height="28">Meeting 08</a>
		<ul>
			<li><a href="#steps">Steps</a></li>
			<li><a href="#challenges">Challenges</a></li>
			<li><a href={EDITOR} target="_blank" rel="noopener">Editor</a></li>
		</ul>
	</nav>

	<main class="copy">
		<h1>Make it yours!!</h1>
		<div class="split">
			<div class="intro">
				<p><b>Thu Dec 10 · 11:05 AM · Rm 183.</b> Open meeting, no sign up needed.</p>
				<p>Turn last week's basics into your own original game. <b>Bring a laptop.</b></p>
			</div>
			<div class="join">
				<p>Pick up where you left off last week.</p>
				<a class="sbtn accent" href={EDITOR} target="_blank" rel="noopener">Open the editor</a>
			</div>
		</div>

		{#if data.attendance}<Attendance attendance={data.attendance} {form} />{/if}

		<section class="split">
			<div>
				<h2>Before Thursday</h2>
				<ul>
					<li>Have last week's game ready (<a href={EDITOR} target="_blank" rel="noopener">Sprig login</a>, link or .js file).</li>
					<li>Missed it? Do <a href="/meeting7">part 1</a> first.</li>
				</ul>
			</div>
			<img class="console" src="{IMG}/sprig.webp" alt="Sprig console" width="800" height="602">
		</section>

		<section>
			<h2>Code words</h2>
			<p>The code below uses last week's names: player, wall, enemy, bullet. Swap in yours.</p>
			<div class="words">
				{#each words as [code, what]}
					<code class="cm-inline">{#each highlight(code) as [cls, t]}{#if cls}<span class={cls}>{t}</span>{:else}{t}{/if}{/each}</code><span>{what}</span>
				{/each}
			</div>
		</section>

		<section id="steps">
			<h2>Steps</h2>
			<nav class="chips">
				{#each steps as s, i (s.id)}
					<a href="#{s.id}">{i + 1}. {s.title}</a>
				{/each}
			</nav>
		</section>

		{#each steps as step, i (step.id)}
			<section class="step" id={step.id}>
				<h2>{i + 1}. {step.title}</h2>
				{#if step.about}<p>{step.about}</p>{/if}
				{#if step.steps.length}
					<ol>
						{#each step.steps as s}<li>{s}</li>{/each}
					</ol>
				{/if}
				{#if step.links.length}
					<div class="links">
						{#each step.links as [label, href]}<a class="sbtn" {href} target={href.startsWith('/') ? undefined : '_blank'} rel="noopener">{label}</a>{/each}
					</div>
				{/if}
				{#each step.code as c}
					<div class="walk">
						<div class="cm">{#each c.code.split('\n') as line, n}<span class="ln">{n + 1}</span><code>{#each highlight(line) as [cls, t]}{#if cls}<span class={cls}>{t}</span>{:else}{t}{/if}{/each}</code>{/each}</div>
						{#if c.notes.length}<ul>
							{#each c.notes as n}<li>{#each inline(n) as part, i}{#if i % 2}<code>{part}</code>{:else}{part}{/if}{/each}</li>{/each}
						</ul>{/if}
					</div>
				{/each}
			</section>
		{/each}

		<section id="challenges">
			<h2>Challenges</h2>
			<p>Done early? Make it better. Show an exec when yours works!</p>
			<div class="games">
				{#each challenges as [tier, title, text]}
					<div class="game">
						<span class="badge badge--{tier.toLowerCase()}">{tier}</span>
						<h3>{title}</h3>
						<p>{text}</p>
					</div>
				{/each}
			</div>
		</section>

		{#if data.builds.length}
			<section>
				<h2>Everyone's games!!</h2>
				<div class="games">
					{#each data.builds as b (b.id)}
						<figure class="game"><img src={b.src} alt={b.name} loading="lazy"><h3>{b.name}</h3><p class="author">by {b.by}</p></figure>
					{/each}
				</div>
			</section>
		{/if}

		<p class="credit">Code uses the <a href={DOCS} target="_blank" rel="noopener">Sprig toolkit</a> by <a href="https://sprig.hackclub.com" target="_blank" rel="noopener">Hack Club</a>.</p>

		<a class="sbtn back" href="/#meetings">← All meetings</a>
	</main>
</div>

<style>
	.sprig { --accent: #078969; --accent-dark: #136853; --muted-on-accent: #8fcabb; --btn: #434343; --btn-dark: #2e2e2e; min-height: 100vh; background: #fafed7; color: #000; font-family: 'Inter', system-ui, sans-serif; font-size: 16px; line-height: 1.5; }
	.sprig a { color: var(--accent); text-decoration: none; }
	.sprig a:hover { color: var(--accent-dark); }
	.sprig h1, .sprig h2, .sprig h3 { text-transform: none; letter-spacing: 0; line-height: 1.2; font-weight: 700; }

	.bar { position: sticky; top: 0; z-index: 10; display: flex; justify-content: space-between; align-items: center; height: 48px; padding: 0 8px; background: var(--accent); }
	.bar a, .bar a:hover { display: flex; align-items: center; gap: 8px; height: 48px; padding: 0 16px; color: #fff; }
	.bar a:hover { background: var(--accent-dark); }
	.brand { font-weight: 700; }
	.bar ul { display: flex; margin: 0; padding: 0; list-style: none; }

	.copy { max-width: 900px; margin: 40px auto; padding: 10px; }
	h1 { font-size: 2.5rem; margin-bottom: 12px; }
	h2 { font-size: 1.6rem; margin-bottom: 10px; }
	section { padding-top: 40px; scroll-margin-top: 56px; }
	.copy ul, .copy ol { margin: 10px 0 0; padding-left: 22px; display: grid; gap: 6px; }
	.split { display: flex; gap: 40px; align-items: start; }
	.split > :first-child { flex: 2; display: grid; gap: 10px; }
	.join { flex: 1; display: grid; gap: 16px; justify-items: start; }
	.console { flex: 1; min-width: 0; width: 100%; max-width: 260px; height: auto; }

	.sbtn, .sprig a.sbtn { display: inline-flex; align-items: center; gap: 6px; padding: 10px 14px; background: var(--btn); color: #fff; font-size: 0.9rem; line-height: 1.2; }
	.sbtn:hover, .sprig a.sbtn:hover { background: var(--btn-dark); color: #fff; }
	.sbtn.accent, .sprig a.sbtn.accent { background: var(--accent); }
	.sbtn.accent:hover, .sprig a.sbtn.accent:hover { background: var(--accent-dark); }
	.links { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; }

	.chips { display: flex; flex-wrap: wrap; gap: 8px; }
	.chips a, .chips a:hover { padding: 4px 8px; background: var(--btn); color: #fff; }
	.chips a:hover { background: #363636; text-decoration: underline; }

	.words { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 8px 16px; align-items: center; margin-top: 16px; }
	.words code { justify-self: start; padding: 4px 8px; border: 1px solid #ddd; }

	.walk { display: grid; gap: 12px; margin-top: 20px; }
	.walk ul { margin: 0; }
	.walk ul code { font-family: 'Fira Mono', var(--mono); font-size: 0.9em; }

	.cm, .cm-inline { font-family: 'Fira Mono', var(--mono); font-size: 14px; line-height: 1.5; background: #fff; color: #000; white-space: pre-wrap; overflow-wrap: anywhere; }
	.cm { display: grid; grid-template-columns: auto minmax(0, 1fr); align-content: start; border: 1px solid #ddd; }
	.cm .ln { padding: 0 6px 0 10px; min-width: 20px; text-align: right; background: #f5f5f5; color: #6c6c6c; border-right: 1px solid #ddd; }
	.cm code { min-height: 1.5em; padding: 0 12px 0 8px; }
	.cm .ln:first-of-type, .cm .ln:first-of-type + code { padding-top: 8px; }
	.cm .ln:last-of-type, .cm code:last-child { padding-bottom: 8px; }
	.keyword { color: #708; }
	.atom { color: #219; }
	.number { color: #164; }
	.string { color: #a11; }
	.def { color: #00f; }
	.prop { color: #00c; }
	.comment { color: #940; }
	.widget { padding: 2px 4px; background: var(--accent); color: #fff; }

	.games { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 14px; margin-top: 20px; }
	.game { position: relative; margin: 0; padding: 12px; background: var(--accent); color: #fff; }
	.game:hover { background: var(--accent-dark); }
	.game h3 { margin: 10px 0 0; font-size: 1.2rem; }
	.game p { color: var(--muted-on-accent); margin-top: 2px; font-size: 0.9rem; }
	.game img { width: 100%; aspect-ratio: 1; object-fit: contain; background: #fff; image-rendering: pixelated; }
	.badge { display: inline-block; padding: 4px 10px; font-weight: 700; font-size: 0.85rem; box-shadow: 0 2px 4px 0 #00000037; background: #fcc419; color: #000; }
	.badge--medium { background: #339af0; color: #fff; }
	.badge--hard { background: #e03131; color: #fff; }
	.badge--boss { background: #000; color: #fff; }

	.credit { margin-top: 40px; font-size: 0.9rem; color: #5b5b5b; }
	.back { margin-top: 20px; }

	@media (max-width: 700px) {
		.split { display: grid; grid-template-columns: minmax(0, 1fr); gap: 16px; }
		.words { grid-template-columns: minmax(0, 1fr); gap: 4px; }
		.words span { margin-bottom: 8px; }
		.bar ul li:not(:first-child) { display: none; }
	}
</style>
