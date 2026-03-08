"use client";

import Link from "next/link";
import BackLink from "@/components/BackLink";
import { useState } from "react";

const GRADIENT = "linear-gradient(to right, #5468ff, #81d8d0)";
const OPTIONS = ["10's", "20's", "30's", "40+"];

export default function AgePage() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <main className="min-h-full flex flex-col bg-black px-6 pt-6 pb-10 relative">
      <BackLink
        href="/login/complete"
        className="absolute left-6 top-6 flex items-center justify-center w-[26px] h-[26px] z-10"
        ariaLabel="Back"
      >
        <img src="/icons/backarrow.svg" alt="" width={26} height={26} />
      </BackLink>

      <div className="w-full max-w-[396px] mx-auto flex flex-col flex-1 pt-10">
        <h1 className="font-plus-jakarta font-bold text-[22px] text-white text-left w-full">
          What&apos;s your age group?
        </h1>

        <div className="flex flex-col gap-3 mt-6">
          {OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setSelected(option)}
              className="w-full py-3.5 px-4 rounded-[40px] flex items-center justify-center font-plus-jakarta font-bold text-[16px] text-white border-none transition-all"
              style={{
                background: selected === option ? GRADIENT : "#25282D",
              }}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mt-auto pt-10">
          <Link
            href={selected ? "/login/groups" : "#"}
            className="w-full block py-3.5 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] uppercase tracking-wide transition-all duration-200"
            style={
              selected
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
