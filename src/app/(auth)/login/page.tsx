import Link from 'next/link';
import { LoginForm } from '@/modules/identity/components/AuthForms';
import styles from '../auth.module.css';
export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; loggedOut?: string; reason?: string }>;
}) {
  const params = await searchParams;
  return (
    <>
      <h1>Welcome back</h1>
      <p>
        {params.loggedOut
          ? 'You have been logged out safely.'
          : params.reason
            ? 'Sign in to continue to your account.'
            : 'Sign in to your Ecclesia member account.'}
      </p>
      <LoginForm {...(params.next ? { next: params.next } : {})} />
      <p className={styles.footerLink}>
        New here? <Link href="/register">Create an account</Link>
      </p>
    </>
  );
}
