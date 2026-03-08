"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App error:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-white text-center">
      <h1 className="text-xl font-bold text-red-400">Something went wrong</h1>
      <p className="mt-2 text-sm text-white/80 max-w-md">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-6 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm"
      >
        Try again
      </button>
    </div>
  );
}
