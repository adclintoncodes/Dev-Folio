import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function DemosLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-paper-50 text-ink-950">
      <div className="sticky top-0 z-50 shrink-0 border-b border-ink-900/10 bg-paper-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2.5 sm:px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-800 hover:text-crimson"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <span className="text-xs font-medium uppercase tracking-wider text-ink-700/50">
            Live static demo
          </span>
        </div>
      </div>
      {children}
    </div>
  );
}
