"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] py-14">
      <div className="mx-auto max-w-[460px] px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500 hover:text-[#0A0A0A] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Front Page</span>
        </Link>

        <div className="border border-neutral-300 border-t-4 border-t-[#0A0A0A] bg-[#F9F7F1] p-6 sm:p-8">
          <p className="font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#26619C] mb-1">
            READER &amp; INSTITUTIONAL ACCESS
          </p>
          <h1 className="text-2xl font-extrabold tracking-tight mb-2">
            Sign In to The Silk Road Wire
          </h1>
          <p className="text-xs text-neutral-600 mb-6 leading-relaxed">
            Enter your email to receive an instant sign-in link for saved articles and daily briefing preferences.
          </p>

          {sent ? (
            <div className="bg-[#FFFFFF] border border-neutral-300 p-4 text-sm text-neutral-800">
              Sign-in link sent to <strong>{email}</strong>. Check your inbox to continue.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="reader@domain.com"
                  className="w-full bg-[#FFFFFF] border border-neutral-300 focus:border-[#26619C] focus:outline-none px-3.5 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0A0A0A] hover:bg-[#26619C] text-white font-mono text-xs font-extrabold uppercase tracking-[0.18em] py-3 transition-colors"
              >
                Continue with Email
              </button>
            </form>
          )}

          <div className="mt-6 pt-4 border-t border-neutral-200 text-xs text-neutral-600 flex items-center justify-between">
            <span>New to The Silk Road Wire?</span>
            <Link href="/subscribe" className="font-bold text-[#26619C] hover:underline">
              Subscribe Free &rarr;
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
