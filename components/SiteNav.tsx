"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { BookOpen, ClipboardList, Leaf, Menu, Search, X } from "lucide-react";
import { NAV_GROUPS } from "@/lib/nav";
import { cn } from "@/lib/utils";
import SeasonSwitch from "./SeasonSwitch";

function linkClass(active: boolean) {
  return cn("nav-link", active && "is-active");
}

export default function SiteNav() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    setQuery("");
  };

  const isActive = (href: string) => {
    const current = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;

    if (href === "/") return current === "/";

    if (href === "/journal") {
      return ["/journal", "/login", "/signup"].some(
        (base) => current === base || current.startsWith(`${base}/`),
      );
    }

    return current === href || current.startsWith(`${href}/`);
  };

  const visibleGroups = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("id");
    if (!normalizedQuery) return NAV_GROUPS;

    return NAV_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const searchable = `${group.title} ${item.label} ${item.blurb}`.toLocaleLowerCase("id");
        return searchable.includes(normalizedQuery);
      }),
    })).filter((group) => group.items.length > 0);
  }, [query]);

  return (
    <>
      <div aria-hidden className="season-topline fixed inset-x-0 top-0 z-[60] h-1" />

      <header className="mobile-topbar sticky top-0 z-30 flex items-center justify-between px-5 py-3.5 lg:hidden">
        <Link href="/" onClick={close} className="brand-lockup">
          <span className="brand-mark">
            <Leaf className="size-5" />
          </span>
          <span>
            <span className="brand-title">HoLV Guide</span>
            <span className="brand-kicker">LEAF VALLEY FIELD NOTES</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="site-nav"
          className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-panel px-3 font-semibold text-ink shadow-sm"
        >
          <Menu className="size-5" />
          Menu
        </button>
      </header>

      {open ? (
        <button
          type="button"
          aria-label="Tutup menu"
          onClick={close}
          className="fixed inset-0 z-40 cursor-default bg-ink/45 backdrop-blur-[2px] lg:hidden"
        />
      ) : null}

      <aside
        id="site-nav"
        aria-label="Navigasi utama"
        className={cn(
          "site-sidebar fixed inset-y-0 left-0 z-50 flex w-72 flex-col gap-5 overflow-y-auto border-r px-4 pb-6 pt-7 transition-transform duration-200 motion-reduce:transition-none lg:visible lg:translate-x-0",
          open ? "visible translate-x-0" : "invisible -translate-x-full",
        )}
      >
        <div className="flex shrink-0 items-start justify-between gap-3 px-1">
          <Link href="/" onClick={close} className="brand-lockup min-w-0">
            <span className="brand-mark">
              <Leaf className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="brand-title">HoLV Guide</span>
              <span className="brand-kicker">LEAF VALLEY FIELD NOTES</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={close}
            aria-label="Tutup menu"
            className="grid size-10 shrink-0 place-items-center rounded-xl text-muted transition-colors hover:bg-wash hover:text-ink lg:hidden"
          >
            <X className="size-5" />
          </button>
        </div>

        <SeasonSwitch />

        <div className="shrink-0 space-y-2">
          <label className="nav-search">
            <Search className="size-4 shrink-0" aria-hidden="true" />
            <input
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari panduan..."
              aria-label="Cari halaman panduan"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Hapus pencarian"
                className="grid size-7 shrink-0 place-items-center rounded-md hover:bg-wash"
              >
                <X className="size-3.5" />
              </button>
            ) : null}
          </label>
          <p className="px-1 text-[0.68rem] leading-snug text-muted">
            Coba cari: tanaman, hadiah, event, atau tambang.
          </p>
        </div>

        <nav aria-label="Panduan" className="shrink-0 space-y-5">
          <div>
            <h2 className="nav-group__title">Mulai di sini</h2>
            <ul>
              <li>
                <Link
                  href="/"
                  onClick={close}
                  aria-current={isActive("/") ? "page" : undefined}
                  className={linkClass(isActive("/"))}
                >
                  <span className="nav-link__dot" aria-hidden="true" />
                  Beranda
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="nav-group__title">Personal space</h2>
            <ul>
              <li>
                <Link
                  href="/journal"
                  onClick={close}
                  aria-current={isActive("/journal") ? "page" : undefined}
                  className={linkClass(isActive("/journal"))}
                >
                  <span className="nav-link__dot" aria-hidden="true" />
                  <ClipboardList className="mr-2 size-4" />
                  Player journal
                </Link>
              </li>
            </ul>
          </div>

          {visibleGroups.map((group) => (
            <div key={group.title}>
              <h2 className="nav-group__title">{group.title}</h2>
              <ul className="space-y-0.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={linkClass(isActive(item.href))}
                    >
                      <span className="nav-link__dot" aria-hidden="true" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {visibleGroups.length === 0 ? (
            <div className="rounded-xl border border-dashed border-line bg-panel/70 px-3 py-4 text-sm text-muted">
              Tidak ada panduan yang cocok dengan “{query}”. Coba kata kunci yang lebih pendek.
            </div>
          ) : null}
        </nav>

        <div className="sidebar-footer mt-auto">
          <BookOpen className="sidebar-footer__icon mt-0.5 size-4" aria-hidden="true" />
          <p>
            Catatan pribadi untuk membantu perjalananmu di Leaf Valley. Hak cipta game milik
            Marvelous dan Natsume.
          </p>
        </div>
      </aside>
    </>
  );
}