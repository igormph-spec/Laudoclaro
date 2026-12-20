// Códigos de cortesia (QR code do consultório etc.): cada código dá N laudos
// e só pode ser resgatado uma vez por usuário.
// Códigos extras sem novo deploy: variável PROMO_CODES no formato "CODIGO:3,OUTRO:5".

const PADRAO: Record<string, number> = { PACIENTE: 3 }

function tabelaDeCodigos(): Record<string, number> {
  const tabela = { ...PADRAO }
  for (const par of (process.env.PROMO_CODES ?? '').split(',')) {
    const [codigo, qtd] = par.split(':').map(s => s.trim())
    const n = Number(qtd)
    if (codigo && Number.isInteger(n) && n > 0 && n <= 50) tabela[codigo.toUpperCase()] = n
  }
  return tabela
}

export function normalizarCodigo(codigo: unknown): string {
  return typeof codigo === 'string' ? codigo.trim().toUpperCase().slice(0, 40) : ''
}

export function creditosDoCodigo(codigo: string): number {
  return tabelaDeCodigos()[codigo] ?? 0
}
