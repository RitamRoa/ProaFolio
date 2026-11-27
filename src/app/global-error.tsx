"use client";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#01090b] text-[#dfffe8] flex min-h-screen flex-col items-center justify-center p-4 font-mono">
        <h2 className="text-xl font-bold mb-4">Something went wrong!</h2>
        <button
          onClick={() => reset()}
          className="px-4 py-2 border border-[#715A5A] text-sm hover:bg-[#715A5A]/20 transition-colors cursor-pointer"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
