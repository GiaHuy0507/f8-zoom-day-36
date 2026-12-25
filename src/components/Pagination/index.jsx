import styles from "./Pagination.module.scss";

function Pagination({ currentPage, totalPages, onPageChange }) {
  const isFirst = currentPage === 1;
  const isLast = currentPage === totalPages;

  // Tạo mảng [1, 2, 3, ..., totalPages]
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className={styles.pagination}>
      <button disabled={isFirst} onClick={() => onPageChange(1)}>
        First
      </button>
      <button disabled={isFirst} onClick={() => onPageChange(currentPage - 1)}>
        Previous
      </button>

      {pages.map((page) => (
        <button
          key={page}
          className={page === currentPage ? styles.active : ""}
          disabled={page === currentPage} // trang hiện tại không click được
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}

      <button disabled={isLast} onClick={() => onPageChange(currentPage + 1)}>
        Next
      </button>
      <button disabled={isLast} onClick={() => onPageChange(totalPages)}>
        Last
      </button>
    </div>
  );
}

export default Pagination;
