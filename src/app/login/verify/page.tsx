"use client";

import Link from "next/link";
import BackLink from "@/components/BackLink";
import { useSearchParams } from "next/navigation";
import { Suspense, useState, useRef, useCallback } from "react";

const GRADIENT = "linear-gradient(to right, #5468ff, #81d8d0)";
const CODE_LENGTH = 6;

function VerifyContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") ?? "";

  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const setDigit = useCallback((index: number, value: string) => {
    if (value.length > 1) {
      const chars = value.replace(/\D/g, "").slice(0, CODE_LENGTH).split("");
      setDigits((prev) => {
        const next = [...prev];
        chars.forEach((char, i) => {
          if (index + i < CODE_LENGTH) next[index + i] = char;
        });
        return next;
      });
      const nextFocus = Math.min(index + chars.length, CODE_LENGTH - 1);
      inputRefs.current[nextFocus]?.focus();
      return;
    }
    const char = value.replace(/\D/g, "").slice(-1);
    setDigits((prev) => {
      const next = [...prev];
      next[index] = char;
      return next;
    });
    if (char && index < CODE_LENGTH - 1) inputRefs.current[index + 1]?.focus();
  }, []);

  const handleKeyDown = useCallback(
    (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Backspace" && !digits[index] && index > 0) {
        inputRefs.current[index - 1]?.focus();
        setDigit(index - 1, "");
      }
    },
    [digits, setDigit]
  );

  const codeComplete = digits.every((d) => d !== "");

  return (
    <main className="min-h-full flex flex-col justify-center items-center bg-black px-6 py-10 relative">
      <BackLink
        href="/login"
        className="absolute left-6 top-10 flex items-center justify-center w-[26px] h-[26px] z-10"
        ariaLabel="Back to sign in"
      >
        <img src="/icons/backarrow.svg" alt="" width={26} height={26} />
      </BackLink>

      <div className="flex flex-col items-center w-full max-w-[396px]">
        <img
          src="/images/TrippyDarkLogo.png"
          alt="Trippy"
          width={193}
          height={58}
          className="w-[193px] h-auto object-contain"
        />

        <h1 className="font-plus-jakarta font-bold text-[22px] text-white text-left w-full mt-10">
          Check your email
        </h1>

        <p
          className="text-[14px] text-left w-full"
          style={{ marginTop: 8, color: "#989898" }}
        >
          We sent a 6-digit verification code to{" "}
          <span className="text-white font-medium">{email || "your email"}</span>
        </p>

        <div className="w-full mt-8 flex gap-3">
          {digits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              maxLength={6}
              value={digit}
              onChange={(e) => setDigit(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
              className="flex-1 min-w-0 h-12 rounded-[10px] bg-[#1a1a1a] border-2 border-[#404040] text-white font-plus-jakarta font-semibold text-[18px] text-center outline-none transition-[border-color,box-shadow] focus:border-transparent focus:shadow-[0_0_0_2px_#5468ff]"
              style={{
                ...(digit && {
                  borderColor: "transparent",
                  backgroundImage:
                    "linear-gradient(#1a1a1a, #1a1a1a), linear-gradient(to right, #5468ff, #81d8d0)",
                  backgroundOrigin: "padding-box, border-box",
                  backgroundClip: "padding-box, border-box",
                }),
              }}
            />
          ))}
        </div>

        <button
          type="button"
          className="mt-6 text-[14px] text-white/87 underline font-plus-jakarta text-left w-full"
        >
          Resend code
        </button>

        <Link
          href={codeComplete ? "/login/username" : "#"}
          className="w-full mt-8 py-3.5 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] uppercase tracking-wide transition-all duration-200"
          style={
            codeComplete
              ? {
                  background: GRADIENT,
                  color: "white",
                  boxShadow: "0 4px 4px 0 rgba(0,0,0,0.25)",
                }
              : {
                  background: "#fff",
                  color: "#000",
                  pointerEvents: "none",
                }
          }
        >
          Verify
        </Link>
      </div>
    </main>
  );
}

export default function VerifyPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-full flex flex-col justify-center items-center bg-black">
          <div className="text-white/60 font-plus-jakarta">Loading...</div>
        </main>
      }
    >
      <VerifyContent />
    </Suspense>
  );
}
