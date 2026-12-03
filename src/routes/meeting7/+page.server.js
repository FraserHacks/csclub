import { hasDb, listProjects } from '#lib/server/db.js';
import { attend, loadAttendance } from '#lib/server/attendance.js';

export async function load() {
	const attendance = await loadAttendance(7);
	if (!hasDb()) return { builds: [], attendance };
	try {
		return { builds: (await listProjects()).filter((p) => p.meeting === 7), attendance };
	} catch (e) {
		console.error(e);
		return { builds: [], attendance };
	}
}

export const actions = { attend: attend(7) };
