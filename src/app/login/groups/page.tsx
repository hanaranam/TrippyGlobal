"use client";

import Link from "next/link";
import BackLink from "@/components/BackLink";
import { useState } from "react";

const GRADIENT = "linear-gradient(to right, #5468ff, #81d8d0)";

const OPTIONS = [
  { id: "solo", label: "Solo", icon: "👤" },
  { id: "couple", label: "Couple", icon: "❤️" },
  { id: "friends", label: "Friends", icon: "👥" },
  { id: "family", label: "Family", icon: "👨‍👩‍👧‍👦" },
  { id: "pet", label: "With Pet", icon: "🐕" },
];

export default function GroupsPage() {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const hasSelection = selected.size > 0;

  return (
    <main className="min-h-full flex flex-col bg-black px-6 pt-6 pb-10 relative">
      <BackLink
        href="/login/age"
        className="absolute left-6 top-6 flex items-center justify-center w-[26px] h-[26px] z-10"
        ariaLabel="Back"
      >
        <img src="/icons/backarrow.svg" alt="" width={26} height={26} />
      </BackLink>

      <div className="w-full max-w-[396px] mx-auto flex flex-col flex-1 pt-10">
        <h1 className="font-plus-jakarta font-bold text-[22px] text-white text-left w-full">
          What groups do you hang out with?
        </h1>

        <div className="mt-6">
          <div className="grid grid-cols-3 gap-3">
            {OPTIONS.slice(0, 3).map((opt) => {
              const isSelected = selected.has(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggle(opt.id)}
                  className="flex flex-col items-center justify-center py-5 px-3 rounded-[40px] border-none transition-all min-h-[100px] text-center"
                  style={{
                    background: isSelected ? GRADIENT : "#25282D",
                    color: "#fff",
                  }}
                >
                  <span
                    className="font-inter font-bold mb-1.5 break-words"
                    style={{ fontSize: 30 }}
                    aria-hidden
                  >
                    {opt.icon}
                  </span>
                  <span className="font-plus-jakarta font-bold text-[16px] break-words">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex justify-center gap-3 mt-3">
            {OPTIONS.slice(3, 5).map((opt) => {
              const isSelected = selected.has(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggle(opt.id)}
                  className="flex flex-col items-center justify-center py-5 px-3 rounded-[40px] border-none transition-all min-h-[100px] text-center shrink-0"
                  style={{
                    background: isSelected ? GRADIENT : "#25282D",
                    color: "#fff",
                    width: "calc((100% - 1.5rem) / 3)",
                  }}
                >
                  <span
                    className="font-inter font-bold mb-1.5 break-words"
                    style={{ fontSize: 30 }}
                    aria-hidden
                  >
                    {opt.icon}
                  </span>
                  <span className="font-plus-jakarta font-bold text-[16px] break-words">
                    {opt.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-auto pt-10">
          <Link
            href={hasSelection ? "/login/food" : "#"}
            className="w-full block py-3.5 rounded-[10px] text-center font-plus-jakarta font-semibold text-[14px] uppercase tracking-wide transition-all duration-200"
            style={
              hasSelection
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
