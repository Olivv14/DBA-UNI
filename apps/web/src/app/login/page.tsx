"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";
import { useAuthStore } from "@/lib/stores";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@zenbytes.com");
  const [password, setPassword] = useState("admin123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore((s) => s.setAuth);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await authApi.login(email, password);
      setAuth(res.accessToken, res.user);
      router.push("/dashboard");
    } catch {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm border border-outline-variant rounded-lg p-6 bg-surface-container-low">
        <h1 className="text-xl font-semibold text-on-surface mb-1">Zenbytes ERP</h1>
        <p className="text-sm text-on-surface-variant mb-6">Sign in to continue</p>
        {error && <p className="text-sm text-error mb-4">{error}</p>}
        <label className="block text-xs text-on-surface-variant mb-1">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface text-sm"
        />
        <label className="block text-xs text-on-surface-variant mb-1">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 px-3 py-2 rounded border border-outline-variant bg-surface text-on-surface text-sm"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full py-2 rounded bg-primary text-on-primary font-medium text-sm hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
