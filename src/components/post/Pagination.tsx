import Link from "next/link";

interface PaginationProps {
  totalPage: number;
  currentPage: number;
}

export default function Pagination({
  totalPage,
  currentPage,
}: PaginationProps) {
  const getPages = () => {
    const pages: (number | string)[] = [];

    if (totalPage <= 7) {
      for (let i = 1; i <= totalPage; i++) pages.push(i);
    } else {
      if (currentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, "...", totalPage);
      } else if (currentPage >= totalPage - 3) {
        pages.push(
          1,
          "...",
          totalPage - 4,
          totalPage - 3,
          totalPage - 2,
          totalPage - 1,
          totalPage,
        );
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPage,
        );
      }
    }

    return pages;
  };

  const desktopPages = getPages();

  const mobilePages = [
    currentPage - 1 > 0 ? currentPage - 1 : null,
    currentPage,
    currentPage + 1 <= totalPage ? currentPage + 1 : null,
  ].filter(Boolean) as number[];

  return (
    <div className="flex items-center justify-center gap-2 py-12">
      {/* Prev */}
      <Link
        href={`?page=${currentPage - 1}`}
        className={`w-11 h-11 md:w-10 md:h-10 flex items-center justify-center rounded-full border ${
          currentPage === 1
            ? "pointer-events-none opacity-50"
            : "border-gray-200 text-gray-500 hover:border-[#C17104] hover:text-[#C17104]"
        }`}
      >
        <span>&lsaquo;</span>
      </Link>

      {/* ===== MOBILE ===== */}
      <div className="flex md:hidden items-center gap-2">
        {mobilePages.map((page) => (
          <Link
            key={page}
            href={`?page=${page}`}
            className={`w-11 h-11 flex items-center justify-center rounded-full ${
              currentPage === page
                ? "bg-[#C17104] text-white font-medium"
                : "border border-gray-200 text-gray-600"
            }`}
          >
            {page}
          </Link>
        ))}
      </div>

      {/* ===== DESKTOP ===== */}
      <div className="hidden md:flex items-center gap-2">
        {desktopPages.map((page, index) =>
          page === "..." ? (
            <span
              key={index}
              className="w-10 h-10 flex items-center justify-center text-gray-400"
            >
              ...
            </span>
          ) : (
            <Link
              key={index}
              href={`?page=${page}`}
              className={`w-10 h-10 flex items-center justify-center rounded-full ${
                currentPage === page
                  ? "bg-[#C17104] text-white font-medium"
                  : "border border-gray-200 text-gray-600 hover:border-[#C17104] hover:text-[#C17104]"
              }`}
            >
              {page}
            </Link>
          ),
        )}
      </div>

      {/* Next */}
      <Link
        href={`?page=${currentPage + 1}`}
        className={`w-11 h-11 md:w-10 md:h-10 flex items-center justify-center rounded-full border ${
          currentPage === totalPage
            ? "pointer-events-none opacity-50"
            : "border-gray-200 text-gray-500 hover:border-[#C17104] hover:text-[#C17104]"
        }`}
      >
        <span>&rsaquo;</span>
      </Link>
    </div>
  );
}
