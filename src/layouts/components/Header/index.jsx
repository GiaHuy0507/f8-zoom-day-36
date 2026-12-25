import { NavLink } from "react-router-dom";
import styles from "./Header.module.scss";

function Header() {
  // NavLink truyền vào { isActive }: true nếu đang ở đúng trang đó
  const getClass = ({ isActive }) =>
    isActive ? `${styles.link} ${styles.active}` : styles.link;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.logo}>
          F8 Blog
        </NavLink>

        <nav className={styles.nav}>
          <NavLink to="/" end className={getClass}>
            Trang chủ
          </NavLink>
          <NavLink to="/about" className={getClass}>
            Giới thiệu
          </NavLink>
          <NavLink to="/posts" className={getClass}>
            Bài viết
          </NavLink>
          <NavLink to="/contact" className={getClass}>
            Liên hệ
          </NavLink>
          <NavLink to="/admin" className={getClass}>
            Admin
          </NavLink>
        </nav>

        <NavLink to="/login" className={styles.loginBtn}>
          Đăng nhập
        </NavLink>
      </div>
    </header>
  );
}

export default Header;
