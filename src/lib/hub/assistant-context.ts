type ScheduledVisit = { scheduled_for: string | null; status: string | null };

export function splitVisitSchedule<T extends ScheduledVisit>(visits: T[], now: string) {
  const current = new Date(now).getTime();
  const scheduled = visits.filter(visit => visit.status === 'agendada' && visit.scheduled_for && Number.isFinite(new Date(visit.scheduled_for).getTime()));
  const upcoming = scheduled.filter(visit => new Date(visit.scheduled_for ?? '').getTime() >= current).sort((a, b) => new Date(a.scheduled_for ?? '').getTime() - new Date(b.scheduled_for ?? '').getTime());
  const overdue = scheduled.filter(visit => new Date(visit.scheduled_for ?? '').getTime() < current);
  return { upcoming, overdue };
}