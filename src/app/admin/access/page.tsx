import { desc } from "drizzle-orm";
import { accessCodeAction, createAccessCodesAction } from "@/app/actions/admin";
import { Button, Card, Field, PageHeader, Sp } from "@/components/ui";
import { db, gateCodes } from "@/db";
import { env } from "@/lib/env";
import { fmtDateTime } from "@/lib/format";
import { requireStaff } from "@/lib/guard";

export const metadata = { title: "Codici d'accesso" };

/** Codici per far provare il sito a persone invitate: uno per persona, revocabili in ogni momento. */
export default async function GateCodes({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  await requireStaff("staff.manage");
  const rows = await db.select().from(gateCodes).orderBy(desc(gateCodes.createdAt));
  const btn = (id: string, op: string, label: string) => (
    <form action={accessCodeAction} className="inline"><input type="hidden" name="id" value={id} /><input type="hidden" name="op" value={op} /><button className="text-xs text-brand-700 underline">{label}</button></form>
  );
  return (
    <>
      <PageHeader title="Codici d'accesso" />
      <Sp sp={sp} />
      {!env.accessGate && <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">La schermata con il codice è spenta: il sito è aperto a tutti. Per attivarla imposta ACCESS_GATE=1 su Render.</p>}
      <Card className="mb-4">
        <form action={createAccessCodesAction} className="flex flex-wrap items-end gap-3">
          <Field label="Quanti codici"><input type="number" name="count" min={1} max={50} defaultValue={5} className="w-24" /></Field>
          <Field label="Nome (facoltativo)" hint="Es. «Tester». Con più codici si numerano da soli."><input name="label" placeholder="Tester" /></Field>
          <Field label="Accessi per codice" hint="1 = una sola persona/dispositivo."><input type="number" name="maxUses" min={1} max={100} defaultValue={1} className="w-24" /></Field>
          <Button>Crea codici</Button>
        </form>
      </Card>
      <Card className="p-0">
        <table>
          <thead><tr><th>Codice</th><th>Nome</th><th>Utilizzi</th><th>Ultimo accesso</th><th>Stato</th><th></th></tr></thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id}>
                <td className="font-mono font-semibold tracking-wider">{c.code}</td>
                <td>{c.label || "—"}</td>
                <td>{c.uses} / {c.maxUses}</td>
                <td>{c.lastUsedAt ? fmtDateTime(c.lastUsedAt) : "mai"}</td>
                <td>{c.revoked ? "Revocato" : c.uses >= c.maxUses ? "Usato" : "Libero"}</td>
                <td className="space-x-3 whitespace-nowrap">{c.revoked ? btn(c.id, "restore", "Riattiva") : btn(c.id, "revoke", "Revoca")}{btn(c.id, "reset", "Azzera usi")}{btn(c.id, "delete", "Elimina")}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={6} className="text-ink-500">Nessun codice ancora.</td></tr>}
          </tbody>
        </table>
      </Card>
    </>
  );
}
