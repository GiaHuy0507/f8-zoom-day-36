import { NavLink } from "react-router-dom";
import styles from "./AdminSidebar.module.scss";

function AdminSidebar() {
  return (
    <aside className={styles.sidebar}>
      <p className={styles.label}>QUẢN TRỊ</p>
      <nav className={styles.navigation} aria-label="Admin navigation">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          Quản lý Users
        </NavLink>
        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          Cài đặt
        </NavLink>
      </nav>
    </aside>
  );
}

export default AdminSidebar;