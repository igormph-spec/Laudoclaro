// Fonte única de verdade dos planos do LaudoClaro.
// Usada pelo checkout (criar-pagamento) e pelo webhook (creditar após pagamento).
// NUNCA duplicar estes valores em outro arquivo.

export const PLANOS = {
  avulso: {
    titulo: 'LaudoClaro — 1 laudo',
    tituloMensal: 'LaudoClaro Avulso - 1 laudo',
    preco: 9.90, creditos: 1,
  },
  pacote3: {
    titulo: 'LaudoClaro — Pacote com 3 laudos',
    tituloMensal: 'LaudoClaro Pacote - 3 laudos',
    preco: 19.90, creditos: 3,
  },
  // Planos abaixo: mantidos para renovações e webhooks de quem já comprou.
  starter: {
    titulo: 'LaudoClaro — Plano Starter (5 laudos)',
    // ATENÇÃO: o MP limita "reason" da assinatura a 40 caracteres
    tituloMensal: 'LaudoClaro Starter - 5 laudos por mes',
    preco: 19.90, creditos: 5,
  },
  familia: {
    titulo: 'LaudoClaro — Plano Família (20 laudos)',
    tituloMensal: 'LaudoClaro Familia - 20 laudos por mes',
    preco: 39.90, creditos: 20,
  },
  premium: {
    titulo: 'LaudoClaro — Plano Premium (60 laudos)',
    tituloMensal: 'LaudoClaro Premium - 60 laudos por mes',
    preco: 79.90, creditos: 60,
  },
} as const

export type PlanoId = keyof typeof PLANOS

export function creditosDoPlano(plano: string | null | undefined): number {
  if (plano && plano in PLANOS) return PLANOS[plano as PlanoId].creditos
  return 0
}
