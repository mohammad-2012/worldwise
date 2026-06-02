import styles from "./Sidebar.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copyright}>
        Copyright {new Date().getFullYear()} by Worldwise inc.
      </p>
    </footer>
  );
}
