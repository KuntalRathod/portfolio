"use client";

import { useRouter } from "next/navigation";

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="marker-link font-mono text-[0.72rem] uppercase tracking-[0.16em] text-ink-soft hover:text-ink"
    >
      ← back
    </button>
  );
}
