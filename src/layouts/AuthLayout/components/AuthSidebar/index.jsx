import { NavLink } from "react-router-dom";
import styles from "./AuthSidebar.module.scss";

const links = [
  { to: "/login", label: "Đăng nhập" },
  { to: "/register", label: "Đăng ký" },
  // Chưa có page Quên mật khẩu -> link này rơi vào NotFound (path="*")
  { to: "/forgot-password", label: "Quên mật khẩu" },
];

function AuthSidebar() {
  // NavLink truyền { isActive } để tô nổi link của trang đang mở
  const getClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <aside className={styles.sidebar}>
      <p className={styles.label}>TÀI KHOẢN</p>
      <nav className={styles.navigation} aria-label="Điều hướng tài khoản">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} className={getClass}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default AuthSidebar;
