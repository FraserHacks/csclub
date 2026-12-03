<script>
	import { enhance } from '$app/forms';
	import { attendanceOpen } from '#lib/data.js';

	let { attendance, form } = $props();

	let now = $state(new Date());
	let picking = $state(false);
	let query = $state('');
	let sending = $state(false);
	let me = $state(null);

	const key = $derived(`attended-${attendance.meeting}`);
	const open = $derived(attendanceOpen(attendance.meeting, now));
	const present = $derived(new Set([...attendance.present, ...(form?.attended ? [form.attended] : [])]));
	const shown = $derived(attendance.members.filter((m) => m.name.toLowerCase().includes(query.trim().toLowerCase())));
	const myName = $derived(attendance.members.find((m) => m.id === me)?.name);

	$effect(() => {
		me = Number(localStorage.getItem(key)) || null;
		const t = setInterval(() => (now = new Date()), 15000);
		return () => clearInterval(t);
	});

	const submit = () => {
		sending = true;
		return async ({ result, update }) => {
			if (result.type === 'success' && result.data?.attended) {
				me = result.data.attended;
				localStorage.setItem(key, String(me));
				picking = false;
			}
			await update({ reset: false, invalidateAll: true });
			sending = false;
		};
	};
</script>

{#if open}
	<section class="attend">
		{#if myName && present.has(me)}
			<h2>You're here, {myName.split(' ')[0]}!</h2>
			<p>Attendance marked. <button class="link" onclick={() => { me = null; localStorage.removeItem(key); picking = true; }}>Not you?</button></p>
		{:else if !picking}
			<h2>Attendance</h2>
			<p>Mark yourself here before 12:15!</p>
			<button class="btn" onclick={() => (picking = true)}>I'm here →</button>
		{:else}
			<h2>Who are you?</h2>
			<p>Tap your name. Not on the list? <a href="/join">Join</a> first, then come back.</p>
			<input placeholder="Search your name" bind:value={query} autocomplete="off">
			<form method="POST" action="?/attend" use:enhance={submit}>
				<div class="names">
					{#each shown as m (m.id)}
						<button name="member" value={m.id} disabled={sending || present.has(m.id)} class:here={present.has(m.id)}>{m.name}{#if present.has(m.id)} ✓{/if}</button>
					{:else}
						<p>No one called "{query}".</p>
					{/each}
				</div>
			</form>
		{/if}
		{#if form?.error}<p class="err" role="alert">{form.error}</p>{/if}
	</section>
{/if}

<style>
	.attend { max-width: 1200px; margin: 0 auto 24px; background: var(--white); border: 3px solid var(--red); border-radius: var(--radius); padding: 20px clamp(20px, 3vw, 40px); }
	h2 { font-size: clamp(28px, 3vw, 38px); color: var(--red); margin-bottom: 4px; }
	p { font-size: 18px; line-height: 1.45; color: #3e4650; }
	p a, .link { color: var(--ink); font-weight: 700; }
	.link { font: inherit; font-weight: 700; background: none; border: 0; padding: 0; text-decoration: underline; cursor: pointer; }
	.btn { margin-top: 14px; cursor: pointer; border-color: var(--red-deep); background: var(--red-deep); color: var(--white); }
	input { margin-top: 14px; width: 100%; max-width: 420px; font-family: var(--mono); font-size: 16px; padding: 12px 14px; border-radius: 6px; border: 3px solid var(--ink); }
	.names { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; max-height: 360px; overflow-y: auto; }
	.names button { font-family: var(--display); font-weight: 800; text-transform: uppercase; font-size: 16px; padding: 9px 14px 6px; border-radius: 6px; border: 3px solid var(--ink); background: var(--white); color: var(--ink); cursor: pointer; }
	.names button:hover:not(:disabled) { background: var(--red-deep); color: var(--white); }
	.names button.here { background: var(--cream); color: #8a929b; border-color: #c4c9ce; cursor: default; }
	.err { margin-top: 12px; color: var(--red-deep); font-weight: 700; }
</style>
