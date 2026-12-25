import Header from "../components/Header";
import AuthSidebar from "./components/AuthSidebar";
import { Outlet } from "react-router-dom";
import styles from "./AuthLayout.module.scss";
function AuthLayout() {
  return (
    <div className={styles.wrapper}>
      <Header />
      <div className={styles.body}>
        <AuthSidebar />
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AuthLayout;
