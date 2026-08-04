'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import { login } from '../actions/login';
import { register } from '../actions/register';
import { requestPasswordReset } from '../actions/request-password-reset';
import { resendVerification } from '../actions/resend-verification';
import { updatePassword } from '../actions/update-password';
import { updateProfile } from '../actions/update-profile';
import {
  initialActionState,
  type ActionState,
  type ProfileDto,
} from '../types/identity';
import styles from './identity.module.css';

type Field = {
  name: string;
  label: string;
  type?: string;
  autoComplete: string;
  help?: string;
  defaultValue?: string;
  required?: boolean;
};
function Form({
  action,
  fields,
  submitLabel,
  children,
}: {
  action: (state: ActionState, data: FormData) => Promise<ActionState>;
  fields: Field[];
  submitLabel: string;
  children?: React.ReactNode;
}) {
  const [state, formAction, pending] = useActionState(
    action,
    initialActionState,
  );
  return (
    <form action={formAction} className={styles.form} noValidate>
      {state.message && (
        <div
          className={
            state.status === 'error' ? styles.errorSummary : styles.success
          }
          role={state.status === 'error' ? 'alert' : 'status'}
          tabIndex={-1}
        >
          {state.message}
        </div>
      )}
      {fields.map((field) => (
        <div className={styles.field} key={field.name}>
          <label htmlFor={field.name}>{field.label}</label>
          <input
            id={field.name}
            name={field.name}
            type={field.type ?? 'text'}
            autoComplete={field.autoComplete}
            defaultValue={field.defaultValue}
            required={field.required ?? true}
            aria-invalid={Boolean(state.fieldErrors[field.name])}
            aria-describedby={`${field.name}-help ${field.name}-error`}
          />
          {field.help && (
            <span id={`${field.name}-help`} className={styles.help}>
              {field.help}
            </span>
          )}
          {state.fieldErrors[field.name] && (
            <span id={`${field.name}-error`} className={styles.fieldError}>
              {state.fieldErrors[field.name]}
            </span>
          )}
        </div>
      ))}
      {children}
      <button className={styles.submit} disabled={pending} type="submit">
        {pending ? 'Please wait…' : submitLabel}
      </button>
    </form>
  );
}
export function RegistrationForm() {
  return (
    <Form
      action={register}
      submitLabel="Create account"
      fields={[
        { name: 'firstName', label: 'First name', autoComplete: 'given-name' },
        { name: 'lastName', label: 'Last name', autoComplete: 'family-name' },
        {
          name: 'email',
          label: 'Email address',
          type: 'email',
          autoComplete: 'email',
        },
        {
          name: 'password',
          label: 'Password',
          type: 'password',
          autoComplete: 'new-password',
          help: 'Use at least 12 characters.',
        },
        {
          name: 'confirmPassword',
          label: 'Confirm password',
          type: 'password',
          autoComplete: 'new-password',
        },
      ]}
    />
  );
}
export function LoginForm({ next }: { next?: string }) {
  return (
    <Form
      action={login}
      submitLabel="Sign in"
      fields={[
        {
          name: 'email',
          label: 'Email address',
          type: 'email',
          autoComplete: 'email',
        },
        {
          name: 'password',
          label: 'Password',
          type: 'password',
          autoComplete: 'current-password',
        },
      ]}
    >
      {next && <input type="hidden" name="next" value={next} />}
      <Link className={styles.textLink} href="/forgot-password">
        Forgot password?
      </Link>
    </Form>
  );
}
export function ForgotPasswordForm() {
  return (
    <Form
      action={requestPasswordReset}
      submitLabel="Send recovery instructions"
      fields={[
        {
          name: 'email',
          label: 'Email address',
          type: 'email',
          autoComplete: 'email',
        },
      ]}
    />
  );
}
export function ResendVerificationForm() {
  return (
    <Form
      action={resendVerification}
      submitLabel="Resend verification email"
      fields={[
        {
          name: 'email',
          label: 'Email address',
          type: 'email',
          autoComplete: 'email',
        },
      ]}
    />
  );
}
export function ResetPasswordForm() {
  return (
    <Form
      action={updatePassword}
      submitLabel="Update password"
      fields={[
        {
          name: 'password',
          label: 'New password',
          type: 'password',
          autoComplete: 'new-password',
          help: 'Use at least 12 characters.',
        },
        {
          name: 'confirmPassword',
          label: 'Confirm new password',
          type: 'password',
          autoComplete: 'new-password',
        },
      ]}
    />
  );
}
export function ProfileForm({ profile }: { profile: ProfileDto }) {
  return (
    <Form
      action={updateProfile}
      submitLabel="Save profile"
      fields={[
        {
          name: 'firstName',
          label: 'First name',
          autoComplete: 'given-name',
          defaultValue: profile.firstName,
        },
        {
          name: 'lastName',
          label: 'Last name',
          autoComplete: 'family-name',
          defaultValue: profile.lastName,
        },
        {
          name: 'displayName',
          label: 'Display name',
          autoComplete: 'nickname',
          defaultValue: profile.displayName,
        },
        {
          name: 'phone',
          label: 'Phone number (optional)',
          type: 'tel',
          autoComplete: 'tel',
          defaultValue: profile.phone ?? '',
          required: false,
        },
      ]}
    />
  );
}
