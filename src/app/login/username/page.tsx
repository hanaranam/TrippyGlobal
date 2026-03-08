"use client";

import Link from "next/link";
import BackLink from "@/components/BackLink";
import { useState } from "react";

const GRADIENT = "linear-gradient(to right, #5468ff, #81d8d0)";
const MIN_LENGTH = 3;

export default function UsernamePage() {
  const [username, setUsername] = useState("");
  const trimmed = username.trim();
  const isValid = trimmed.length >= MIN_LENGTH;

  return (
    <main className="min-h-full flex flex-col bg-black px-6 pt-6 pb-10 relative">
      <BackLink
        href="/login/verify"
        className="absolute left-6 top-6 flex items-center justify-center w-[26px] h-[26px] z-10"
        ariaLabel="Back"
      >
        <img src="/icons/backarrow.svg" alt="" width={26} height={26} />
      </BackLink>

      <div className="w-full max-w-[396px] mx-auto flex flex-col flex-1 pt-10">

        <h1 className="font-plus-jakarta font-bold text-[22px] text-white text-left w-full">
          Enter your username
        </h1>

        <div className="relative w-full mt-6">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="username"
            autoComplete="username"
            className="w-full py-3.5 pl-4 pr-12 rounded-[10px] bg-[#313131] text-white placeholder:text-white/50 font-plus-jakarta text-[16px] outline-none transition-[border-color] duration-200 border-2"
            style={{
              borderColor: isValid ? "#00B383" : "#404040",
            }}
          />
          {isValid && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center w-5 h-5">
              <img src="/icons/checkmark_filled.svg" alt="" width={20} height={20} />
            </span>
          )}
        </div>

        <p className="mt-3 text-[14px] text-white/87 text-left w-full">
          Must be at least {MIN_LENGTH} characters long
        </p>

        <div className="mt-auto pt-10">
          <Link
            href={isValid ? "/login/password" : "#"}
            onClick={() => {
              if (isValid && typeof window !== "undefined") {
                window.sessionStorage.setItem("signup_username", trimmed);
              }
            }}
            className="w-full block py-3.5 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] uppercase tracking-wide transition-all duration-200"
            style={
              isValid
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
