"use client";

import { useState } from "react";
import { ArrowRight, LoaderCircle } from "lucide-react";

export default function ConfirmEmailButton({ tokenHash }: { tokenHash: string }) {
  const [pending, setPending] = useState(false);

  function confirmEmail() {
    if (pending) return;
    setPending(true);
    const target = new URL("/auth/confirm", window.location.origin);
    target.searchParams.set("token_hash", tokenHash);
    target.searchParams.set("type", "email");
    window.location.assign(target.toString());
  }

  return (
    <button type="button" className="journal-primary w-full" onClick={confirmEmail} disabled={pending}>
      {pending ? <LoaderCircle className="size-4 animate-spin" /> : <ArrowRight className="size-4" />}
      {pending ? "Memverifikasi..." : "Verifikasi alamat email"}
    </button>
  );
}
