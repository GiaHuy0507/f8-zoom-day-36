import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation(); // ví dụ "/contact"

  useEffect(() => {
    window.scrollTo(0, 0); // cuộn lên đầu
  }, [pathname]); // mỗi khi pathname đổi

  return null; // không hiển thị gì
}

export default ScrollToTop;
