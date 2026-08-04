import { describe, expect, it } from 'vitest';
import {
  classifyRequest,
  classificationForCategory,
  employeesFor,
  engineReducer,
  initialEngineState,
  planFor,
  requestCategories,
  workflowFor,
  type RequestCategory,
} from '.';
const samples: Record<RequestCategory, string> = {
  public_website_redesign: 'Redesign the hero typography',
  content_update: 'Content update for service time',
  new_public_feature: 'Add a new public visitor feature',
  bug_fix: 'Fix broken mobile menu bug',
  accessibility_improvement: 'Improve WCAG keyboard focus',
  performance_improvement: 'Improve performance and bundle speed',
  security_change: 'Review security permissions',
  authentication_change: 'Change login password authentication',
  database_change: 'Add database schema table',
  administration_feature: 'Add admin manage members screen',
  course_learning_feature: 'Add course lesson progress',
  infrastructure_deployment: 'Plan Vercel deployment infrastructure',
  documentation: 'Update documentation README',
  unknown_mixed: 'Help with something unclear',
};
describe('request classifier', () => {
  for (const category of requestCategories)
    it(`classifies ${category}`, () =>
      expect(classifyRequest(samples[category]).category).toBe(category));
  it('supports manual classification metadata', () =>
    expect(classificationForCategory('database_change')).toMatchObject({
      sensitive: true,
      approvalLevel: 'Gate 2',
    }));
});
describe('routing and plans', () => {
  it('routes public redesign specialists and leaves others unassigned', () => {
    const assigned = employeesFor('public_website_redesign');
    expect(assigned).toContain('employee-chief-creative-director');
    expect(assigned).toContain('employee-accessibility-specialist');
    expect(assigned).not.toContain('employee-identity-engineer');
  });
  it('routes the complete authentication team', () =>
    expect(employeesFor('authentication_change')).toEqual(
      expect.arrayContaining([
        'employee-identity-engineer',
        'employee-database-engineer',
        'employee-supabase-engineer',
        'employee-security-engineer',
        'employee-privacy-engineer',
      ]),
    ));
  it('varies workflow and plan by category', () => {
    expect(workflowFor('bug_fix')).not.toEqual(workflowFor('content_update'));
    expect(
      planFor('accessibility_improvement', 'Improve focus', []).plannedTests,
    ).toContain('Reduced motion');
  });
});
describe('simulation state machine', () => {
  const submit = (request: string) =>
    engineReducer(initialEngineState, { type: 'submit', request });
  it('requires clarification for unknown work then reclassifies', () => {
    const state = submit(samples.unknown_mixed);
    expect(state.status).toBe('awaiting_clarification');
    const next = engineReducer(state, {
      type: 'clarify',
      answers: ['Docs', 'Public', 'Planning'],
      category: 'documentation',
    });
    expect(next.status).toBe('awaiting_plan_approval');
    expect(next.classification?.category).toBe('documentation');
  });
  it('requires sensitive Gate 2 and blocks real completion', () => {
    let state = submit(samples.authentication_change);
    expect(state.classification?.approvalLevel).toBe('Gate 2');
    state = engineReducer(state, { type: 'approve_plan' });
    for (let i = 0; i < 20 && state.status === 'running'; i++)
      state = engineReducer(state, { type: 'advance' });
    expect(state.status).toBe('blocked');
    expect(state.messages.at(-1)?.text).toContain('real execution blocked');
  });
  it('pauses resumes cancels and prevents duplicate submissions', () => {
    let state = engineReducer(submit(samples.documentation), {
      type: 'approve_plan',
    });
    const request = state.request;
    state = engineReducer(state, { type: 'submit', request: 'Duplicate' });
    expect(state.request).toBe(request);
    state = engineReducer(state, { type: 'pause' });
    expect(state.status).toBe('paused');
    state = engineReducer(state, { type: 'resume' });
    expect(state.status).toBe('running');
    state = engineReducer(state, { type: 'cancel' });
    expect(state.status).toBe('cancelled');
  });
  it('repairs a simulated failure then passes rerun', () => {
    let state = engineReducer(submit(samples.bug_fix), {
      type: 'approve_plan',
    });
    state = engineReducer(state, { type: 'fail_test' });
    expect(state).toMatchObject({
      status: 'repairing',
      repairAttempts: 1,
      testState: 'failed',
    });
    state = engineReducer(state, { type: 'advance' });
    expect(state).toMatchObject({ status: 'running', testState: 'passed' });
  });
  it('blocks at the third failed repair', () => {
    let state = engineReducer(submit(samples.bug_fix), {
      type: 'approve_plan',
    });
    for (let i = 0; i < 3; i++) {
      state = engineReducer(state, { type: 'fail_test' });
      if (i < 2) state = { ...state, status: 'running' };
    }
    expect(state).toMatchObject({
      status: 'blocked',
      repairAttempts: 3,
      testState: 'blocked',
    });
  });
  it('creates View Changes and revision routing', () => {
    let state = engineReducer(submit(samples.public_website_redesign), {
      type: 'approve_plan',
    });
    for (let i = 0; i < 20 && state.status === 'running'; i++)
      state = engineReducer(state, { type: 'advance' });
    expect(state.status).toBe('ready');
    expect(state.viewChange).toMatchObject({
      revision: 1,
      approvalState: 'pending',
    });
    state = engineReducer(state, {
      type: 'request_changes',
      instruction: 'Improve mobile',
    });
    expect(state.status).toBe('running');
    expect(state.viewChange?.approvalState).toBe('changes_requested');
    expect(state.messages.at(-1)?.text).toContain('Only affected specialists');
  });
  it('resets all ephemeral state', () => {
    const state = engineReducer(submit(samples.documentation), {
      type: 'reset',
    });
    expect(state).toEqual(initialEngineState);
  });
});
