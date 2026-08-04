import { ResetPasswordForm } from '@/modules/identity/components/AuthForms';
export default function ResetPasswordPage() {
  return (
    <>
      <h1>Choose a new password</h1>
      <p>
        This page requires a valid recovery session. After updating, sign in
        again with your new password.
      </p>
      <ResetPasswordForm />
    </>
  );
}
