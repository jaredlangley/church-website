import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
vi.mock('../actions/register', () => ({ register: vi.fn() }));
vi.mock('../actions/login', () => ({ login: vi.fn() }));
vi.mock('../actions/request-password-reset', () => ({
  requestPasswordReset: vi.fn(),
}));
vi.mock('../actions/resend-verification', () => ({
  resendVerification: vi.fn(),
}));
vi.mock('../actions/update-password', () => ({ updatePassword: vi.fn() }));
vi.mock('../actions/update-profile', () => ({ updateProfile: vi.fn() }));
import { ProfileForm, RegistrationForm } from './AuthForms';
describe('identity forms', () => {
  it('registration contains only the five approved visible fields', () => {
    render(<RegistrationForm />);
    expect(document.querySelectorAll('input')).toHaveLength(5);
    expect(screen.queryByLabelText(/display name/i)).not.toBeInTheDocument();
    expect(screen.queryByLabelText(/phone/i)).not.toBeInTheDocument();
  });
  it('phone is optional and profile-only', () => {
    render(
      <ProfileForm
        profile={{
          id: 'user',
          firstName: 'John',
          lastName: 'Smith',
          displayName: 'John Smith',
          phone: null,
          roles: ['member'],
        }}
      />,
    );
    expect(screen.getByLabelText('Phone number (optional)')).not.toBeRequired();
    expect(screen.getByLabelText('Display name')).toHaveValue('John Smith');
  });
});
