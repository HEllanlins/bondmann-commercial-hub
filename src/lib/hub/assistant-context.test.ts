import { describe, expect, it } from 'vitest';
import { splitVisitSchedule } from './assistant-context';

describe('Próxima visita do assistente', () => {
  it('separa visitas vencidas das próximas e ignora canceladas', () => {
    const schedule = splitVisitSchedule([
      { id: 'vencida', scheduled_for: '2026-11-10T09:00:00Z', status: 'agendada' },
      { id: 'mais-tarde', scheduled_for: '2026-12-05T11:00:00Z', status: 'agendada' },
      { id: 'proxima', scheduled_for: '2026-12-04T09:00:00Z', status: 'agendada' },
      { id: 'cancelada', scheduled_for: '2026-12-03T08:00:00Z', status: 'cancelada' },
    ], '2026-12-03T01:00:00Z');
    expect(schedule.upcoming.map(visit => visit.id)).toEqual(['proxima', 'mais-tarde']);
    expect(schedule.overdue.map(visit => visit.id)).toEqual(['vencida']);
  });
  it('não oferece uma visita vencida quando não existe próxima visita', () => {
    const schedule = splitVisitSchedule([{ scheduled_for: '2026-11-10T09:00:00Z', status: 'agendada' }], '2026-12-03T01:00:00Z');
    expect(schedule.upcoming).toHaveLength(0);
    expect(schedule.overdue).toHaveLength(1);
  });
});