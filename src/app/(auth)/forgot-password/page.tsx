import { ForgotPasswordForm } from '@/modules/identity/components/AuthForms';
export default function ForgotPasswordPage() {
  return (
    <>
      <h1>Reset your password</h1>
      <p>
        Enter your email address. For privacy, the response is the same whether
        or not an account exists.
      </p>
      <ForgotPasswordForm />
    </>
  );
}
