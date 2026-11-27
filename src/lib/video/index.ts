import { env } from "@/lib/env";

/**
 * U-09 / P-07 / T-04: fornitore video con server in UE, senza registrazione.
 * - mock   : pagina interna /call/[id] con anteprima camera (per sviluppo e collaudo senza account)
 * - whereby: Whereby Embedded (server UE, GDPR). NON testato con chiavi reali.
 * - google_meet: crea un evento su Google Calendar con link Google Meet (API Calendar, conferenceData).
 *   NON testato con credenziali reali. Serve un account di servizio con delega a livello di dominio
 *   (Google Workspace): GOOGLE_SERVICE_ACCOUNT_JSON, GOOGLE_IMPERSONATE (email dell'organizzatore),
 *   GOOGLE_CALENDAR_ID (di solito "primary"). Senza queste variabili si usa la stanza simulata interna.
 *   Nota privacy: con Meet i dati della videochiamata sono trattati da Google (P-07 chiede server in UE
 *   e nessuna registrazione): va valutato con il DPO.
 */
export type Room = { provider: string; roomUrl: string; hostUrl: string };

export async function createRoom(a: { id: string; startsAt: Date; endsAt: Date }): Promise<Room> {
  if (env.videoProvider === "whereby" && process.env.WHEREBY_API_KEY) {
    const res = await fetch("https://api.whereby.dev/v1/meetings", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.WHEREBY_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        isLocked: true,
        roomNamePrefix: "wm",
        roomMode: "normal",
        startDate: a.startsAt.toISOString(),
        endDate: new Date(a.endsAt.getTime() + 30 * 60_000).toISOString(),
        fields: ["hostRoomUrl"],
        recording: { type: "none" }, // P-07: nessuna registrazione
      }),
    });
    if (!res.ok) throw new Error(`Whereby: ${res.status}`);
    const j = (await res.json()) as { roomUrl: string; hostRoomUrl: string };
    return { provider: "whereby", roomUrl: j.roomUrl, hostUrl: j.hostRoomUrl };
  }
  if (env.videoProvider === "google_meet" && process.env.GOOGLE_SERVICE_ACCOUNT_JSON && process.env.GOOGLE_IMPERSONATE) {
    const link = await createMeetEvent(a);
    return { provider: "google_meet", roomUrl: link, hostUrl: link };
  }
  const url = `${env.appUrl}/call/${a.id}`;
  return { provider: "mock", roomUrl: url, hostUrl: url };
}

/** Evento Google Calendar con videochiamata Meet. Titolo neutro: nessun dato sulla persona né sul motivo. */
async function createMeetEvent(a: { id: string; startsAt: Date; endsAt: Date }): Promise<string> {
  const { SignJWT, importPKCS8 } = await import("jose");
  const sa = JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_JSON!) as { client_email: string; private_key: string };
  const now = Math.floor(Date.now() / 1000);
  const assertion = await new SignJWT({ scope: "https://www.googleapis.com/auth/calendar.events", sub: process.env.GOOGLE_IMPERSONATE })
    .setProtectedHeader({ alg: "RS256", typ: "JWT" })
    .setIssuer(sa.client_email)
    .setAudience("https://oauth2.googleapis.com/token")
    .setIssuedAt(now)
    .setExpirationTime(now + 3000)
    .sign(await importPKCS8(sa.private_key, "RS256"));
  const tok = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion }),
  });
  if (!tok.ok) throw new Error(`Google OAuth: ${tok.status}`);
  const { access_token } = (await tok.json()) as { access_token: string };
  const cal = encodeURIComponent(process.env.GOOGLE_CALENDAR_ID ?? "primary");
  const res = await fetch(`https://www.googleapis.com/calendar/v3/calendars/${cal}/events?conferenceDataVersion=1`, {
    method: "POST",
    headers: { Authorization: `Bearer ${access_token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      summary: "Working Mom · appuntamento",
      start: { dateTime: a.startsAt.toISOString() },
      end: { dateTime: a.endsAt.toISOString() },
      conferenceData: { createRequest: { requestId: a.id, conferenceSolutionKey: { type: "hangoutsMeet" } } },
    }),
  });
  if (!res.ok) throw new Error(`Google Calendar: ${res.status}`);
  const ev = (await res.json()) as { hangoutLink?: string };
  if (!ev.hangoutLink) throw new Error("Google Calendar: nessun link Meet");
  return ev.hangoutLink;
}
