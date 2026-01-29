function Pages({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const visiblePages = 5;
  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, startPage + visiblePages - 1);

  const pages = [];
  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="mt-20 flex items-center justify-center gap-4 text-sm text-slate-300">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-5 py-2 rounded-full bg-slate-900 border border-slate-700 disabled:opacity-40 hover:bg-slate-800"
      >
        Previous
      </button>

      <div className="flex items-center gap-2">
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition
              ${
                page === currentPage
                  ? "bg-emerald-500 text-black border-emerald-500"
                  : "bg-slate-900 border-slate-700 hover:bg-slate-500"
              }`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-5 py-2 rounded-full bg-slate-900 border border-slate-700 disabled:opacity-40 hover:bg-slate-800"
      >
        Next
      </button>
    </div>
  );
}

export default Pages;
