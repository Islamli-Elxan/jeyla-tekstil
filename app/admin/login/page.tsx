"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function AdminLoginPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      router.push("/admin/dashboard");
    }, 600);
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream-50 p-6">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="block text-center font-display text-3xl text-charcoal-950"
        >
          Jeyla
        </Link>
        <p className="mt-2 text-center text-[10px] tracking-[0.3em] uppercase text-taupe-500">
          Admin Paneli
        </p>

        <div className="mt-10 border border-cream-200 bg-white p-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center bg-cream-100 text-bronze-600">
              <Lock className="h-4 w-4" />
            </span>
            <div>
              <h1 className="font-display text-2xl text-charcoal-950">Giriş</h1>
              <p className="text-xs text-taupe-500">Admin giriş kodunu daxil edin</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="code">Giriş kodu</Label>
              <Input
                id="code"
                type="password"
                required
                autoFocus
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="••••••••••••"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="w-full"
            >
              {loading ? "Yoxlanılır..." : "Daxil ol"}
            </Button>
          </form>

          <p className="mt-6 text-center text-[11px] text-taupe-500">
            Giriş kodunu unutmusunuz? Administrator ilə əlaqə saxlayın.
          </p>
        </div>

        <Link
          href="/"
          className="mt-8 block text-center text-xs text-taupe-500 hover:text-espresso-900 transition-colors"
        >
          ← Ana səhifəyə qayıt
        </Link>
      </div>
    </main>
  );
}
