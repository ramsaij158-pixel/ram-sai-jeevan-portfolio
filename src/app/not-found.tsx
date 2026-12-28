import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-7 px-6 py-20 text-center">
      <p className="font-display text-sm tracking-[0.3em] text-purple-300">
        404 · A LITTLE OFF THE MAP
      </p>
      <h1>
        Let’s find our way back<span className="heading-dot">.</span>
      </h1>
      <p className="max-w-md text-sm text-slate-400">
        This page doesn’t exist. There are still plenty of ideas to explore in
        the portfolio.
      </p>
      <Link href="/" className="button button-primary">
        <ArrowLeft size={17} /> Back to the portfolio
      </Link>
    </main>
  );
}
