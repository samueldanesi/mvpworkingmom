import Link from "next/link";
import { AnnouncementBar, PublicShell } from "@/components/Shell";
import { LinkButton } from "@/components/ui";
import { Portrait, PhoneMockup, StepPreview } from "@/components/Illustrations";
import { getUser } from "@/lib/auth";
import { homeFor } from "@/lib/permissions";

export const metadata = { title: "Specialisti per la tua famiglia, online" };

// Il prezzo dipende dal percorso e dallo specialista (U-07): in home si dice solo "a partire da".
const PRICES: { id: string; name: string; blurb: string; first: string; firstMin: string; next: string; nextMin: string }[] = [
  { id: "percorsi", name: "Il costo del tuo percorso", blurb: "Il prezzo di ogni seduta dipende dal percorso scelto e dallo specialista: lo vedi nel suo profilo prima di prenotare.", first: "Gratis", firstMin: "20 minuti", next: "da 49 €", nextMin: "a partire da, in base al percorso scelto" },
];

const FAQS: [string, string][] = [
  ["Come funziona il percorso online?", "Rispondi a poche domande, ricevi 2-3 specialisti in linea con le tue esigenze e prenoti un colloquio gratuito di 20 minuti in videochiamata, dal sito o dall'app. Dopo decidi se proseguire, interrompere o cambiare specialista."],
  ["Quanto costa?", "Il primo colloquio è gratuito. Le sedute successive partono da 49 €. Se la tua azienda ha attivato Working Mom, le prime sedute sono incluse e hai uno sconto sulle successive."],
  ["La mia azienda può sapere che uso il servizio?", "No. L'azienda riceve solo report aggregati e anonimi, e solo quando il gruppo è abbastanza numeroso da non poter risalire a una persona. Chat e note restano solo tue e del tuo specialista."],
  ["Posso cambiare specialista?", "Sì, quando vuoi, gratuitamente e senza spiegazioni."],
  ["E se devo disdire?", "Puoi spostare o annullare senza costi fino a 24 ore prima. Oltre il preavviso la seduta resta a pagamento."],
  ["Va bene per le emergenze?", "No. Working Mom non è adatto a emergenze né a rischio per sé o per altri: in quel caso chiama il 112."],
];

export default async function Home() {
  const u = await getUser();
  const cta = u ? homeFor(u.role) : "/register";
  return (
    <PublicShell bare>
      <AnnouncementBar />

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#fdf3ee]">
        <div className="mx-auto grid max-w-7xl md:grid-cols-[1.05fr_1fr]">
          <div className="relative z-10 space-y-6 px-4 py-12 md:py-24 md:pl-8 lg:pl-12">
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-night-900 sm:text-5xl">
              Gli specialisti <span className="bg-gradient-to-r from-night-800 to-brand-500 bg-clip-text text-transparent">giusti</span> per la tua famiglia, quando ne hai bisogno
            </h1>
            <p className="max-w-lg text-lg text-ink-700">Working Mom ti mette in contatto con psicologi, logopedisti, consulenti del sonno e altri specialisti scelti con cura, per ogni fase della genitorialità.</p>
            <ul className="space-y-2.5 text-[17px] font-medium text-ink-800">
              {["Scegli tra psicologi, logopedisti, consulenti del sonno e altri specialisti", "Primo colloquio gratuito di 20 minuti", "Codice aziendale? Sedute incluse e report anonimi"].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-rose-400 text-[11px] font-bold text-white">✓</span>
                  {t}
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-5 pt-1">
              <LinkButton href={cta} className="!px-6 !py-3 !text-base">{u ? "Vai alla tua area" : "Inizia ora"}</LinkButton>
              <Link href={cta} className="border-b-2 border-ink-300 pb-0.5 font-semibold !text-ink-900 no-underline hover:border-brand-500 hover:no-underline">Prova il colloquio gratuito</Link>
            </div>
          </div>
          <div className="relative min-h-[260px] md:min-h-[520px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/home.jpg" alt="Una madre al lavoro con il suo bambino in braccio" className="absolute inset-0 h-full w-full object-cover object-[60%_center] md:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]" />
          </div>
        </div>
      </section>

      {/* DARK BAND */}
      <section className="bg-night-900 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center">
          <div className="-rotate-3 rounded-3xl border border-white/10 bg-night-800 p-8 shadow-[10px_10px_0_0_#5b4fa0]">
            <p className="text-xl font-semibold leading-snug">Psicologo, logopedista o consulente del sonno: a chi mi rivolgo?</p>
            <Link href="/faq" className="mt-4 inline-block !text-brand-300">Leggi le risposte</Link>
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold !text-white">Professionisti scelti con cura</h2>
            <p className="text-white/80">Collaboriamo solo con professionisti <strong className="text-white">qualificati e selezionati</strong>: iscrizione all&apos;albo o all&apos;associazione, polizza RC e almeno tre anni di esperienza clinica.</p>
            <p className="text-white/80">Ogni candidatura è valutata dal responsabile clinico, che supervisiona la qualità e gestisce le segnalazioni.</p>
          </div>
        </div>
      </section>

      {/* STANDARD */}
      <section className="bg-brand-50 py-8">
        <p className="mb-4 text-center font-semibold text-ink-900">Pensato per aziende e famiglie</p>
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 text-lg font-bold text-ink-400">
          {["UNI/PdR 125:2022", "UNI/PdR 192:2026", "GDPR · dati in UE", "Società Benefit"].map((t) => <span key={t}>{t}</span>)}
        </div>
      </section>

      {/* COME FUNZIONA */}
      <section id="come-funziona" className="scroll-mt-20 bg-blush-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-14 flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-bold">Come funziona</h2>
            <LinkButton href={cta}>Inizia ora</LinkButton>
          </div>
          <div className="grid gap-x-6 gap-y-14 md:grid-cols-3">
            {([
              [1, "Parlaci di te", "Compila un breve questionario riservato: ci aiuterà a capire di cosa hai bisogno, tra sonno, rientro al lavoro, carico mentale, coppia e altro."],
              [2, "Scegli il tuo specialista", "In base alle tue risposte ti proponiamo due o tre specialisti. Guardi il profilo e gli orari disponibili e scegli tu con chi sentirti più a tuo agio."],
              [3, "Conoscetevi, e decidete insieme", "Un colloquio gratuito di venti minuti per conoscervi, senza impegno. Se non ti convince, puoi smettere o cambiare specialista quando vuoi, senza costi."],
            ] as const).map(([n, t, d]) => (
              <div key={n} className="relative flex flex-col rounded-3xl border border-ink-100 bg-white pt-10 shadow-[0_2px_16px_rgba(28,24,48,0.06)]">
                <span className="absolute left-6 top-0 -translate-y-1/2 grid h-12 w-12 place-items-center rounded-full bg-brand-600 text-xl font-bold text-white ring-4 ring-blush-50">{n}</span>
                <div className="px-6">
                  <h3 className="text-xl font-bold text-ink-900">{t}</h3>
                  <p className="mt-3 text-ink-600">{d}</p>
                </div>
                <div className="mt-auto overflow-hidden rounded-b-3xl"><StepPreview n={n} /></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AREE DI INTERVENTO */}
      <section className="bg-blush-100">
        <div className="mx-auto max-w-6xl space-y-4 px-4 py-14 text-center">
          <h2 className="text-3xl font-bold">Ogni genitore ha la sua storia. Noi ci siamo.</h2>
          <p className="mx-auto max-w-2xl text-ink-700">Notti senza sonno, allattamento, svezzamento, capricci, rientro al lavoro, senso di colpa: costruiamo insieme il percorso adatto a ciò che stai vivendo con tuo figlio.</p>
          <LinkButton href="/aree" variant="secondary">Scopri le aree di intervento</LinkButton>
        </div>
      </section>

      {/* PREZZI */}
      <section id="prezzi" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-16">
        <h2 className="mb-6 text-3xl font-bold">Quanto costa</h2>
        <div className="mb-8 flex flex-wrap gap-2">
          {PRICES.map((p) => <a key={p.id} href={`#p-${p.id}`} className="rounded-xl bg-ink-50 px-4 py-2 text-sm font-medium !text-ink-800 no-underline hover:bg-brand-50 hover:no-underline">{p.name}</a>)}
        </div>
        <div className="space-y-14">
          {PRICES.map((p, idx) => (
            <div key={p.id} id={`p-${p.id}`} className="grid scroll-mt-24 gap-8 md:grid-cols-2 md:items-center">
              <div className="space-y-5">
                <h3 className="text-3xl font-bold">{p.name}</h3>
                <p className="text-ink-600">{p.blurb}</p>
                <div className="grid max-w-sm grid-cols-2 items-end gap-y-5">
                  <div><p className="font-semibold">Primo colloquio</p><p className="text-sm text-ink-500">⏱ {p.firstMin}</p></div>
                  <p className="text-3xl font-bold text-night-700">{p.first}</p>
                  <div><p className="font-semibold">Sedute successive</p><p className="text-sm text-ink-500">⏱ {p.nextMin}</p></div>
                  <p className="text-4xl font-bold text-night-900">{p.next}</p>
                </div>
                <div className="flex items-center gap-5"><LinkButton href={cta}>Inizia dal questionario</LinkButton></div>
              </div>
              <PhoneMockup />
            </div>
          ))}
        </div>
      </section>

      {/* APP */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center">
        <PhoneMockup className="order-2 md:order-1" />
        <div className="order-1 space-y-4 md:order-2">
          <div className="flex gap-2">{["Sedute", "Chat", "Diario"].map((t) => <span key={t} className="rounded-full bg-night-900 px-4 py-1.5 text-sm font-semibold text-white">{t}</span>)}</div>
          <h2 className="text-3xl font-bold">Tutto in un'unica app</h2>
          <p className="text-ink-600">Prenota, sposta o disdici gli appuntamenti con pochi tocchi, scrivi al tuo specialista, condividi documenti e tieni il tuo diario.</p>
        </div>
      </section>

      {/* TRE COSE */}
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="mb-8 text-3xl font-bold">Cosa trovi in più</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            ["Ovunque tu sia", "Le sedute si fanno in videochiamata, dall'app o dal sito. Servono solo un posto tranquillo e una buona connessione."],
            ["Assistenza", "Se hai bisogno, apri un ticket: ti rispondiamo entro i tempi dichiarati. Trovi anche una pagina di domande frequenti."],
            ["Anche per la tua azienda", "Un codice aziendale per i dipendenti, con report aggregati e anonimi utili per le certificazioni."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl bg-blush-100 p-6"><h3 className="text-lg font-bold">{t}</h3><p className="mt-2 text-ink-700">{d}</p>{t === "Anche per la tua azienda" && <Link href="/aziende" className="mt-3 inline-block font-semibold">Scopri il canale aziende</Link>}</div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-32">
        <h2 className="mb-6 text-3xl font-bold">Domande frequenti</h2>
        <div className="divide-y divide-ink-100 rounded-3xl border border-ink-100">
          {FAQS.map(([q, a]) => (
            <details key={q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-ink-900 [&::-webkit-details-marker]:hidden">{q}<span className="text-xl text-brand-600 transition group-open:rotate-45">+</span></summary>
              <p className="mt-3 text-ink-600">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* BARRA CTA FISSA */}
      <div className="no-print pointer-events-none fixed inset-x-0 bottom-0 z-20 flex justify-center bg-night-900 py-3">
        <Link href={cta} className="pointer-events-auto rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold !text-white no-underline hover:bg-brand-700 hover:no-underline">Inizia ora</Link>
      </div>
    </PublicShell>
  );
}
