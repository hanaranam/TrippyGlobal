"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { NavigationContext } from "@/contexts/NavigationContext";

const NAV_BACK_KEY = "nav_direction";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const backHrefRef = useRef<string>("");
  const [exiting, setExiting] = useState(false);
  const [enterClass, setEnterClass] = useState("animate-slide-in-from-right");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const dir = sessionStorage.getItem(NAV_BACK_KEY);
    if (dir === "back") {
      setEnterClass("animate-slide-in-from-left");
      sessionStorage.removeItem(NAV_BACK_KEY);
    } else {
      setEnterClass("animate-slide-in-from-right");
    }
  }, [pathname]);

  useEffect(() => {
    if (!exiting) return;
    const t = setTimeout(() => {
      sessionStorage.setItem(NAV_BACK_KEY, "back");
      router.push(backHrefRef.current);
      setExiting(false);
    }, 350);
    return () => clearTimeout(t);
  }, [exiting, router]);

  const registerWrapper = useCallback((el: HTMLDivElement | null) => {
    (wrapperRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
  }, []);

  const navigateBack = useCallback((href: string) => {
    backHrefRef.current = href;
    setExiting(true);
  }, []);

  const value = { navigateBack, registerWrapper };

  return (
    <NavigationContext.Provider value={value}>
      <div
        ref={wrapperRef}
        key={pathname ?? ""}
        className={`h-full flex flex-col ${
          exiting ? "animate-slide-out-right" : enterClass
        }`}
      >
        {children}
      </div>
    </NavigationContext.Provider>
  );
}
