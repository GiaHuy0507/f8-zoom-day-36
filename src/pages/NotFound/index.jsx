import { Link, useLocation } from "react-router-dom";
import styles from "./NotFound.module.scss";

// Page 404 không nằm trong layout nào (route path="*" đứng riêng),
// nên tự lo toàn bộ giao diện, kể cả link quay về trang chủ.
function NotFound() {
  const { pathname } = useLocation();

  return (
    <main className={styles.wrapper}>
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>Không tìm thấy trang</h1>
      <p className={styles.message}>
        Đường dẫn <code>{pathname}</code> không tồn tại hoặc đã bị xoá.
      </p>
      <Link to="/" className={styles.homeBtn}>
        ← Về trang chủ
      </Link>
    </main>
  );
}

export default NotFound;
