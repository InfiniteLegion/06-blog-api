import "./paginationPanel.css";

const PaginationPanel = ({ min, max, current, click }) => {
  const handlePrevPage = () => {
    if (current > min) {
      click((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (current < max) {
      click((prev) => prev + 1);
    }
  };

  const handleChangePage = (i) => {
    click(i);
  };

  const renderItem = (i) => {
    const isActive = i === current;

    return (
      <li key={i} className={`page-item`}>
        <button
          className={`page-link ${current === i ? "active-page" : ""}`}
          type="button"
          aria-current={isActive ? "page" : undefined}
          onClick={isActive ? undefined : () => handleChangePage(i)}
        >
          {i}
        </button>
      </li>
    );
  };

  const renderEllipsis = (key) => (
    <li key={key} className={"page-item disabled"} aria-hidden="true">
      <span className="page-link">&hellip;</span>
    </li>
  );

  const renderPageNumbers = () => {
    const pageNumbers = [];

    if (max - min + 1 <= 7) {
      for (let i = min; i <= max; i++) {
        pageNumbers.push(renderItem(i));
      }
      return pageNumbers;
    }

    pageNumbers.push(renderItem(min));

    let start = Math.max(current - 1, min + 1);
    let end = Math.min(current + 1, max - 1);

    if (current <= min + 2) {
      start = min + 1;
      end = min + 3;
    }

    if (current >= max - 2) {
      start = max - 3;
      end = max - 1;
    }

    if (start > min + 1) {
      pageNumbers.push(renderEllipsis("ellipsis-start"));
    }

    for (let i = start; i <= end; i++) {
      pageNumbers.push(renderItem(i));
    }

    if (end < max - 1) {
      pageNumbers.push(renderEllipsis("ellipsis-end"));
    }

    pageNumbers.push(renderItem(max));

    return pageNumbers;
  };

  return (
    <div aria-label="Pagination">
      <ul className="pagination-panel">
        <li className={`page-item ${current === min ? "disabled" : ""}`}>
          <button
            className="page-link page-arrow"
            type="button"
            aria-label="Previous page"
            onClick={handlePrevPage}
            disabled={current === min}
          >
            &lsaquo;
          </button>
        </li>

        {renderPageNumbers()}

        <li className={`page-item ${current === max ? "disabled" : ""}`}>
          <button
            className="page-link page-arrow"
            type="button"
            aria-label="Next page"
            onClick={handleNextPage}
            disabled={current === max}
          >
            &rsaquo;
          </button>
        </li>
      </ul>
    </div>
  );
};

export default PaginationPanel;
