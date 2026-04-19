function Pagination({ page, lastPage, onPageChange }) {
  const maxButtons = 5;

  const getPageNumbers = () => {
    const pages = [];

    let start = Math.max(1, page - Math.floor(maxButtons / 2));
    let end = start + maxButtons - 1;

    if (end > lastPage) {
      end = lastPage;
      start = Math.max(1, end - maxButtons + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  if (lastPage <= 1) return null;

  return (
    <div className="d-flex gap-1 align-items-center mt-3">

      <button
        className="btn btn-outline-primary"
        disabled={page === 1}
        onClick={() => onPageChange(1)}
      >
        First
      </button>

      <button
        className="btn btn-outline-primary"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        Prev
      </button>

      {getPageNumbers().map((p) => (
        <button
          key={p}
          className={`btn ${
            p === page ? "btn-primary" : "btn-outline-primary"
          }`}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}

      <button
        className="btn btn-outline-primary"
        disabled={page === lastPage}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>

      <button
        className="btn btn-outline-primary"
        disabled={page === lastPage}
        onClick={() => onPageChange(lastPage)}
      >
        Last
      </button>
    </div>
  );
}

export default Pagination;