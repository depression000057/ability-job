"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="flex items-center gap-1 text-text-secondary text-xs hover:text-gold transition-colors cursor-pointer"
    >
      <ArrowLeft className="w-4 h-4" />
      戻る
    </button>
  );
}
