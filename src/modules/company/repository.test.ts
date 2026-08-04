import { describe, expect, it } from 'vitest';
import { companyRepository } from './repository';

describe('company static repository', () => {
  it('provides every employee with every simulated conversation kind', () => {
    for (const employee of companyRepository.getEmployees()) {
      const feed = companyRepository.getEmployeeConversations(employee.id);
      expect(new Set(feed.map((item) => item.kind))).toEqual(
        new Set([
          'message_received',
          'message_sent',
          'handoff',
          'decision',
          'review_comment',
        ]),
      );
      expect(feed.every((item) => item.simulated)).toBe(true);
    }
  });
  it('provides every task with the complete chronological workflow', () => {
    const expected = [
      'CEO acceptance',
      'Delivery planning',
      'Architecture review',
      'Engineering',
      'QA',
      'Security review',
      'Final approval',
    ];
    for (const task of companyRepository.getTasks()) {
      expect(task.timeline.map((event) => event.stage)).toEqual(expected);
      expect(task.timeline.map((event) => event.timestamp)).toEqual(
        [...task.timeline.map((event) => event.timestamp)].sort(),
      );
    }
  });
  it('provides all company memory categories', () => {
    expect(
      Object.values(companyRepository.getMemory()).every(
        (items) => items.length > 0,
      ),
    ).toBe(true);
  });
  it('returns only the three latest changes in descending order', () => {
    const changes = companyRepository.getLatestChanges();
    expect(changes).toHaveLength(3);
    expect(changes.map((change) => change.id)).toEqual([
      'home-premium-redesign',
      'local-orchestration-controller',
      'company-console-stage-a',
    ]);
  });
});
