"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { Lock, Mail, ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "reset">("login");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const configured = isSupabaseConfigured();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setInfo(null);

    if (!configured) {
      setError(
        "Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local."
      );
      return;
    }

    if (!email.trim()) {
      setError("Please enter your admin email address.");
      return;
    }

    setLoading(true);
    try {
      const supabase = createClient();

      if (mode === "reset") {
        const { error: resetError } = await supabase.auth.resetPasswordForEmail(
          email.trim(),
          {
            redirectTo: `${window.location.origin}/admin/login`,
          }
        );
        if (resetError) {
          setError(resetError.message);
        } else {
          setInfo(
            "Password recovery link sent. Please check your registered email inbox."
          );
        }
        return;
      }

      if (!password) {
        setError("Please enter your password.");
        return;
      }

      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError("Invalid email or password.");
        return;
      }

      router.push("/admin/dashboard");
      router.refresh();
    } catch {
      setError("Unable to reach authentication service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F2] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-[440px]">
        {/* Brand Header */}
        <div className="mb-8 flex flex-col items-center text-center">
          <Link href="/" className="inline-flex flex-col items-center">
            <Image
              src="/images/amar-logo.png"
              alt="AMAR Tours & Travels"
              width={150}
              height={64}
              className="h-[46px] w-auto object-contain"
              priority
            />
            <span className="mt-1 text-[9.5px] font-semibold tracking-[0.26em] text-[#064B38] uppercase">
              Admin Portal
            </span>
          </Link>
        </div>

        {/* Card */}
        <div className="rounded-[26px] border border-[#E9E1D4] bg-white p-8 shadow-[0_18px_48px_rgba(6,75,56,0.08)]">
          <div className="mb-6">
            <h1 className="font-serif text-[32px] font-semibold text-[#191919]">
              {mode === "login" ? "Administrator Sign In" : "Password Recovery"}
            </h1>
            <p className="mt-1 text-[13.5px] text-[#77716A]">
              {mode === "login"
                ? "Authorised staff only. No public registration is enabled."
                : "Enter your registered email to receive a reset link."}
            </p>
          </div>

          {!configured && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[#C49A43]/50 bg-[#FAF8F2] p-3.5 text-[12.5px] text-[#4A443D]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#A87520]" />
              <span>
                Database not connected yet. Copy <code>.env.example</code> to{" "}
                <code>.env.local</code> and add your Supabase project keys.
              </span>
            </div>
          )}

          {error && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-[13px] text-red-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {info && (
            <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-[13px] text-[#064B38]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{info}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="mb-1.5 block text-[12.5px] font-semibold text-[#2A2622]"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#77716A]" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="w-full rounded-xl border border-[#E9E1D4] bg-[#FAF8F2]/60 py-3 pl-10 pr-4 text-[14px] text-[#191919] outline-none focus:border-[#064B38] focus:bg-white"
                />
              </div>
            </div>

            {mode === "login" && (
              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-[12.5px] font-semibold text-[#2A2622]"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#77716A]" />
                  <input
                    id="admin-password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-[#E9E1D4] bg-[#FAF8F2]/60 py-3 pl-10 pr-4 text-[14px] text-[#191919] outline-none focus:border-[#064B38] focus:bg-white"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#064B38] px-6 py-3.5 text-[13.5px] font-semibold text-white transition-all hover:bg-[#053B2C] disabled:opacity-60 cursor-pointer"
            >
              {loading
                ? "Please wait..."
                : mode === "login"
                ? "Sign In"
                : "Send Recovery Link"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "reset" : "login");
                setError(null);
                setInfo(null);
              }}
              className="text-[13px] font-medium text-[#A87520] hover:text-[#191919] cursor-pointer"
            >
              {mode === "login" ? "Forgot your password?" : "Back to Sign In"}
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-[12.5px] text-[#77716A]">
          <Link href="/" className="hover:text-[#064B38]">
            &larr; Return to AMAR Tours &amp; Travels Website
          </Link>
        </p>
      </div>
    </div>
  );
}
