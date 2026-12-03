import { fail } from '@sveltejs/kit';
import { attendanceOpen, isMeetingDay } from '#lib/data.js';
import { hasDb, listAttendance, listMembers, markAttendance } from '#lib/server/db.js';

export async function loadAttendance(meeting) {
	if (!hasDb() || !isMeetingDay(meeting)) return null;
	try {
		const [members, present] = await Promise.all([listMembers(), listAttendance(meeting)]);
		return { meeting, members: members.map(({ id, name }) => ({ id, name })).sort((a, b) => a.name.localeCompare(b.name)), present };
	} catch (e) {
		console.error(e);
		return null;
	}
}

export const attend = (meeting) => async ({ request }) => {
	if (!hasDb() || !attendanceOpen(meeting)) return fail(403, { error: 'Attendance is closed.' });
	const id = Number((await request.formData()).get('member'));
	try {
		const member = (await listMembers()).find((m) => m.id === id);
		if (!member) return fail(400, { error: "Couldn't find you. Ask an exec!" });
		await markAttendance(meeting, id, member.name);
	} catch (e) {
		console.error(e);
		return fail(502, { error: 'Something broke. Try again, or tell an exec!' });
	}
	return { attended: id };
};
