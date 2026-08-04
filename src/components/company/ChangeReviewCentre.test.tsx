import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { companyRepository } from '@/modules/company';
import { ChangeCards, ChangeDetailReview } from './ChangeReviewCentre';
import { PremiumChangeDetail } from './PremiumChangeDetail';
const change = companyRepository.getChange('home-premium-redesign')!;
describe('change review centre', () => {
  beforeEach(() => {
    HTMLDialogElement.prototype.showModal = vi.fn(function (
      this: HTMLDialogElement,
    ) {
      this.setAttribute('open', '');
    });
    HTMLDialogElement.prototype.close = vi.fn(function (
      this: HTMLDialogElement,
    ) {
      this.removeAttribute('open');
    });
  });
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });
  it('shows exactly the three latest changes', () => {
    render(<ChangeCards changes={companyRepository.getLatestChanges(100)} />);
    expect(screen.getAllByRole('link', { name: 'View Changes' })).toHaveLength(
      3,
    );
    expect(
      screen.queryByText('Authentication implementation pause'),
    ).not.toBeInTheDocument();
  });
  it('shows the exact empty state', () => {
    render(<ChangeCards changes={[]} />);
    expect(
      screen.getByText('Website is up to date', { exact: true }),
    ).toBeInTheDocument();
  });
  it('renders detailed evidence', () => {
    render(<ChangeDetailReview change={change} />);
    expect(screen.getByText(change.businessObjective)).toBeVisible();
    expect(
      screen.getByRole('heading', { name: 'Created, modified and deleted' }),
    ).toBeVisible();
    expect(
      screen.getByRole('heading', {
        name: 'Security, accessibility & performance',
      }),
    ).toBeVisible();
  });
  it('supports desktop tablet mobile and an accessible dialog', async () => {
    const user = userEvent.setup();
    render(<ChangeDetailReview change={change} />);
    for (const name of ['desktop', 'tablet', 'mobile']) {
      const button = screen.getByRole('button', { name });
      await user.click(button);
      expect(button).toHaveAttribute('aria-pressed', 'true');
    }
    await user.click(
      screen.getByRole('button', { name: 'Full Screen Preview' }),
    );
    expect(screen.getByRole('dialog')).toHaveAttribute('open');
    expect(screen.getByRole('button', { name: 'Close preview' })).toHaveFocus();
  });
  it('chat creates only local simulated state and request changes', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();
    render(<ChangeDetailReview change={change} />);
    await user.type(
      screen.getByLabelText('Revision instruction'),
      'Make the heading larger',
    );
    await user.click(
      screen.getByRole('button', { name: 'Send simulated instruction' }),
    );
    expect(screen.getByRole('status')).toHaveTextContent(
      'no files were edited',
    );
    expect(screen.getAllByText('changes requested').length).toBeGreaterThan(0);
    expect(fetchSpy).not.toHaveBeenCalled();
  });
  it('approval never publishes and publish remains separate', async () => {
    const user = userEvent.setup();
    render(<ChangeDetailReview change={change} />);
    await user.click(screen.getByRole('button', { name: 'Approve Changes' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      'Publishing requires a separate approval',
    );
    expect(
      screen.getByRole('button', { name: 'Publish Approval' }),
    ).toBeDisabled();
    expect(
      screen.queryByText('published', { exact: true }),
    ).not.toBeInTheDocument();
  });
  it('resets local decisions when remounted', async () => {
    const user = userEvent.setup();
    const view = render(<ChangeDetailReview change={change} />);
    await user.click(screen.getByRole('button', { name: 'Request Changes' }));
    expect(screen.getAllByText('changes requested').length).toBeGreaterThan(0);
    view.unmount();
    render(<ChangeDetailReview change={change} />);
    expect(
      screen.queryByText('changes requested', { exact: true }),
    ).not.toBeInTheDocument();
  });
});

describe('premium change detail v2', () => {
  afterEach(cleanup);
  it('presents the professional review sections', () => {
    render(<PremiumChangeDetail change={change} />);
    for (const heading of [
      'Feature Summary',
      'Executive Summary',
      'Website Preview',
      'Before & after',
      'Delivery surface',
      'Employee Conversations',
      'From request to review',
      'Test Results',
      'Risks',
      'Owner Chat',
      'Owner Decision',
    ])
      expect(
        screen.getAllByText(heading, { exact: true }).length,
      ).toBeGreaterThan(0);
  });
  it('toggles visual comparison and adjusts the slider', async () => {
    const user = userEvent.setup();
    render(<PremiumChangeDetail change={change} />);
    const side = screen.getByRole('button', { name: 'Side by side' });
    await user.click(side);
    expect(side).toHaveAttribute('aria-pressed', 'true');
    await user.click(screen.getByRole('button', { name: 'Slider' }));
    const slider = screen.getByRole('slider', {
      name: 'Before and after comparison',
    });
    fireEvent.change(slider, { target: { value: '70' } });
    expect(slider).toHaveValue('70');
    expect(screen.getByText('Simulated visual comparison.')).toBeVisible();
  });
  it('expands file and timeline evidence without raw diffs', async () => {
    const user = userEvent.setup();
    render(<PremiumChangeDetail change={change} />);
    const details = screen.getAllByText('Simulated presentation update.');
    await user.click(details[0]!.closest('summary')!);
    expect(
      screen.getAllByText(
        /human-readable prototype summary replaces a raw Git diff/i,
      ).length,
    ).toBeGreaterThan(0);
    const timeline = screen.getByText('CEO acceptance');
    await user.click(timeline.closest('summary')!);
    expect(screen.getAllByText('Evidence recorded').length).toBeGreaterThan(0);
  });
  it('propagates a chat revision through local review state only', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const user = userEvent.setup();
    render(<PremiumChangeDetail change={change} />);
    await user.type(
      screen.getByLabelText('Revision instruction'),
      'Improve mobile.',
    );
    await user.click(
      screen.getByRole('button', { name: 'Create simulated revision' }),
    );
    expect(screen.getByRole('status')).toHaveTextContent('Changes Requested');
    expect(screen.getByText(/Revision 1 created/)).toBeVisible();
    expect(screen.getByText(/Revision 1: Improve mobile/)).toBeVisible();
    expect(fetchSpy).not.toHaveBeenCalled();
    fetchSpy.mockRestore();
  });
  it('keeps publish disabled after review approval', async () => {
    const user = userEvent.setup();
    render(<PremiumChangeDetail change={change} />);
    await user.click(screen.getByRole('button', { name: 'Approve Changes' }));
    expect(screen.getByRole('status')).toHaveTextContent(/Changes approved/);
    expect(screen.getByRole('status')).toHaveTextContent(
      /Publishing requires separate Owner approval/,
    );
    expect(screen.getByRole('button', { name: 'Publish' })).toBeDisabled();
  });
});
