import { Link, Outlet } from "react-router-dom";
import AdminFooter from "./components/AdminFooter";
import AdminSidebar from "./components/AdminSidebar";
import styles from "./AdminLayout.module.scss";
function AdminLayout() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <Link to="/admin" className={styles.brand}>
          Admin Panel
        </Link>
        <Link to="/" className={styles.back}>
          ← Về trang chủ
        </Link>
      </header>

      <div className={styles.body}>
        <AdminSidebar />
        <div className={styles.main}>
          <main className={styles.content}>
            <Outlet />
          </main>
          <AdminFooter />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
