"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ICONS: Record<string, string> = {
  "/hr": "M4 13h6V4H4v9zm0 7h6v-5H4v5zm9 0h7V11h-7v9zm0-16v5h7V4h-7z",
  "/hr/program": "M12 3l9 4.5-9 4.5-9-4.5L12 3zm-7 8.5l7 3.5 7-3.5M5 15.5l7 3.5 7-3.5",
  "/hr/codes": "M7 7h.01M3 5a2 2 0 012-2h6l9 9-8 8-9-9V5z",
  "/hr/credits": "M12 8c-2.2 0-4 .9-4 2s1.8 2 4 2 4 .9 4 2-1.8 2-4 2m0-10V6m0 12v-2M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  "/hr/surveys": "M9 5h10M9 12h10M9 19h10M4 5h.01M4 12h.01M4 19h.01",
  "/hr/events": "M8 3v3m8-3v3M4 9h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z",
  "/hr/reports": "M7 3h7l5 5v13H7V3zm7 0v5h5M10 13h6M10 17h6",
  "/hr/launch": "M5 15c-1 1-1.5 4-1.5 4s3-.5 4-1.5M14 4c3-1 6-1 6-1s0 3-1 6l-6 6-5-5 6-6zM9 11l-4 1 2-3M13 15l-1 4 3-2",
};

/** Menu laterale dell'area aziendale (barra orizzontale su schermi piccoli). */
export function HrNav({ items }: { items: { href: string; label: string }[] }) {
  const path = usePathname();
  return (
    <nav className="flex gap-1 overflow-x-auto px-3 py-2 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:px-4 lg:py-0 [&::-webkit-scrollbar]:hidden">
      {items.map((i) => {
        const on = i.href === "/hr" ? path === "/hr" : path.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            aria-current={on ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-medium no-underline transition hover:no-underline ${on ? "bg-white/15 !text-white" : "!text-white/65 hover:bg-white/10 hover:!text-white"}`}
          >
            <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d={ICONS[i.href] ?? ICONS["/hr"]} />
            </svg>
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}
