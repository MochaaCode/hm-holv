export default function Loading() {
  return (
    <section className="loading-state" role="status" aria-label="Memuat panduan" aria-busy="true">
      <span className="sr-only">Memuat halaman panduan…</span>
      <div className="loading-progress" aria-hidden="true" />

      <div className="skeleton-hero" aria-hidden="true">
        <div className="skeleton skeleton-eyebrow" />
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-line" />
        <div className="skeleton skeleton-line skeleton-line--short" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2" aria-hidden="true">
        <div className="skeleton skeleton-card" />
        <div className="skeleton skeleton-card" />
      </div>

      <div className="grid gap-4" aria-hidden="true">
        <div className="skeleton skeleton-section-title" />
        <div className="skeleton-table">
          {Array.from({ length: 6 }, (_, index) => (
            <div className="skeleton-table-row" key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
