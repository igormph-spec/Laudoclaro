import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'LaudoClaro — entenda seu laudo médico',
  description: 'Veja um exemplo de laudo explicado em linguagem simples. O primeiro é grátis.',
}

const azul = '#2c3e6b'
const cinza = '#6b7a99'

const cartao = {
  background: 'white',
  borderRadius: '18px',
  padding: '22px',
  boxShadow: '0 4px 24px rgba(74,122,191,0.10)',
  marginBottom: '18px',
} as const

const botao = {
  display: 'block',
  textAlign: 'center',
  padding: '16px',
  borderRadius: '12px',
  background: 'linear-gradient(135deg, #6c9bd2, #4a7abf)',
  color: 'white',
  fontWeight: 600,
  fontSize: '1.05rem',
  textDecoration: 'none',
} as const

const rotulo = {
  fontSize: '0.75rem',
  fontWeight: 700,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: '#4a7abf',
  margin: '0 0 10px',
} as const

const achados = [
  {
    titulo: 'O disco perdeu um pouco de água',
    texto: 'O disco é o amortecedor entre uma vértebra e outra. “Desidratação” quer dizer que ele está menos hidratado, o que é muito comum com o passar dos anos.',
  },
  {
    titulo: 'O disco está um pouco abaulado',
    texto: 'Ele se alarga além da borda da vértebra, como um hambúrguer levemente apertado, e encosta na frente da membrana que envolve os nervos.',
  },
  {
    titulo: 'A saída dos nervos está livre',
    texto: 'Os “forames” são as janelas por onde os nervos saem da coluna. “Preservados” significa que o exame não mostrou aperto nelas.',
  },
  {
    titulo: 'O final da medula está normal',
    texto: 'O “cone medular” é a ponta da medula, e não apresentou alterações.',
  },
]

export default function InicioPage() {
  return (
    <main style={{
      minHeight: '100dvh',
      background: 'linear-gradient(135deg, #f5f0ff 0%, #e8f4fd 100%)',
      padding: '28px 18px 40px',
      fontFamily: "'Segoe UI', system-ui, sans-serif",
      color: azul,
      lineHeight: 1.55,
    }}>
      <div style={{ maxWidth: '520px', margin: '0 auto' }}>
        <p style={{ textAlign: 'center', fontWeight: 700, fontSize: '1.1rem', margin: '0 0 18px' }}>
          LaudoClaro
        </p>

        <h1 style={{ textAlign: 'center', fontSize: '1.7rem', lineHeight: 1.25, margin: '0 0 12px' }}>
          Recebeu um laudo e não entendeu nada?
        </h1>
        <p style={{ textAlign: 'center', color: cinza, margin: '0 0 20px' }}>
          O LaudoClaro explica em linguagem simples, para você chegar à consulta sabendo o que perguntar.
        </p>

        <Link href="/sign-up" style={{ ...botao, marginBottom: '26px' }}>
          Explicar meu laudo grátis
        </Link>

        <div style={cartao}>
          <p style={rotulo}>Exemplo fictício · o que está no laudo</p>
          <p style={{ margin: 0, fontFamily: 'Georgia, serif', fontSize: '0.95rem' }}>
            “Ressonância da coluna lombar. Desidratação discal em L4-L5, com abaulamento discal difuso
            tocando a face ventral do saco dural. Forames neurais preservados. Cone medular de aspecto normal.”
          </p>
        </div>

        <div style={cartao}>
          <p style={rotulo}>O que isso quer dizer</p>
          {achados.map(a => (
            <div key={a.titulo} style={{ marginBottom: '14px' }}>
              <h2 style={{ fontSize: '1rem', margin: '0 0 4px' }}>{a.titulo}</h2>
              <p style={{ margin: 0, color: cinza, fontSize: '0.95rem' }}>{a.texto}</p>
            </div>
          ))}
          <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 600 }}>
            O laudo deve ser interpretado pelo médico responsável, junto com a sua história e o seu exame.
          </p>
        </div>

        <Link href="/sign-up" style={botao}>
          Explicar meu laudo grátis
        </Link>
        <p style={{ textAlign: 'center', color: cinza, fontSize: '0.9rem', margin: '10px 0 22px' }}>
          1º laudo grátis. Depois, a partir de R$ 9,90 por laudo.
        </p>

        <p style={{ textAlign: 'center', margin: '0 0 22px' }}>
          Já tem conta? <Link href="/sign-in" style={{ color: '#4a7abf', fontWeight: 600 }}>Entrar</Link>
        </p>

        <p style={{ textAlign: 'center', color: cinza, fontSize: '0.8rem', margin: 0 }}>
          Não substitui a consulta médica. Não faz diagnóstico nem indica tratamento.{' '}
          <Link href="/privacidade" style={{ color: cinza }}>Privacidade</Link>
        </p>
      </div>
    </main>
  )
}
