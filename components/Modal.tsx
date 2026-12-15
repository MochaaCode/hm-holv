"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

// Memakai elemen <dialog> bawaan browser: Escape, penguncian fokus, dan
// backdrop sudah ditangani tanpa kode tambahan.
export default function Modal({ open, onClose, title, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-[min(92vw,60rem)] rounded-lg bg-panel p-0 text-ink backdrop:bg-ink/60"
    >
      <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-2">
        <h2 className="text-lg font-bold">{title}</h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup"
          className="grid size-11 place-items-center rounded-sm hover:bg-wash"
        >
          <X className="size-5" />
        </button>
      </div>
      <div className="max-h-[78vh] overflow-auto p-5">{open ? children : null}</div>
    </dialog>
  );
}
