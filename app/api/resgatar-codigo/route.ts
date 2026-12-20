import { NextRequest, NextResponse } from 'next/server'
import { auth, clerkClient } from '@clerk/nextjs/server'
import { normalizarCodigo, creditosDoCodigo } from '../../lib/promo'

const emProcessamento = new Set<string>()

export async function POST(request: NextRequest) {
  const { userId } = await auth()
  if (!userId) {
    return NextResponse.json({ erro: 'Não autenticado' }, { status: 401 })
  }
  if (emProcessamento.has(userId)) {
    return NextResponse.json({ erro: 'Aguarde.' }, { status: 429 })
  }
  emProcessamento.add(userId)

  try {
    const body = await request.json().catch(() => ({}))
    const codigo = normalizarCodigo(body.codigo)
    const creditos = codigo ? creditosDoCodigo(codigo) : 0
    if (!creditos) {
      return NextResponse.json({ erro: 'codigo_invalido' }, { status: 404 })
    }

    const client = await clerkClient()
    const user = await client.users.getUser(userId)
    const meta = user.publicMetadata as { credits?: number; codigosResgatados?: string[] }
    const resgatados = meta.codigosResgatados ?? []
    if (resgatados.includes(codigo)) {
      return NextResponse.json({ erro: 'ja_resgatado' }, { status: 409 })
    }

    const novosCredits = (meta.credits ?? 0) + creditos
    await client.users.updateUserMetadata(userId, {
      publicMetadata: {
        ...meta,
        credits: novosCredits,
        codigosResgatados: [...resgatados, codigo],
      },
    })

    return NextResponse.json({ ok: true, creditosAdicionados: creditos, credits: novosCredits })
  } catch (e: any) {
    return NextResponse.json({ erro: e.message }, { status: 500 })
  } finally {
    emProcessamento.delete(userId)
  }
}
