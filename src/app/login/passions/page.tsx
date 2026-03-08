"use client";

import Link from "next/link";
import BackLink from "@/components/BackLink";
import { useState } from "react";

const GRADIENT = "linear-gradient(to right, #5468ff, #81d8d0)";

const OPTIONS = [
  "Cafe hopping",
  "Animal lover",
  "Friends",
  "Drinking",
  "Outdoors",
  "Sports",
  "Reading",
  "Self care",
  "Photography",
  "Fashion",
  "Cycling",
  "Picnicking",
  "Shopping",
  "Brunch",
  "Golf",
  "Movies",
  "Music",
  "Festivals",
  "Hiking",
  "Beach",
  "Studying",
  "Coffee",
  "Night Out",
];

export default function PassionsPage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (option: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(option)) next.delete(option);
      else next.add(option);
      return next;
    });
  };

  const canProceed = selected.size >= 3;

  return (
    <main className="min-h-full flex flex-col bg-black px-6 pt-6 pb-10 relative">
      <header className="relative flex items-center justify-between w-full max-w-[396px] mx-auto mb-6">
        <BackLink
          href="/login/food"
          className="flex items-center justify-center w-[26px] h-[26px] z-10"
          ariaLabel="Back"
        >
          <img src="/icons/backarrow.svg" alt="" width={26} height={26} />
        </BackLink>
        <Link
          href="/home"
          className="font-plus-jakarta font-semibold text-[14px] text-white uppercase z-10"
        >
          SKIP
        </Link>
      </header>

      <div className="w-full max-w-[396px] mx-auto flex flex-col flex-1">
        <h1 className="font-plus-jakarta font-bold text-[22px] text-white text-left w-full">
          My Passions
        </h1>
        <p className="mt-3 text-[14px] text-white/70 text-left w-full">
          Choose the interests you want Trippy to use for generating content.
          Choose minimum of three interests.
        </p>

        <div className="flex flex-wrap gap-3 mt-6">
          {OPTIONS.map((option) => {
            const isSelected = selected.has(option);
            return (
              <button
                key={option}
                type="button"
                onClick={() => toggle(option)}
                className="px-5 py-3 rounded-full font-plus-jakarta font-bold text-[16px] text-white border transition-all"
                style={{
                  background: isSelected ? GRADIENT : "#25282D",
                  borderColor: isSelected ? "transparent" : "#404040",
                }}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="mt-auto pt-10">
          <Link
            href={canProceed ? "/home" : "#"}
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
            Let&apos;s get started
          </Link>
        </div>
      </div>
    </main>
  );
}
