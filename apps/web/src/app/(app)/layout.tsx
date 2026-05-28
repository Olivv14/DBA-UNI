"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { AppShell } from "@/components/shell/AppShell";
import { useAuthStore } from "@/lib/stores";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((s) => s.token);
  const router = useRouter();

  useEffect(() => {
    const stored = localStorage.getItem("zenbytes_token");
    if (!token && !stored) router.replace("/login");
  }, [token, router]);

  if (!token && typeof window !== "undefined" && !localStorage.getItem("zenbytes_token")) {
    return null;
  }

  return <AppShell>{children}</AppShell>;
}
