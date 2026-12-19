"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export const PAGE_SIZE = 10;

export function usePagination<T>(items: T[], pageSize: number = PAGE_SIZE) {
  const [requestedPage, setPage] = useState(1);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  // Clamp supaya halaman tidak "kosong" saat filter mengecilkan jumlah data.
  const page = Math.min(requestedPage, totalPages);
  const start = (page - 1) * pageSize;
  const pageItems = items.slice(start, start + pageSize);

  return {
    page,
    totalPages,
    total,
    pageItems,
    from: total === 0 ? 0 : start + 1,
    to: start + pageItems.length,
    setPage,
    reset: () => setPage(1),
  };
}

type PaginationProps = {
  page: number;
  totalPages: number;
  from: number;
  to: number;
  total: number;
  onChange: (page: number) => void;
};

export function Pagination({ page, totalPages, from, to, total, onChange }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pager" aria-label="Navigasi halaman tabel">
      <p className="pager__info" aria-live="polite">
        Menampilkan {from}–{to} dari {total}
      </p>
      <div className="pager__controls">
        <button
          type="button"
          className="pager__btn"
          onClick={() => onChange(page - 1)}
          disabled={page <= 1}
          aria-label="Halaman sebelumnya"
        >
          <ChevronLeft className="size-4" />
        </button>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((n) => (
          <button
            key={n}
            type="button"
            className="pager__btn"
            aria-current={n === page ? "page" : undefined}
            aria-label={`Halaman ${n}`}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        ))}
        <button
          type="button"
          className="pager__btn"
          onClick={() => onChange(page + 1)}
          disabled={page >= totalPages}
          aria-label="Halaman berikutnya"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </nav>
  );
}
