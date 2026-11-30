import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { eq } from "drizzle-orm";
import { gateCodes, db } from "@/db";
import { env } from "@/lib/env";

const COOKIE = "wm_gate";

const sign = (v: string) => createHmac("sha256", process.env.AUTH_SECRET ?? "dev").update("gate:" + v).digest("hex");

export function gateCookieValue(id: string) {
  return `${id}.${sign(id)}`;
}

/** Vero se il sito è libero o il visitatore ha un cookie d'accesso valido (codice non revocato). */
export async function hasGateAccess(): Promise<boolean> {
  if (!env.accessGate) return true;
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return false;
  const [id, mac] = raw.split(".");
  if (!id || !mac) return false;
  const expected = Buffer.from(sign(id));
  const given = Buffer.from(mac);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return false;
  if (id === "master") return !!env.accessMasterCode;
  const [row] = await db.select().from(gateCodes).where(eq(gateCodes.id, id)).limit(1);
  return !!row && !row.revoked;
}

export const GATE_COOKIE = COOKIE;

/** Codice leggibile e facile da dettare: 4+4 caratteri senza ambiguità (niente 0/O, 1/I). */
export function newCode() {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = () => abc[randomInt(abc.length)];
  return Array.from({ length: 4 }, pick).join("") + "-" + Array.from({ length: 4 }, pick).join("");
}
