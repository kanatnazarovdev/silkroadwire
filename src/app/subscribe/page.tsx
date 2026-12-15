"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export default function SubscribePage() {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("Institutional / Finance");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] py-12 sm:py-16">
      <div className="mx-auto max-w-[680px] px-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-500 hover:text-[#0A0A0A] mb-8"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Front Page</span>
        </Link>

        <div className="border-t-4 border-[#26619C] bg-[#F9F7F1] p-6 sm:p-10 border border-neutral-300">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#26619C] mb-2">
            06:00 EST / 16:00 ASTANA • DAILY BRIEFING
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] mb-3">
            The Morning Wire
          </h1>
          <p className="text-sm sm:text-base text-neutral-700 leading-relaxed mb-6">
            Corroborated geopolitical, energy, and Middle Corridor trade intelligence covering Kazakhstan, Uzbekistan, Kyrgyzstan, Tajikistan, and Turkmenistan—delivered before Western and Eurasian markets open.
          </p>

          {submitted ? (
            <div className="bg-[#FFFFFF] border border-emerald-300 p-6 space-y-2">
              <div className="flex items-center gap-2 text-emerald-800 font-bold">
                <CheckCircle2 className="h-5 w-5" />
                <span>Subscription Confirmed</span>
              </div>
              <p className="text-sm text-neutral-700">
                <strong>{email}</strong> has been added to The Morning Wire distribution list ({role}).
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Work or Personal Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                  className="w-full bg-[#FFFFFF] border border-neutral-300 focus:border-[#26619C] focus:outline-none px-4 py-3 text-sm"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Sector Focus
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-[#FFFFFF] border border-neutral-300 focus:border-[#26619C] focus:outline-none px-4 py-3 text-sm"
                >
                  <option>Institutional / Finance</option>
                  <option>Energy, Mining &amp; Infrastructure</option>
                  <option>Policy, Diplomacy &amp; Research</option>
                  <option>Logistics &amp; Trade</option>
                  <option>General Reader</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#0A0A0A] hover:bg-[#26619C] text-white font-mono text-xs font-extrabold uppercase tracking-[0.18em] py-3.5 transition-colors"
              >
                Subscribe to The Morning Wire
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
