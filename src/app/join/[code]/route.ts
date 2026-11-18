import { NextResponse } from "next/server";

/**
 * Link/QR di invito: ricorda il codice (non lo valida) e porta alla registrazione.
 * Il reindirizzamento è relativo: dietro un proxy (Render) `req.url` contiene l'indirizzo interno
 * (localhost:10000) e non va mai usato per costruire l'indirizzo di destinazione.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const clean = code.toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 24);
  const res = new NextResponse(null, { status: 307, headers: { Location: "/register" } });
  res.cookies.set("wm_code", clean, { httpOnly: true, sameSite: "lax", path: "/", maxAge: 3600 * 24 * 7 });
  return res;
}
