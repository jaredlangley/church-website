import { ResendVerificationForm } from '@/modules/identity/components/AuthForms';
export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return (
    <>
      <h1>{error ? 'That link did not work' : 'Check your email'}</h1>
      <p>
        {error
          ? 'The verification link may be invalid, expired, or already used. Request a fresh link below.'
          : 'Use the verification link in your email to activate your account.'}
      </p>
      <ResendVerificationForm />
    </>
  );
}
