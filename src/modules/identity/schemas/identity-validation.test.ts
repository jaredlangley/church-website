import { describe, expect, it } from 'vitest';
import { validateProfile, validateRegistration } from './identity-validation';
const form = (values: Record<string, string>) => {
  const data = new FormData();
  Object.entries(values).forEach(([key, item]) => data.set(key, item));
  return data;
};
describe('identity validation', () => {
  it('normalizes approved registration fields', () => {
    expect(
      validateRegistration(
        form({
          firstName: ' John ',
          lastName: ' Smith ',
          email: ' JOHN@EXAMPLE.COM ',
          password: 'a secure password',
          confirmPassword: 'a secure password',
        }),
      ),
    ).toEqual({
      success: true,
      data: {
        firstName: 'John',
        lastName: 'Smith',
        email: 'john@example.com',
        password: 'a secure password',
        confirmPassword: 'a secure password',
      },
    });
  });
  it('rejects weak or mismatched passwords', () => {
    const output = validateRegistration(
      form({
        firstName: 'John',
        lastName: 'Smith',
        email: 'john@example.com',
        password: 'short',
        confirmPassword: 'different',
      }),
    );
    expect(output.success).toBe(false);
  });
  it('keeps phone optional and rejects arbitrary text', () => {
    expect(
      validateProfile(
        form({
          firstName: 'John',
          lastName: 'Smith',
          displayName: 'John Smith',
          phone: '',
        }),
      ).success,
    ).toBe(true);
    expect(
      validateProfile(
        form({
          firstName: 'John',
          lastName: 'Smith',
          displayName: 'John Smith',
          phone: '<script>',
        }),
      ).success,
    ).toBe(false);
  });
});
