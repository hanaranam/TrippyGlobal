"use client";

import { useNavigation } from "@/contexts/NavigationContext";

type BackLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
};

export default function BackLink({
  href,
  children,
  className,
  ariaLabel,
}: BackLinkProps) {
  const nav = useNavigation();

  if (!nav) {
    return (
      <a href={href} className={className} aria-label={ariaLabel}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={() => nav.navigateBack(href)}
      className={`${className ?? ""} appearance-none bg-transparent border-0 cursor-pointer p-0`}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
