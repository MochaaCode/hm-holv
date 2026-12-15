import { Fragment, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  children,
  meta,
}: {
  title: string;
  children?: ReactNode;
  meta?: ReactNode;
}) {
  return (
    <header className="page-hero max-w-[50rem]">
      <p className="page-hero__eyebrow">Leaf Valley field guide</p>
      <h1 className="text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl">
        {title}
      </h1>
      {children ? (
        <p className="mt-4 max-w-[42rem] font-serif text-lg leading-relaxed text-muted">{children}</p>
      ) : null}
      {meta ? <div className="mt-5">{meta}</div> : null}
    </header>
  );
}

export function Section({
  title,
  note,
  children,
}: {
  title: string;
  note?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="guide-section space-y-4">
      <div className="section-heading">
        <h2>{title}</h2>
        <span className="section-heading__rule" aria-hidden="true" />
        {note ? <span className="section-heading__note">{note}</span> : null}
      </div>
      {children}
    </section>
  );
}

const TONES = {
  plain: "bg-wash text-ink",
  accent: "bg-accent-soft text-accent-ink",
  warn: "bg-warn-soft text-warn",
} as const;

export function Tag({
  children,
  tone = "plain",
}: {
  children: ReactNode;
  tone?: keyof typeof TONES;
}) {
  return (
    <span
      className={cn("tag", TONES[tone])}
    >
      {children}
    </span>
  );
}

/** Tabel untuk data berangka. Gaya th/td ada di globals.css (.ledger). */
export function Ledger({
  children,
  sticky = false,
  className,
}: {
  children: ReactNode;
  sticky?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "ledger-shell",
        sticky && "max-h-[34rem] overflow-y-auto",
        className,
      )}
    >
      <table className={cn("ledger", sticky && "ledger-sticky")}>{children}</table>
    </div>
  );
}

/** Pasangan label dan nilai, mis. Lokasi: Mine */
export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4 gap-y-1 font-sans text-[15px] leading-snug">
      {items.map(([label, value]) => (
        <Fragment key={label}>
          <dt className="text-muted">{label}</dt>
          <dd className="font-semibold">{value}</dd>
        </Fragment>
      ))}
    </dl>
  );
}

/** Daftar entri bernama dengan teks panjang. */
export function EntryList({ children }: { children: ReactNode }) {
  return <div className="entry-list">{children}</div>;
}

export function Entry({
  title,
  aside,
  children,
}: {
  title: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <article className="entry-card">
      <div className="space-y-2">
        <h3 className="entry-card__title">{title}</h3>
        {aside}
      </div>
      <div className="entry-card__body space-y-3">{children}</div>
    </article>
  );
}

/** Peringatan yang bisa menggagalkan progres */
export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-xl border border-warn/25 border-l-4 border-l-warn bg-warn-soft px-4 py-3 font-sans text-[15px] leading-snug">
      <strong className="font-bold">Perhatikan: </strong>
      {children}
    </div>
  );
}
