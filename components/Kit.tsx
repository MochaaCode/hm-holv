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
    <header className="max-w-[40rem]">
      <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
        {title}
      </h1>
      {children ? (
        <p className="mt-4 font-serif text-lg leading-relaxed text-muted">{children}</p>
      ) : null}
      {meta ? <div className="mt-4">{meta}</div> : null}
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
    <section className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
        {note ? <span className="text-sm text-muted">{note}</span> : null}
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
      className={cn(
        "inline-block rounded-sm px-2 py-0.5 text-[13px] font-semibold leading-5",
        TONES[tone],
      )}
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
        "overflow-x-auto border-b border-line",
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

/** Daftar entri bernama dengan teks panjang. Judul di kiri, isi di kanan; di ponsel ditumpuk. */
export function EntryList({ children }: { children: ReactNode }) {
  return <div className="divide-y divide-line border-y border-line">{children}</div>;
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
    <article className="grid gap-x-10 gap-y-3 py-6 md:grid-cols-[14rem_minmax(0,1fr)]">
      <div className="space-y-2">
        <h3 className="text-lg font-bold leading-snug">{title}</h3>
        {aside}
      </div>
      <div className="space-y-3 font-serif text-[17px] leading-relaxed">{children}</div>
    </article>
  );
}

/** Peringatan yang bisa menggagalkan progres */
export function Callout({ children }: { children: ReactNode }) {
  return (
    <div className="border-l-4 border-warn bg-warn-soft px-4 py-3 font-sans text-[15px] leading-snug">
      <strong className="font-bold">Perhatikan: </strong>
      {children}
    </div>
  );
}
