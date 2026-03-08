"use client";

import { createContext, useContext, useRef, useCallback } from "react";

type NavigationContextValue = {
  navigateBack: (href: string) => void;
  registerWrapper: (el: HTMLDivElement | null) => void;
};

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function useNavigation() {
  const ctx = useContext(NavigationContext);
  return ctx;
}

export { NavigationContext };
