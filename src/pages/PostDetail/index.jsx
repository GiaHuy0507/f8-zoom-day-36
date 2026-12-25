import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import Loading from "../../components/Loading";
import styles from "./PostDetail.module.scss";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState({
    id: null,
    status: "loading",
    post: null,
    comments: [],
    error: "",
  });

  useEffect(() => {
    const controller = new AbortController();

    async function loadPost() {
      try {
        const [postResponse, commentsResponse] = await Promise.all([
          fetch(`${API_URL}/${id}`, { signal: controller.signal }),
          fetch(`${API_URL}/${id}/comments`, { signal: controller.signal }),
        ]);

        if (postResponse.status === 404) {
          navigate("/posts", { replace: true });
          return;
        }
        if (!postResponse.ok) {
          throw new Error(`Không thể tải bài viết (HTTP ${postResponse.status}).`);
        }
        if (!commentsResponse.ok) {
          throw new Error(
            `Không thể tải bình luận (HTTP ${commentsResponse.status}).`,
          );
        }

        const [post, comments] = await Promise.all([
          postResponse.json(),
          commentsResponse.json(),
        ]);
        if (!post || typeof post !== "object" || !Array.isArray(comments)) {
          throw new Error("Dữ liệu bài viết hoặc bình luận không hợp lệ.");
        }

        if (!controller.signal.aborted) {
          setResult({ id, status: "success", post, comments, error: "" });
        }
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setResult({
            id,
            status: "error",
            post: null,
            comments: [],
            error:
              requestError instanceof Error
                ? requestError.message
                : "Đã xảy ra lỗi khi tải bài viết.",
          });
        }
      }
    }

    loadPost();
    return () => controller.abort();
  }, [id, navigate]);

  if (result.id !== id || result.status === "loading") return <Loading />;
  if (result.status === "error") {
    return (
      <section role="alert">
        <p>{result.error}</p>
        <Link to="/posts">Quay lại danh sách bài viết</Link>
      </section>
    );
  }

  const { post, comments } = result;

  return (
    <article className={styles.wrapper}>
      <Link to="/posts">← Quay lại danh sách</Link>

      <h1 className={styles.title}>{post.title}</h1>
      <p className={styles.meta}>User ID: {post.userId}</p>
      <p className={styles.body}>{post.body}</p>

      <section className={styles.comments}>
        <h2>Bình luận ({comments.length})</h2>
        <ul>
          {comments.map((comment) => (
            <li key={comment.id} className={styles.comment}>
              <div className={styles.commentHeader}>
                <strong>{comment.name}</strong>
                <span>{comment.email}</span>
              </div>
              <p>{comment.body}</p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

export default PostDetail;
