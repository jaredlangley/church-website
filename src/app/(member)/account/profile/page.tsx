import Link from 'next/link';
import { LogoutButton } from '@/modules/identity/components/LogoutButton';
import { ProfileForm } from '@/modules/identity/components/AuthForms';
import { getOwnProfile } from '@/modules/identity';
import styles from './profile.module.css';
export default async function ProfilePage() {
  const profile = await getOwnProfile();
  return (
    <main className={styles.shell}>
      <header className={styles.header}>
        <div>
          <Link href="/">Ecclesia Kingdom Community</Link>
          <p>Member account</p>
        </div>
        <LogoutButton />
      </header>
      <section className={styles.card}>
        <p className={styles.eyebrow}>Your profile</p>
        <h1>Welcome, {profile.displayName}</h1>
        <p>
          Keep your member details current. Your phone number is optional and
          private to authorized account workflows.
        </p>
        <div className={styles.roles} aria-label="Account roles">
          {profile.roles.map((role) => (
            <span key={role}>{role.replace('_', ' ')}</span>
          ))}
        </div>
        <ProfileForm profile={profile} />
      </section>
    </main>
  );
}
