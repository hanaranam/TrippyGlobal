"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const GRADIENT = "linear-gradient(to right, #5468ff, #81d8d0)";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const hasInput = email.trim().length > 0;

  return (
    <main className="min-h-full flex flex-col justify-center items-center bg-black px-6 py-10">
      <div className="flex flex-col items-center w-full max-w-[396px]">
        <Image
          src="/images/TrippyDarkLogo.png"
          alt="Trippy"
          width={193}
          height={58}
          className="w-[193px] h-auto object-contain"
        />

        <h1 className="font-plus-jakarta font-bold text-[22px] text-white text-left w-full mt-10">
          What&apos;s your email address?
        </h1>

        <div className="w-full mt-6">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full py-3.5 px-4 rounded-[10px] bg-[#1a1a1a] text-white placeholder:text-white/50 font-plus-jakarta text-[16px] outline-none transition-[border-color,box-shadow] duration-200"
            style={{
              border: hasInput ? "2px solid transparent" : "2px solid #404040",
              ...(hasInput && {
                backgroundImage:
                  "linear-gradient(#1a1a1a, #1a1a1a), linear-gradient(to right, #5468ff, #81d8d0)",
                backgroundOrigin: "padding-box, border-box",
                backgroundClip: "padding-box, border-box",
              }),
            }}
          />
        </div>

        <Link
          href={
            hasInput
              ? `/login/verify?email=${encodeURIComponent(email.trim())}`
              : "#"
          }
          className="w-full mt-6 py-3.5 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] uppercase tracking-wide transition-all duration-200"
          style={
            hasInput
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

        <p className="mt-6 text-[14px] text-white/87 text-center">
          Have an account?{" "}
          <Link href="/login" className="font-semibold text-white underline">
            Log in
          </Link>
        </p>

        <p className="mt-8 text-[14px] text-white/60">or</p>

        <div className="w-full mt-6 flex flex-col gap-3">
          <button
            type="button"
            className="social-login-btn w-full py-3.5 rounded-[10px] font-plus-jakarta font-semibold text-[14px] flex items-center justify-center gap-3"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0">
              <path
                d="M19.8 10.227c0-.709-.064-1.39-.182-2.045H10v3.868h5.382a4.6 4.6 0 01-1.996 3.018v2.51h3.232c1.891-1.742 2.982-4.305 2.982-7.35z"
                fill="#4285F4"
              />
              <path
                d="M10 20c2.7 0 4.964-.895 6.618-2.423l-3.232-2.509c-.895.6-2.04.955-3.386.955-2.605 0-4.81-1.76-5.595-4.123H1.064v2.59A9.996 9.996 0 0010 20z"
                fill="#34A853"
              />
              <path
                d="M4.405 11.918a5.99 5.99 0 010-3.827V5.5H1.064A9.996 9.996 0 000 10c0 1.605.386 3.12 1.064 4.5l3.34-2.59z"
                fill="#FBBC05"
              />
              <path
                d="M10 3.982c1.468 0 2.786.505 3.823 1.496l2.868-2.868C14.959 1.09 12.695 0 10 0 6.09 0 2.71 2.24 1.064 5.5l3.34 2.59C5.19 5.736 7.395 3.982 10 3.982z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>
          <button
            type="button"
            className="social-login-btn w-full py-3.5 rounded-[10px] font-plus-jakarta font-semibold text-[14px] flex items-center justify-center gap-3"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
            </svg>
            Continue with Apple
          </button>
        </div>
      </div>
    </main>
  );
}
