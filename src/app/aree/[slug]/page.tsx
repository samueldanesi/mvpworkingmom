import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/Shell";
import { LinkButton } from "@/components/ui";
import { AREE } from "@/lib/aree";
import { PROFESSIONISTI } from "@/lib/aree-professionisti";
import { Portrait } from "@/components/Illustrations";

export function generateStaticParams() {
  return AREE.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: AREE.find((a) => a.slug === slug)?.title ?? "Aree di supporto" };
}

export default async function AreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = AREE.find((x) => x.slug === slug);
  if (!a) notFound();
  const pros = PROFESSIONISTI[slug] ?? [];
  return (
    <PublicShell>
      <article className="mx-auto max-w-2xl space-y-5">
        <Link href="/aree" className="text-sm">← Tutte le aree di supporto</Link>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/img/aree/${slug}.jpg`} alt="" className="aspect-[16/9] w-full rounded-3xl object-cover" />
        <h1 className="text-4xl font-bold">{a.title}</h1>
        {a.lead && <p className="text-xl font-semibold text-night-800">{a.lead}</p>}
        {a.body.map((p) => <p key={p.slice(0, 24)} className="leading-relaxed text-ink-700">{p}</p>)}
        {pros.length > 0 && (
          <section className="pt-4" aria-labelledby="pro-consigliati">
            <h2 id="pro-consigliati" className="text-2xl font-bold">Professionisti consigliati per te</h2>
            <p className="mt-1 text-sm text-ink-600">Tre figure che si occupano di questo tema. Il primo colloquio di 20 minuti è gratuito.</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {pros.map(([name, role, line], i) => (
                <div key={name} className="flex flex-col rounded-2xl border border-ink-100 bg-white p-4 shadow-[0_2px_12px_rgba(28,24,48,0.05)]">
                  <Portrait i={i + slug.length} className="h-28 w-24 rounded-xl" />
                  <p className="mt-3 font-semibold text-ink-900">{name}</p>
                  <p className="text-xs font-medium text-brand-700">{role}</p>
                  <p className="mt-2 flex-1 text-sm text-ink-600">{line}</p>
                  <LinkButton href="/register" variant="secondary" className="mt-4 w-full justify-center">Prenota il colloquio</LinkButton>
                </div>
              ))}
            </div>
            <p className="mt-3 text-xs text-ink-500">Profili di esempio: i professionisti reali vengono mostrati dopo il questionario, in base a ciò che stai vivendo.</p>
          </section>
        )}
        <div className="rounded-3xl bg-blush-100 p-6">
          <h2 className="text-xl font-bold">I nostri professionisti</h2>
          <p className="mt-2 text-sm text-ink-700">Dopo un breve questionario ti proponiamo gli specialisti più adatti a ciò che stai vivendo. Il primo colloquio di 20 minuti è gratuito.</p>
          <LinkButton href="/register" className="mt-4">Trova il tuo specialista</LinkButton>
        </div>
      </article>
    </PublicShell>
  );
}
