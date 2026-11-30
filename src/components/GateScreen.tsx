import { enterCodeAction } from "@/app/actions/gate";

/** Schermata mostrata al posto del sito quando il collaudo è riservato. */
export function GateScreen({ error }: { error?: string }) {
  return (
    <main className="grid min-h-screen place-items-center bg-[#fdf3ee] px-4">
      <form action={enterCodeAction} className="w-full max-w-sm space-y-4 rounded-3xl bg-white p-8 shadow-lg">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Working Mom</p>
        <h1 className="text-2xl font-bold">Accesso riservato</h1>
        <p className="text-sm text-ink-600">Questa è una versione di prova su invito. Inserisci il codice che ti è stato inviato.</p>
        {error && <p role="alert" className="rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{error}</p>}
        <input name="code" required autoFocus autoComplete="off" placeholder="XXXX-XXXX" className="w-full rounded-lg border border-ink-200 px-4 py-3 text-center text-lg uppercase tracking-widest" />
        <button className="w-full rounded-lg bg-brand-600 px-4 py-3 text-sm font-medium text-white hover:bg-brand-700">Entra</button>
      </form>
    </main>
  );
}
