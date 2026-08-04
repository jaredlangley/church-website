import { logout } from '../actions/logout';
import styles from './identity.module.css';
export function LogoutButton() {
  return (
    <form action={logout}>
      <button className={styles.secondaryButton} type="submit">
        Log out
      </button>
    </form>
  );
}
