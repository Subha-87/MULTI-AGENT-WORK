import AuthGuard from "../components/AuthGuard";
import styles from "./layout.module.css";
import Sidebar from "./components/Sidebar";

export default function PrivateLayout({ children }) {
  return (
    <AuthGuard requireAuth={true}>
      <div className={styles.container}>
        <aside className={styles.sidebar}><Sidebar/></aside>

        <main className={styles.main}>{children}</main>
      </div>
    </AuthGuard>
  );
}
