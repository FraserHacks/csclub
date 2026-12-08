export const SITE_URL = 'https://cs.fraserhacks.dev';
export const CLASSROOM_CODE = 'huglqpjv';
export const CLASSROOM_URL = 'https://classroom.google.com/c/ODA0NzMyMzIwMzI5?cjc=huglqpjv';
export const INSTAGRAM = 'jfss_cs';

export const SKILLS = ['Never played', 'Casual', 'Pretty good', 'Competitive'];

export const TYPES = {
	hw: { label: 'Hardware', tag: 'tag--hw' },
	sw: { label: 'Software', tag: 'tag--sw' },
	both: { label: 'HW + SW', tag: 'tag--both' }
};

export const meetings = [
	{ n: 1, date: '2026-10-15', title: 'LED heart breadboard', desc: 'Your first circuit, as a speed build. Fastest build wins a $10 Tims card!', href: '/meeting1' },
	{ n: 2, date: '2026-10-22', title: 'Smash Ultimate tourney', desc: 'Double elimination over two Thursdays. $15 to the winner!!', href: '/meeting2' },
	{ n: 3, date: '2026-10-29', title: 'Arduino intro', desc: 'Make LEDs, servos and fans do what you tell them. Never coded? Built robots? Both welcome!', href: '/meeting3' },
	{ n: 4, date: '2026-11-05', title: 'Smash tourney p2', desc: 'Top 16 of the Smash Ultimate tourney. Who makes the finals?', href: '/meeting2' },
	{ n: 5, date: '2026-11-12', title: 'Personal site', desc: 'Build your own website and put it online for free. Bring a laptop!', href: '/meeting4' },
	{ n: 6, date: '2026-11-26', title: 'Smash tourney finals', desc: 'The Smash Ultimate finals. $15 to the winner!!', href: '/meeting2' },
	{ n: 7, date: '2026-12-03', title: 'Sprig', desc: "Build an original game and we'll personally mail you one. You ship, we ship!", href: '/meeting7' },
	{ n: 8, date: '2026-12-10', title: 'Sprig p2', desc: 'Turn the basics into your own game: levels, score, winning and losing. Bring a laptop!', href: '/meeting8', upcoming: true }
];

export const madeDate = (meeting, month) =>
	meetings.find((m) => m.n === meeting)?.date ?? (/^\d{4}-(0[1-9]|1[0-2])$/.test(month) ? `${month}-01` : null);

export const prizes = [
	['prize-tims', 'Tim Hortons gift card'],
	['prize-claude', ''],
	['prize-keycap', ''],
	['prize-certificate', '']
];

export const trinketGroups = [
	{
		title: 'Cute!',
		items: [
			['miffy', 'Miffy', 'keychain'],
			['miffy-bow', 'Bow bunny', 'keychain'],
			['cinnamoroll', 'Cinnamoroll', 'keychain'],
			['cinna-articulated', 'Articulated Cinnamoroll', 'flexi figure'],
			['cinna-buff', 'Buff Cinnamoroll', 'desk buddy'],
			['smiski', 'Smiski', 'clicker keychain'],
			['keroppi', 'Keroppi', 'keychain'],
			['frog-bun', 'Frog bun', 'fidget keychain'],
			['flexi-dragon', 'Flexi dragon', 'articulated']
		]
	},
	{
		title: 'Cool!!',
		items: [
			['butterfly-comb', 'Butterfly comb', 'flip it'],
			['keycap-fidget', 'Keycap fidget', 'real switch inside'],
			['switch-fidget', 'Switch fidget', 'keychain'],
			['toothless', 'Flexi Toothless', 'print in place'],
			['minecraft-frogs', 'Minecraft frogs', 'keychain'],
			['cinna-flexi', 'Flexi Cinnamoroll', 'fidget'],
			['infinity-fidget', 'Infinity clicker', 'fidget', true],
			['crossbow', 'Mini crossbow', 'desk toy', true]
		]
	},
	{
		title: 'Useful!',
		items: [
			['phone-stand', 'Phone stand', 'folds onto your keys'],
			['cable-croc', 'Cable croc', 'eats your cables'],
			['cable-clip', 'Cable clip', 'slide to unlock'],
			['click-clack', 'Click clack', 'wrench fidget', true],
			['button-clicker', 'Button clicker', 'fidget', true]
		]
	}
];

export const defaultMembers = [
	{ name: 'Darsh Gupta', role: 'President', exec: true, github: 'darshg321', projects: ['https://github.com/flyingf15h/bing-bang-dream-adventure', 'https://github.com/darshg321/Icey', 'https://github.com/darshg321/arcadetris', 'https://github.com/darshg321/Ultisense'] },
	{ name: 'Yichen Li', role: 'Vice President', exec: true, github: '', projects: [] },
	{ name: 'Ahmed', role: 'Vice President', exec: true, github: 'aaaaamed', projects: ['https://github.com/aaaaamed/pnake'] },
	{ name: 'Jason Chou', role: 'Vice President', exec: true, github: 'JasonChou0105', projects: ['https://github.com/JasonChou0105/3d_hand_playground'] }
];

const torontoNow = (now) => now.toLocaleString('sv-SE', { timeZone: 'America/Toronto' }).split(' ');

export const isMeetingDay = (n, now = new Date()) => meetings.find((m) => m.n === n)?.date === torontoNow(now)[0];

export function attendanceOpen(n, now = new Date()) {
	const time = torontoNow(now)[1];
	return isMeetingDay(n, now) && time >= '10:56' && time < '12:16';
}
