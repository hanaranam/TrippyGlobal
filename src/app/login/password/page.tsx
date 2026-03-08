"use client";

import Link from "next/link";
import BackLink from "@/components/BackLink";
import { useState } from "react";

const GRADIENT = "linear-gradient(to right, #5468ff, #81d8d0)";

function EyeOffIcon({ className }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  );
}

function EyeIcon({ className }: { className?: string }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function PasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const hasPassword = password.length > 0;
  const hasConfirm = confirmPassword.length > 0;
  const passwordsMatch = password === confirmPassword;
  const bothFilled = hasPassword && hasConfirm;
  const canProceed = bothFilled && passwordsMatch;
  const confirmBorderColor =
    !hasConfirm ? "#404040" : passwordsMatch ? "#00B383" : "#EE544A";

  return (
    <main className="min-h-full flex flex-col bg-black px-6 pt-6 pb-10 relative">
      <BackLink
        href="/login/username"
        className="absolute left-6 top-6 flex items-center justify-center w-[26px] h-[26px] z-10"
        ariaLabel="Back"
      >
        <img src="/icons/backarrow.svg" alt="" width={26} height={26} />
      </BackLink>

      <div className="w-full max-w-[396px] mx-auto flex flex-col flex-1 pt-10">
        <h1 className="font-plus-jakarta font-bold text-[22px] text-white text-left w-full">
          Finish registering
        </h1>

        <div className="relative w-full mt-6">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            autoComplete="new-password"
            className="w-full py-3.5 pl-4 pr-12 rounded-[10px] bg-[#313131] text-white placeholder:text-white/50 font-plus-jakarta text-[16px] outline-none transition-[border-color] duration-200 border-2"
            style={{
              borderColor: hasPassword ? "#00B383" : "#404040",
            }}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 text-white/60 hover:text-white/90 transition-colors"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOffIcon />
            ) : (
              <EyeIcon />
            )}
          </button>
        </div>

        <div className="relative w-full mt-4">
          <input
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm Password"
            autoComplete="new-password"
            className="w-full py-3.5 pl-4 pr-12 rounded-[10px] bg-[#313131] text-white placeholder:text-white/50 font-plus-jakarta text-[16px] outline-none transition-[border-color] duration-200 border-2"
            style={{
              borderColor: confirmBorderColor,
            }}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword((s) => !s)}
            className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-8 h-8 text-white/60 hover:text-white/90 transition-colors"
            aria-label={
              showConfirmPassword ? "Hide password" : "Show password"
            }
          >
            {showConfirmPassword ? (
              <EyeOffIcon />
            ) : (
              <EyeIcon />
            )}
          </button>
        </div>

        <div className="mt-auto pt-10">
          <Link
            href={canProceed ? "/login/profile" : "#"}
            className="w-full block py-3.5 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] uppercase tracking-wide transition-all duration-200"
            style={
              canProceed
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
            NEXT
          </Link>
        </div>
      </div>
    </main>
  );
}
