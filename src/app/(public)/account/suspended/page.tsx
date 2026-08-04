import Link from 'next/link';
import { Container } from '@/components/layout/Container';
export default function SuspendedAccountPage() {
  return (
    <main>
      <Container>
        <section
          style={{
            maxWidth: '44rem',
            margin: '6rem auto',
            padding: '3rem',
            background: '#fff',
            borderRadius: '1.5rem',
          }}
        >
          <h1>Account access unavailable</h1>
          <p>
            This account cannot access member features right now. If you believe
            this is an error, contact the church office. No private account
            details are shown here.
          </p>
          <Link href="/login">Return to sign in</Link>
        </section>
      </Container>
    </main>
  );
}
