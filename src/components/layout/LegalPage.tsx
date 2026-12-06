import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen px-6 md:px-12 py-24 max-w-3xl mx-auto">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#6E6D6B] hover:text-[#222326] transition-colors"
      >
        <ArrowLeft size={14} aria-hidden="true" />
        Aethelgard
      </Link>

      <h1 className="font-serif text-4xl sm:text-5xl uppercase tracking-wider text-[#222326] mt-10 mb-3">
        {title}
      </h1>
      <p className="text-xs uppercase tracking-widest text-[#6E6D6B] mb-12">Last updated {updated}</p>

      <div className="space-y-6 text-sm leading-relaxed text-[#222326] [&_h2]:text-lg [&_h2]:tracking-wider [&_h2]:pt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_a]:underline [&_a]:underline-offset-2">
        {children}
      </div>
    </main>
  );
}
