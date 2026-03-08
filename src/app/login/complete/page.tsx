"use client";

import Link from "next/link";

const GRADIENT = "linear-gradient(to right, #5468ff, #81d8d0)";

export default function CompletePage() {
  return (
    <main className="min-h-full flex flex-col bg-black px-6 pt-6 pb-10">
      <div className="flex flex-col flex-1 w-full max-w-[396px] mx-auto">
        <div className="flex-1 flex flex-col justify-center">
          <h1 className="font-plus-jakarta font-bold text-[22px] text-white text-center">
            You&apos;re all set!
          </h1>
          <p className="mt-3 text-[14px] text-white/87 text-center">
            Answer a few quick questions to personalize your experience, or skip for now.
          </p>
        </div>

        <div className="pt-10 flex flex-col">
          <Link
            href="/login/age"
            className="w-full block py-3.5 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] uppercase tracking-wide transition-opacity hover:opacity-95"
            style={{
              background: GRADIENT,
              color: "white",
              boxShadow: "0 4px 4px 0 rgba(0,0,0,0.25)",
            }}
          >
            Let&apos;s get started
          </Link>

          <Link
            href="/home"
            className="mt-4 text-[14px] font-plus-jakarta text-center transition-opacity hover:opacity-90"
            style={{ color: "#989898" }}
          >
            Answer next time
          </Link>
        </div>
      </div>
    </main>
  );
}
