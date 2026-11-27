import Link from "next/link";
import { and, count, eq, isNull } from "drizzle-orm";
import { db, notifications } from "@/db";
import { logoutAction } from "@/app/actions/auth";
import { HrNav } from "@/components/HrNav";
import { Logo } from "@/components/ui";
import { requireHr } from "@/lib/hr";
import { navFor } from "@/lib/nav";

export const dynamic = "force-dynamic";

/** Area aziendale: menu laterale scuro e barra superiore, per un aspetto da cruscotto uniforme su tutte le pagine HR. */
export default async function HrLayout({ children }: { children: React.ReactNode }) {
  const { u, co } = await requireHr();
  const [{ n }] = await db.select({ n: count() }).from(notifications).where(and(eq(notifications.userId, u.id), isNull(notifications.readAt)));
  const initials = (u.fullName ?? u.email).split(/[\s@]/).filter(Boolean).slice(0, 2).map((s) => s[0]!.toUpperCase()).join("");
  return (
    <div className="min-h-screen bg-[#f6f5fa] lg:flex">
      <aside className="no-print bg-night-900 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col">
        <div className="flex items-center justify-between px-5 py-4 lg:py-6">
          <Logo light href="/hr" className="h-8" />
        </div>
        <div className="hidden px-5 pb-4 lg:block">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-white/40">Azienda</p>
          <p className="mt-0.5 truncate text-sm font-semibold text-white">{co.name}</p>
        </div>
        <div className="lg:flex-1 lg:overflow-y-auto"><HrNav items={navFor("hr")} /></div>
        <div className="hidden border-t border-white/10 p-4 lg:block">
          <p className="text-[11px] leading-snug text-white/45">Dati aggregati e anonimi. L&apos;azienda non vede mai chi usa il servizio.</p>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="no-print sticky top-0 z-30 flex items-center justify-end gap-3 border-b border-ink-100 bg-white/90 px-4 py-3 backdrop-blur lg:px-8">
          <Link href="/notifications" className="rounded-full px-3 py-1.5 text-sm font-medium text-ink-700 no-underline hover:bg-brand-50 hover:no-underline">
            Notifiche{n > 0 && <span className="ml-1.5 rounded-full bg-brand-600 px-1.5 text-xs text-white">{n}</span>}
          </Link>
          <span className="flex items-center gap-2 text-sm text-ink-700">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white">{initials}</span>
            <span className="hidden sm:inline">{u.fullName ?? u.email}</span>
          </span>
          <form action={logoutAction}>
            <button className="rounded-full border border-ink-200 px-4 py-1.5 text-sm font-medium text-ink-700 hover:bg-ink-50">Esci</button>
          </form>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
