"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface Props {
  src: string;
  alt: string;
  /** Teks di kotak pengganti saat gambar belum ada. Kosongkan untuk thumbnail kecil. */
  label?: string;
  className?: string;
  sizes?: string;
  contain?: boolean;
}

/**
 * Pakai key={src} di tempat pemanggilan bila src bisa berganti,
 * supaya status gagal-muat ikut di-reset.
 */
export default function GameImage({
  src,
  alt,
  label,
  className,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  contain = false,
}: Props) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={cn("relative overflow-hidden bg-wash", className)}>
      {failed ? (
        <div className="hatch absolute inset-0 flex items-center justify-center p-2 text-center text-sm text-muted">
          {label}
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          onError={() => setFailed(true)}
          className={contain ? "object-contain" : "object-cover object-top"}
        />
      )}
    </div>
  );
}
