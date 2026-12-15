"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_GROUPS } from "@/lib/nav";
import { cn } from "@/lib/utils";
import SeasonSwitch from "./SeasonSwitch";

function linkClass(active: boolean) {
  return cn(
    "flex min-h-11 items-center rounded-sm px-2 text-[15px] leading-tight lg:min-h-9",
    active ? "bg-accent-soft font-bold text-accent-ink" : "hover:bg-wash",
  );
}

export default function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      {/* Garis tipis berwarna musim di tepi atas layar */}
      <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-1.5 bg-accent" />

      {/* Bilah atas khusus ponsel dan tablet */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-paper px-5 pb-2 pt-3.5 lg:hidden">
        <Link href="/" className="text-xl font-extrabold tracking-tight">
          HoLV Guide
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="site-nav"
          className="flex min-h-11 items-center gap-2 rounded-sm px-2 font-semibold"
        >
          <Menu className="size-5" />
          Menu
        </button>
      </header>

      {open ? (
        <div
          aria-hidden
          onClick={close}
          className="fixed inset-0 z-40 bg-ink/50 lg:hidden"
        />
      ) : null}

      <aside
        id="site-nav"
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col gap-7 overflow-y-auto border-r border-line bg-panel px-5 pb-8 pt-8 transition-transform duration-200 motion-reduce:transition-none lg:visible lg:translate-x-0",
          open ? "visible translate-x-0" : "invisible -translate-x-full",
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link href="/" onClick={close} className="text-2xl font-extrabold tracking-tight">
              HoLV Guide
            </Link>
            <p className="mt-1 text-sm leading-snug text-muted">
              Harvest Moon: Hero of Leaf Valley
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Tutup menu"
            className="grid size-11 shrink-0 place-items-center rounded-sm hover:bg-wash lg:hidden"
          >
            <X className="size-5" />
          </button>
        </div>

        <div>
          <p className="mb-1 text-sm font-semibold">Musim</p>
          <p className="mb-2 text-sm leading-snug text-muted">
            Mengubah warna situs dan memfilter Tanaman serta Hasil hutan.
          </p>
          <SeasonSwitch />
        </div>

        <nav aria-label="Panduan" className="space-y-6">
          <Link
            href="/"
            onClick={close}
            aria-current={isActive("/") ? "page" : undefined}
            className={linkClass(isActive("/"))}
          >
            Beranda
          </Link>
          {NAV_GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="mb-1 px-2 text-sm font-semibold text-muted">{group.title}</h2>
              <ul>
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={linkClass(isActive(item.href))}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <p className="mt-auto text-sm leading-snug text-muted">
          Proyek pribadi, non-komersial. Hak cipta game milik Marvelous dan Natsume.
        </p>
      </aside>
    </>
  );
}
