import { act, cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { OwnerRequestController } from './OwnerRequestController';
import { SimulationProvider } from './SimulationController';
const renderEngine = () =>
  render(
    <SimulationProvider delay={50}>
      <OwnerRequestController />
    </SimulationProvider>,
  );
describe('Simulation Engine V2 interface', () => {
  beforeEach(() => vi.useFakeTimers({ shouldAdvanceTime: true }));
  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    vi.restoreAllMocks();
  });
  it('classifies, allows override and requires plan approval', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    renderEngine();
    await user.type(
      screen.getByLabelText(/describe the work/i),
      'Redesign the hero',
    );
    await user.click(screen.getByRole('button', { name: 'Classify request' }));
    expect(
      screen.getAllByText('public website redesign', { exact: true }).length,
    ).toBeGreaterThan(0);
    const classification = screen.getByLabelText('Manual classification');
    await user.selectOptions(classification, 'documentation');
    expect(classification).toHaveValue('documentation');
    expect(screen.getByRole('button', { name: 'Approve plan' })).toBeEnabled();
  });
  it('runs locally without network mutation and resets on remount', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    const view = renderEngine();
    await user.type(
      screen.getByLabelText(/describe the work/i),
      'Update documentation',
    );
    await user.click(screen.getByRole('button', { name: 'Classify request' }));
    await user.click(screen.getByRole('button', { name: 'Approve plan' }));
    await act(async () => vi.advanceTimersByTime(500));
    expect(fetchSpy).not.toHaveBeenCalled();
    view.unmount();
    renderEngine();
    expect(screen.queryByText('Update documentation')).not.toBeInTheDocument();
  });
  it('supports keyboard-accessible clarification', async () => {
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    renderEngine();
    await user.type(
      screen.getByLabelText(/describe the work/i),
      'Do something unclear',
    );
    await user.click(screen.getByRole('button', { name: 'Classify request' }));
    expect(
      screen.getByRole('heading', { name: 'Awaiting Owner Clarification' }),
    ).toBeVisible();
    const inputs = screen.getAllByRole('textbox');
    expect(inputs.length).toBeGreaterThan(3);
    await user.tab();
    expect(document.activeElement).not.toBe(document.body);
  });
});
