"use client";

import Link from "next/link";
import BackLink from "@/components/BackLink";
import { useState, useEffect } from "react";

const GRADIENT = "linear-gradient(to right, #5468ff, #81d8d0)";

function guessNameFromUsername(u: string): string {
  if (!u.trim()) return "";
  const parts = u.trim().split(/[._\s-]+/).filter(Boolean);
  return parts
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1).toLowerCase())
    .join(" ");
}

export default function ProfilePage() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const u = window.sessionStorage.getItem("signup_username") ?? "";
    setUsername(u);
    setName(guessNameFromUsername(u));
  }, []);

  return (
    <main className="min-h-full flex flex-col bg-black px-6 pt-6 pb-10 relative">
      <header className="relative flex items-center justify-center w-full max-w-[396px] mx-auto mb-8">
        <BackLink
          href="/login/password"
          className="absolute left-0 flex items-center justify-center w-[26px] h-[26px] z-10"
          ariaLabel="Back"
        >
          <img src="/icons/backarrow.svg" alt="" width={26} height={26} />
        </BackLink>
        <h1 className="font-plus-jakarta font-bold text-[22px] text-white text-center">
          Profile Setting
        </h1>
      </header>

      <div className="w-full max-w-[396px] mx-auto flex flex-col flex-1">
        <div className="flex flex-col items-center mt-6">
          <div
            className="w-28 h-28 rounded-full border-2 border-white overflow-hidden bg-[#313131] flex items-center justify-center shrink-0"
            style={{ minWidth: 112, minHeight: 112 }}
          >
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-white/50"
            >
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </div>
          <Link
            href="#"
            className="mt-3 font-plus-jakarta text-[14px] font-medium transition-colors hover:opacity-90"
            style={{ color: "#81d8d0" }}
          >
            Edit Cover
          </Link>
        </div>

        <div className="w-full mt-14 space-y-6">
          <div className="flex flex-col">
            <label className="font-plus-jakarta text-[14px] text-white/87 mb-1">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full py-3 bg-transparent text-white font-plus-jakarta text-[16px] outline-none border-b border-[#404040] focus:border-white/50 transition-colors placeholder:text-white/50"
              placeholder="Your name"
            />
          </div>
          <div className="flex flex-col">
            <label className="font-plus-jakarta text-[14px] text-white/87 mb-1">
              Username
            </label>
            <input
              type="text"
              value={username}
              readOnly
              tabIndex={-1}
              className="w-full py-3 bg-transparent text-white font-plus-jakarta text-[16px] outline-none border-b border-[#404040] cursor-default opacity-90"
              placeholder="username"
              aria-readonly="true"
            />
          </div>
        </div>

        <div className="mt-auto pt-10">
          <Link
            href="/login/complete"
            className="w-full block py-3.5 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] uppercase tracking-wide transition-opacity hover:opacity-95"
            style={{
              background: GRADIENT,
              color: "white",
              boxShadow: "0 4px 4px 0 rgba(0,0,0,0.25)",
            }}
          >
            REGISTER
          </Link>
        </div>
      </div>
    </main>
  );
}
