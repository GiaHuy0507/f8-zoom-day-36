import styles from "./AdminFooter.module.scss";

function AdminFooter() {
  return (
    <footer className={styles.footer}>
      <span>F8 Blog · Khu vực quản trị</span>
      <span>© 2026</span>
    </footer>
  );
}

export default AdminFooter;