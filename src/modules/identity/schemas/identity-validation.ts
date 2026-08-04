const NAME_MAX_LENGTH = 80;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+()\-\s0-9]{3,40}$/;
type ValidationResult<T> =
  | { success: true; data: T }
  | { success: false; fieldErrors: Partial<Record<keyof T, string>> };
const value = (formData: FormData, key: string) => {
  const item = formData.get(key);
  return typeof item === 'string' ? item : '';
};
const name = (item: string) => item.trim().replace(/\s+/g, ' ');
const nameError = (item: string, label: string) =>
  !item
    ? `${label} is required.`
    : item.length > NAME_MAX_LENGTH
      ? `${label} must be ${NAME_MAX_LENGTH} characters or fewer.`
      : undefined;
const emailError = (item: string) =>
  !item
    ? 'Email address is required.'
    : item.length > 254 || !EMAIL_PATTERN.test(item)
      ? 'Enter a valid email address.'
      : undefined;
const passwordError = (item: string) =>
  item.length < 12
    ? 'Password must be at least 12 characters.'
    : item.length > 128
      ? 'Password must be 128 characters or fewer.'
      : undefined;
const result = <T extends Record<string, unknown>>(
  data: T,
  errors: Partial<Record<keyof T, string | undefined>>,
): ValidationResult<T> => {
  const fieldErrors = Object.fromEntries(
    Object.entries(errors).filter(([, error]) => error),
  ) as Partial<Record<keyof T, string>>;
  return Object.keys(fieldErrors).length
    ? { success: false, fieldErrors }
    : { success: true, data };
};
export function validateRegistration(formData: FormData) {
  const data = {
    firstName: name(value(formData, 'firstName')),
    lastName: name(value(formData, 'lastName')),
    email: value(formData, 'email').trim().toLowerCase(),
    password: value(formData, 'password'),
    confirmPassword: value(formData, 'confirmPassword'),
  };
  return result(data, {
    firstName: nameError(data.firstName, 'First name'),
    lastName: nameError(data.lastName, 'Last name'),
    email: emailError(data.email),
    password: passwordError(data.password),
    confirmPassword:
      data.password === data.confirmPassword
        ? undefined
        : 'Passwords do not match.',
  });
}
export function validateCredentials(formData: FormData) {
  const data = {
    email: value(formData, 'email').trim().toLowerCase(),
    password: value(formData, 'password'),
  };
  return result(data, {
    email: emailError(data.email),
    password: data.password ? undefined : 'Password is required.',
  });
}
export function validateEmail(formData: FormData) {
  const data = { email: value(formData, 'email').trim().toLowerCase() };
  return result(data, { email: emailError(data.email) });
}
export function validateNewPassword(formData: FormData) {
  const data = {
    password: value(formData, 'password'),
    confirmPassword: value(formData, 'confirmPassword'),
  };
  return result(data, {
    password: passwordError(data.password),
    confirmPassword:
      data.password === data.confirmPassword
        ? undefined
        : 'Passwords do not match.',
  });
}
export function validateProfile(formData: FormData) {
  const phone = value(formData, 'phone').trim() || null;
  const data = {
    firstName: name(value(formData, 'firstName')),
    lastName: name(value(formData, 'lastName')),
    displayName: name(value(formData, 'displayName')),
    phone,
  };
  return result(data, {
    firstName: nameError(data.firstName, 'First name'),
    lastName: nameError(data.lastName, 'Last name'),
    displayName: !data.displayName
      ? 'Display name is required.'
      : data.displayName.length > 120
        ? 'Display name must be 120 characters or fewer.'
        : undefined,
    phone:
      phone && !PHONE_PATTERN.test(phone)
        ? 'Enter a valid phone number.'
        : undefined,
  });
}
