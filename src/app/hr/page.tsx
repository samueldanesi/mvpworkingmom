import Link from "next/link";
import { Badge, Button, Field, LinkButton, Notice, Sp, str } from "@/components/ui";
import { requireHr } from "@/lib/hr";
import { NEED_AREAS } from "@/lib/constants";
import { kpisForCompany } from "@/server/kpi";
import { impactSurveys } from "@/server/kpiSurveys";

export const metadata = { title: "Dashboard HR" };

const fmt = (v: number | null, unit: string) => (v === null ? "—" : `${v}${unit === "%" ? "%" : ""}`);

/** B-08: indicatori aggregati con filtri per periodo, sede e area tematica. Mai nomi né dati individuali (B-04). */
export default async function HrDashboard({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const { co } = await requireHr();
  const to = str(sp.to) ? new Date(str(sp.to)! + "T23:59:59") : new Date();
  const from = str(sp.from) ? new Date(str(sp.from)!) : new Date(to.getTime() - 90 * 86_400_000);
  const site = str(sp.site) || undefined;
  const area = str(sp.area) || undefined;
  const res = await kpisForCompany(co.id, { from, to, site, area });
  const imp = await impactSurveys(co.id);
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const main = res.kpis.filter((k) => !k.key.startsWith("K-15"));
  const gender = res.kpis.filter((k) => k.key.startsWith("K-15"));

  const it = (d: Date) => d.toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric" });
  const plain = main.filter((k) => !k.breakdown);
  const headline = plain.filter((k) => !k.suppressed && k.value !== null).slice(0, 4);
  const rest = main.filter((k) => !headline.includes(k));
  const panel = "rounded-2xl border border-ink-100 bg-white p-5 shadow-[0_1px_8px_rgba(43,34,72,0.05)]";
  const kicker = "text-[11px] font-semibold uppercase tracking-wider text-ink-500";

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-night-900 via-night-800 to-brand-600 p-6 text-white shadow-lg sm:p-8">
        <div aria-hidden className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/60">Programma Working Mom</p>
            <h1 className="mt-1 text-3xl font-bold !text-white">{co.name}</h1>
            <p className="mt-1 text-sm text-white/70">Dal {it(from)} al {it(to)}{site ? ` · ${site}` : ""}{area ? ` · ${NEED_AREAS[area]}` : ""}</p>
          </div>
          <LinkButton href="/hr/reports" variant="secondary" className="!border-white/30 !bg-white/10 !text-white hover:!bg-white/20">Report</LinkButton>
        </div>
        {headline.length > 0 && !res.belowThreshold && (
          <div className="relative mt-7 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/15 lg:grid-cols-4">
            {headline.map((k) => (
              <div key={k.key} className="bg-night-900/60 p-4 sm:p-5">
                <p className="text-3xl font-bold tracking-tight">{fmt(k.value, k.unit)}<span className="ml-1 text-sm font-medium text-white/60">{k.unit !== "%" ? k.unit : ""}</span></p>
                <p className="mt-1 text-xs leading-snug text-white/70">{k.label}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <Sp sp={sp} />

      <form className={`${panel} grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-5`} method="get">
        <Field label="Dal"><input type="date" name="from" defaultValue={iso(from)} /></Field>
        <Field label="Al"><input type="date" name="to" defaultValue={iso(to)} /></Field>
        <Field label="Sede"><select name="site" defaultValue={site ?? ""}><option value="">Tutte</option>{res.sites.map((s) => <option key={s}>{s}</option>)}</select></Field>
        <Field label="Area tematica"><select name="area" defaultValue={area ?? ""}><option value="">Tutte</option>{Object.entries(NEED_AREAS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Field>
        <Button className="w-full">Applica filtri</Button>
      </form>

      {res.belowThreshold && (
        <Notice tone="amber">
          Con questi filtri il gruppo ha meno di <strong>{res.kMin}</strong> persone con consenso: per tutelare l&apos;anonimato nessun indicatore viene mostrato. Allarga il periodo o rimuovi un filtro.
        </Notice>
      )}

      <section>
        <h2 className="mb-3 text-lg font-bold">Indicatori del programma</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((k) => (
            <div key={k.key} className={`${panel} flex flex-col`}>
              <div className="flex items-start justify-between gap-2">
                <p className={kicker}>{k.label}</p>
                {k.suppressed ? <Badge>Non mostrato</Badge> : <span className="rounded-md bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700">{k.key}</span>}
              </div>
              {k.breakdown ? (
                <ul className="mt-3 space-y-2 text-sm">
                  {k.breakdown.map((c) => (
                    <li key={c.label}>
                      <div className="flex justify-between"><span className="text-ink-700">{c.label}</span><span className="font-semibold text-ink-900">{c.suppressed ? "—" : `${c.value}%`}</span></div>
                      {!c.suppressed && <div className="mt-1 h-1.5 rounded-full bg-ink-100"><div className="h-1.5 rounded-full bg-brand-500" style={{ width: `${Math.min(100, Number(c.value) || 0)}%` }} /></div>}
                    </li>
                  ))}
                </ul>
              ) : (
                <>
                  <p className="mt-3 text-3xl font-bold tracking-tight text-ink-900">{fmt(k.value, k.unit)}{k.value !== null && k.unit !== "%" && <span className="ml-1 text-sm font-medium text-ink-500">{k.unit}</span>}</p>
                  {k.unit === "%" && k.value !== null && <div className="mt-3 h-1.5 rounded-full bg-ink-100"><div className="h-1.5 rounded-full bg-brand-500" style={{ width: `${Math.min(100, Number(k.value))}%` }} /></div>}
                </>
              )}
              {k.note && <p className="mt-2 text-xs text-ink-500">{k.note}</p>}
              <p className="mt-auto pt-3 text-[11px] leading-snug text-ink-400">{k.definition}{!k.suppressed && k.n > 0 && !k.breakdown ? ` · n=${k.n}` : ""}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">Survey di conciliazione</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {[imp.baseline, imp.impact].map((b, i) => (
            <div key={b.title} className={`${panel} border-t-4 ${i ? "border-t-teal-500" : "border-t-brand-500"}`}>
              <div className="flex items-center justify-between"><p className={kicker}>{b.title}</p>{b.suppressed && <Badge>Non mostrato</Badge>}</div>
              {b.suppressed ? <p className="mt-3 text-sm text-ink-500">Meno di {res.kMin} risposte: per tutelare l&apos;anonimato il dato non viene mostrato (risposte: {b.n}).</p> : (
                <dl className="mt-3 divide-y divide-ink-100 text-sm">
                  {b.lines.map((l) => <div key={l.label} className="flex justify-between gap-4 py-2"><dt className="text-ink-600">{l.label}</dt><dd className="font-semibold text-ink-900">{l.value}</dd></div>)}
                  <div className="pt-2 text-xs text-ink-500">Numerosità: {b.n}</div>
                </dl>
              )}
            </div>
          ))}
        </div>
      </section>

      {gender.length > 0 && (
        <section>
          <h2 className="mb-3 text-lg font-bold">Ripartizione per genere</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {gender.map((k) => (
              <div key={k.key} className={panel}>
                <p className={kicker}>{k.label}</p>
                {k.suppressed || !k.breakdown ? <p className="mt-2 text-sm text-ink-500">Non mostrato: celle sotto la soglia di anonimato.</p> : (
                  <ul className="mt-2 divide-y divide-ink-100 text-sm">{k.breakdown.map((c) => <li key={c.label} className="flex justify-between py-2"><span className="text-ink-700">{c.label}</span><span className="font-semibold text-ink-900">{c.suppressed ? "—" : `${c.value} ${k.unit}`}</span></li>)}</ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-brand-100 bg-brand-50 p-5 text-sm text-brand-900">
        <strong>Perché conviene.</strong> Le imprese certificate UNI/PdR 102:2026 accedono a un esonero contributivo fino all&apos;1% (massimo 50.000 € l&apos;anno, D.L. 62/2026) e a un contributo fino a 12.000 € sui costi della prima certificazione (UNI/PdR 192:2026 in vigore dal 14 aprile 2026). Questi indicatori forniscono le evidenze misurabili: la certificazione la rilascia un ente accreditato.
      </section>

      <p className="text-xs text-ink-500">Gli esiti riguardano solo chi usa il servizio e si autoseleziona: non provano un effetto sull&apos;intera popolazione aziendale. Definizioni complete nei <Link href="/hr/reports">report</Link>. Sezione 7.3 dell&apos;Allegato A: il collegamento puntuale tra indicatori e prassi UNI va concordato con un lead auditor.</p>
    </div>
  );
}
