import { Link } from "react-router-dom";
import styles from "./Footer.module.scss";

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>© 2026 F8 Blog</p>
        <nav className={styles.links}>
          <Link to="/contact">Liên hệ</Link>
          <Link to="/privacy">Chính sách bảo mật</Link>
        </nav>
      </div>
    </footer>
  );
}

export default Footer;
