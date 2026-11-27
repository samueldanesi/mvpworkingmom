/**
 * Professionisti consigliati sotto ogni area di supporto (richiesta esplicita della Committente, fuori da Allegato A).
 * Profili dimostrativi (dati finti): in produzione si sostituiscono con gli specialisti reali approvati.
 * Formato: [nome, ruolo, frase breve].
 */
export type Pro = [name: string, role: string, line: string];

export const PROFESSIONISTI: Record<string, Pro[]> = {
  "sonno-del-neonato-e-del-bambino": [
    ["Chiara Neri", "Consulente del sonno infantile", "Routine rispettose dei bisogni di bambini e genitori, dai primi mesi ai 5 anni."],
    ["Dott.ssa Elena Gallo", "Pediatra", "Valuta se i risvegli sono nella norma e quando serve un approfondimento."],
    ["Dott.ssa Laura Bianchi", "Psicologa perinatale", "Sostiene i genitori quando la stanchezza pesa sul benessere e sulla coppia."],
  ],
  "allattamento-e-svezzamento": [
    ["Sara Colombo", "Consulente allattamento (IBCLC)", "Ti aiuta con attacco, dolore e poppate frequenti, senza ansia."],
    ["Dott.ssa Anna Riva", "Nutrizionista pediatrica", "Accompagna lo svezzamento con indicazioni chiare e adatte alla vostra famiglia."],
    ["Marta Fontana", "Ostetrica", "Segue mamma e bambino nelle prime settimane, anche a domicilio."],
  ],
  "gravidanza-e-post-partum": [
    ["Dott.ssa Laura Bianchi", "Psicologa e psicoterapeuta perinatale", "Baby blues, ansia e post-partum: un luogo sicuro dove parlarne."],
    ["Giorgia Villa", "Ostetrica", "Preparazione al parto e sostegno al ritorno a casa."],
    ["Dott.ssa Francesca Sala", "Fisioterapista del pavimento pelvico", "Recupero del corpo dopo il parto, con rispetto dei tuoi tempi."],
  ],
  "capricci-regole-e-crescita-emotiva": [
    ["Dott.ssa Silvia Moretti", "Psicologa dell'età evolutiva", "Capisce cosa c'è dietro la rabbia del bambino e come accompagnarlo."],
    ["Elisa Barbieri", "Pedagogista", "Regole e limiti con serenità, partendo dalla vostra quotidianità."],
    ["Dott. Andrea Conti", "Neuropsichiatra infantile", "Un parere specialistico quando un comportamento merita attenzione."],
  ],
  "rientro-al-lavoro-e-conciliazione-vita-lavoro": [
    ["Paolo Verdi", "Coach per il rientro al lavoro", "Riorganizza tempo, priorità e carico mentale dopo la maternità."],
    ["Dott.ssa Valentina Greco", "Psicologa del lavoro", "Ti aiuta a ritrovare il tuo ruolo professionale dopo il congedo."],
    ["Dott.ssa Claudia Longo", "Consulente del lavoro", "Chiarisce permessi, part-time e strumenti di conciliazione."],
  ],
  "inserimento-al-nido-e-a-scuola": [
    ["Elisa Barbieri", "Pedagogista", "Accompagna il distacco con strategie semplici per mattina e saluto."],
    ["Dott.ssa Silvia Moretti", "Psicologa dell'età evolutiva", "Legge le reazioni del bambino e sostiene il genitore."],
    ["Roberta Marchi", "Educatrice professionale", "Esperienza di nido e scuola dell'infanzia, vicina alle famiglie."],
  ],
  "carico-mentale-e-senso-di-colpa": [
    ["Dott.ssa Laura Bianchi", "Psicologa e psicoterapeuta perinatale", "Dal senso di colpa a un modo più gentile di stare nel ruolo di madre."],
    ["Paolo Verdi", "Coach", "Strumenti pratici per dividere il carico e ritrovare tempo per te."],
    ["Dott.ssa Irene Rinaldi", "Psicoterapeuta familiare", "Lavora con la famiglia su ruoli e aspettative."],
  ],
  "relazione-di-coppia-dopo-la-nascita-di-un-figlio": [
    ["Dott. Marco Rossi", "Psicologo, terapeuta di coppia", "Comunicazione, divisione dei carichi e co-genitorialità."],
    ["Dott.ssa Irene Rinaldi", "Psicoterapeuta familiare e di coppia", "Aiuta la coppia a ritrovarsi dopo l'arrivo di un figlio."],
    ["Dott.ssa Teresa Pagano", "Psicologa e sessuologa", "Intimità e desiderio nel post-partum, senza giudizio."],
  ],
  "rapporto-con-i-nonni-e-la-famiglia-allargata": [
    ["Dott.ssa Irene Rinaldi", "Psicoterapeuta familiare", "Mediazione tra generazioni e confini chiari con i nonni."],
    ["Elisa Barbieri", "Pedagogista", "Come condividere regole educative con chi aiuta nella cura."],
    ["Dott. Marco Rossi", "Psicologo di coppia", "Quando le tensioni con la famiglia allargata pesano sulla coppia."],
  ],
};
