"use server";

import { timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { gateCodes, db } from "@/db";
import { env } from "@/lib/env";
import { sendMail } from "@/lib/mail";
import { field } from "@/lib/flash";
import { GATE_COOKIE, gateCookieValue, hasGateAccess } from "@/lib/gate";

const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

/** Schermata d'accesso: controlla il codice. Con uso singolo, un codice già usato da un altro dispositivo non entra più. */
export async function enterCodeAction(fd: FormData) {
  const code = field(fd, "code").trim().toUpperCase();
  const fail = async (m: string) => {
    (await cookies()).set("wm_gate_err", m, { path: "/", maxAge: 30 });
    redirect("/");
  };
  if (!code) await fail("Inserisci il codice.");
  let id: string | null = null;
  if (env.accessMasterCode && same(code, env.accessMasterCode.toUpperCase())) id = "master";
  else {
    const [row] = await db.select().from(gateCodes).where(eq(gateCodes.code, code)).limit(1);
    if (!row || row.revoked) await fail("Codice non valido.");
    // chi ha già un cookie di questo codice rientra senza consumare un altro utilizzo
    const alreadyIn = (await hasGateAccess()) && (await cookies()).get(GATE_COOKIE)?.value?.startsWith(row!.id + ".");
    if (!alreadyIn) {
      if (row!.uses >= row!.maxUses) await fail("Questo codice è già stato usato. Chiedi un nuovo codice.");
      await db.update(gateCodes).set({ uses: row!.uses + 1, lastUsedAt: new Date() }).where(eq(gateCodes.id, row!.id));
      await sendMail("gate_access", env.infoEmail, { code: row!.code, label: row!.label || "(senza nome)", uses: String(row!.uses + 1), max: String(row!.maxUses), when: new Date().toLocaleString("it-IT", { timeZone: "Europe/Rome" }) });
    }
    id = row!.id;
  }
  (await cookies()).delete("wm_gate_err");
  (await cookies()).set(GATE_COOKIE, gateCookieValue(id!), { httpOnly: true, sameSite: "lax", secure: env.secureCookies, path: "/", maxAge: 60 * 60 * 24 * 60 });
  redirect("/");
}
