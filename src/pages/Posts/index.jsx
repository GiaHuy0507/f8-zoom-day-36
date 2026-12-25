import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import styles from "./Posts.module.scss";

import Loading from "../../components/Loading";
import Pagination from "../../components/Pagination";

const API_URL = "https://jsonplaceholder.typicode.com/posts";
const POSTS_PER_PAGE = 20;

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [searchParams, setSearchParams] = useSearchParams();

  const handlePageChange = (page) => {
    setSearchParams({ page });
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Không thể tải bài viết (HTTP ${response.status}).`);
        }

        const data = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Dữ liệu bài viết không hợp lệ.");
        }

        setPosts(data);
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : "Đã xảy ra lỗi khi tải bài viết.",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPosts();
    return () => controller.abort();
  }, [retryCount]);

  const handleRetry = () => {
    setError("");
    setLoading(true);
    setRetryCount((count) => count + 1);
  };

  if (loading) return <Loading />;
  if (error) {
    return (
      <section role="alert">
        <p>{error}</p>
        <button type="button" onClick={handleRetry}>
          Thử tải lại
        </button>
      </section>
    );
  }

  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const parsedPage = Number.parseInt(searchParams.get("page") ?? "1", 10);
  const requestedPage = Number.isNaN(parsedPage) ? 1 : parsedPage;
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages || 1);
  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const visiblePosts = posts.slice(start, start + POSTS_PER_PAGE);

  return (
    <div>
      <h1>
        {totalPages > 0
          ? `Bài viết - Trang ${currentPage}/${totalPages}`
          : "Bài viết"}
      </h1>
      {visiblePosts.length > 0 ? (
        <ul className={styles.list}>
          {visiblePosts.map((post) => (
            <li key={post.id} className={styles.item}>
              <Link to={`/posts/${post.id}`} className={styles.title}>
                #{post.id}. {post.title}
              </Link>
              <p className={styles.excerpt}>{post.body}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>Chưa có bài viết.</p>
      )}

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}

export default Posts;
