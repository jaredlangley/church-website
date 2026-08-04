import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { ApprovalControls } from './ApprovalControls';
import { SimulationBadge } from './ConsoleUi';
describe('console prototype UI', () => {
  it('labels simulation clearly', () => {
    render(<SimulationBadge />);
    expect(screen.getByText(/simulated data/i)).toBeInTheDocument();
  });
  it('keeps approval actions local and explicit', async () => {
    render(<ApprovalControls />);
    await userEvent.click(screen.getByRole('button', { name: 'approved' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      /nothing was persisted or sent/i,
    );
  });
});
