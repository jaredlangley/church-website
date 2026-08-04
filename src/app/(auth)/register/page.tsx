import Link from 'next/link';
import { RegistrationForm } from '@/modules/identity/components/AuthForms';
import styles from '../auth.module.css';
export default function RegisterPage() {
  return (
    <>
      <h1>Create your account</h1>
      <p>
        Join Ecclesia Kingdom Community’s member platform. We’ll ask you to
        verify your email before you continue.
      </p>
      <RegistrationForm />
      <p className={styles.footerLink}>
        Already have an account? <Link href="/login">Sign in</Link>
      </p>
    </>
  );
}
