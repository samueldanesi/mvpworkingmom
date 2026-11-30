const int = (v: string | undefined, d: number) => (v && !Number.isNaN(Number(v)) ? Number(v) : d);

export const env = {
  appUrl: process.env.APP_URL ?? process.env.RENDER_EXTERNAL_URL ?? "http://localhost:3000",
  isProd: process.env.NODE_ENV === "production",
  /** Cookie "Secure" solo se il sito è davvero in HTTPS (Safari li rifiuta su http://localhost). */
  secureCookies: (process.env.APP_URL ?? process.env.RENDER_EXTERNAL_URL ?? "").startsWith("https://"),
  /** Modalità dimostrativa: posta simulata visibile e strumenti di collaudo attivi anche con NODE_ENV=production. */
  /** Indirizzo che riceve l'avviso a ogni nuova registrazione. */
  infoEmail: process.env.INFO_EMAIL ?? "info@workingmom.it",
  /** Invio reale delle email via SMTP (es. casella Aruba). Se SMTP_HOST manca, le email restano solo nel registro. */
  smtp: process.env.SMTP_HOST
    ? {
        host: process.env.SMTP_HOST,
        port: int(process.env.SMTP_PORT, 465),
        secure: (process.env.SMTP_SECURE ?? (int(process.env.SMTP_PORT, 465) === 465 ? "1" : "0")) === "1",
        user: process.env.SMTP_USER ?? "",
        pass: process.env.SMTP_PASS ?? "",
        from: process.env.SMTP_FROM ?? process.env.SMTP_USER ?? "info@workingmom.it",
      }
    : null,
  /** Schermata con codice d'accesso davanti a tutto il sito (collaudo riservato). Il codice "master" entra sempre. */
  accessGate: process.env.ACCESS_GATE === "1",
  accessMasterCode: process.env.ACCESS_MASTER_CODE ?? "",
  demoMode: process.env.DEMO_MODE === "1",
  platformFeePct: int(process.env.PLATFORM_FEE_PCT, 30), // commissione sulle consulenze
  cancelNoticeHours: int(process.env.CANCEL_NOTICE_HOURS, 24), // U-11
  kMin: int(process.env.K_MIN, 10), // D-05
  paymentProvider: (process.env.PAYMENT_PROVIDER ?? "mock") as "mock" | "stripe",
  videoProvider: (process.env.VIDEO_PROVIDER ?? "mock") as "mock" | "whereby" | "google_meet",
  holdMinutes: 15, // tempo massimo per pagare una seduta prima che lo slot torni libero
  introMinutes: 20,
};

/** Ruoli per cui il 2FA è obbligatorio (P-06). */
export const TWO_FA_ROLES = ["specialist", "clinical_lead", "admin"] as const;
