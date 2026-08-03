import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ContactPage from './(public)/contact/page';
import VisitPage from './(public)/plan-your-visit/page';
import sitemap from './sitemap';

describe('public website pages', () => {
  it('shows the approved contact message without a form', () => {
    const { container } = render(<ContactPage />);
    expect(
      screen.getByText('Online contact form coming soon.'),
    ).toBeInTheDocument();
    expect(container.querySelector('form')).not.toBeInTheDocument();
  });
  it('includes every approved visit topic', () => {
    render(<VisitPage />);
    for (const heading of [
      'What to expect',
      'Parking',
      'Children',
      'Dress code',
      'First visit information',
    ])
      expect(
        screen.getByRole('heading', { name: heading }),
      ).toBeInTheDocument();
  });
  it('publishes sitemap entries for amended routes', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain('https://church.example/plan-your-visit');
    expect(urls).toContain('https://church.example/sermons');
    expect(urls).toContain('https://church.example/sermons/a-message-of-hope');
  });
});
