import { useState } from 'react'
import Button from './components/Button/Button'
import Badge from './components/Badge/Badge'
import Input from './components/Input/Input'
import Card from './components/Card/Card'
import Alert from './components/Alert/Alert'

function Secao({ titulo, descricao, children }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-teal-100 sm:p-8">
      <h2 className="text-xl font-extrabold text-teal-900">{titulo}</h2>
      {descricao && <p className="mb-5 mt-1 text-sm text-slate-500">{descricao}</p>}
      {children}
    </section>
  )
}

const vazio = { nome: '', email: '' }

function App() {
  const [form, setForm] = useState(vazio)
  const [erros, setErros] = useState({})
  const [alerta, setAlerta] = useState(null)

  function alterar(evento) {
    setForm({ ...form, [evento.target.name]: evento.target.value })
  }

  function inscrever(evento) {
    evento.preventDefault()
    const novosErros = {}
    if (!form.nome.trim()) novosErros.nome = 'Conte para a gente o seu nome.'
    if (!form.email.includes('@')) novosErros.email = 'Digite um e-mail válido, com @.'
    setErros(novosErros)

    if (Object.keys(novosErros).length > 0) {
      setAlerta({ variant: 'error', title: 'Faltou alguma coisa', texto: 'Corrija os campos marcados em vermelho.' })
    } else {
      setAlerta({ variant: 'success', title: 'Inscrição feita!', texto: `Obrigada, ${form.nome}! Você vai receber as novidades da Maré UI.` })
      setForm(vazio)
    }
  }

  function limpar() {
    setForm(vazio)
    setErros({})
    setAlerta({ variant: 'warning', title: 'Formulário limpo', texto: 'Os campos foram apagados. Preencha de novo para se inscrever.' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-cyan-50 text-slate-800">
      <header className="bg-teal-700 px-4 py-10 text-center text-white">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-teal-200">Design System</p>
        <h1 className="mt-1 text-4xl font-extrabold">Maré UI</h1>
        <p className="mt-2 text-teal-100">Componentes reutilizáveis com Tailwind CSS e variações por props</p>
      </header>

      <main className="mx-auto grid max-w-5xl gap-6 px-4 py-10">
        <Secao titulo="Button" descricao="Props: variant (primary, secondary, danger, outline), size (sm, md, lg) e disabled.">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="outline">Outline</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Button size="sm">Pequeno</Button>
            <Button size="md">Médio</Button>
            <Button size="lg">Grande</Button>
          </div>
        </Secao>

        <Secao titulo="Badge" descricao="Prop: color (teal, blue, green, red, yellow, gray).">
          <div className="flex flex-wrap gap-2">
            <Badge color="teal">Novo</Badge>
            <Badge color="blue">Em análise</Badge>
            <Badge color="green">Aprovado</Badge>
            <Badge color="red">Cancelado</Badge>
            <Badge color="yellow">Pendente</Badge>
            <Badge color="gray">Arquivado</Badge>
          </div>
        </Secao>

        <Secao titulo="Card" descricao="O Card da semana 01, agora só com classes do Tailwind e aceitando children.">
          <div className="grid gap-5 sm:grid-cols-2">
            <Card
              titulo="Praia de águas turquesa"
              descricao="Mesmo componente da semana 01: recebe título, descrição e imagem por props."
              imagem="https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&h=400&fit=crop&auto=format&q=75"
            >
              <Badge color="teal">Viagem</Badge>
            </Card>
            <Card titulo="Card sem imagem" descricao="Quando a prop imagem não é enviada, o card mostra só o texto e o conteúdo extra.">
              <div className="flex gap-2">
                <Button size="sm">Ver mais</Button>
                <Button size="sm" variant="outline">Salvar</Button>
              </div>
            </Card>
          </div>
        </Secao>

        <Secao titulo="Alert" descricao="Prop: variant (success, error, warning). Também aceita title e onClose.">
          <div className="grid gap-3">
            <Alert variant="success" title="Tudo certo">Seu perfil foi atualizado.</Alert>
            <Alert variant="error" title="Erro">Não foi possível enviar a mensagem.</Alert>
            <Alert variant="warning" title="Atenção">Sua assinatura vence amanhã.</Alert>
          </div>
        </Secao>

        <Secao titulo="Tudo junto: newsletter" descricao="Input, Button e Alert trabalhando juntos. Tente enviar com os campos vazios.">
          <form onSubmit={inscrever} noValidate className="grid gap-4 sm:grid-cols-2">
            <Input id="nome" name="nome" label="Nome" placeholder="Como você se chama?" value={form.nome} onChange={alterar} error={erros.nome} />
            <Input id="email" name="email" type="email" label="E-mail" placeholder="voce@exemplo.com" value={form.email} onChange={alterar} error={erros.email} />
            <div className="flex gap-3 sm:col-span-2">
              <Button type="submit">Quero receber</Button>
              <Button variant="outline" onClick={limpar}>Limpar</Button>
            </div>
          </form>
          {alerta && (
            <div className="mt-5">
              <Alert variant={alerta.variant} title={alerta.title} onClose={() => setAlerta(null)}>
                {alerta.texto}
              </Alert>
            </div>
          )}
        </Secao>
      </main>

      <footer className="pb-8 text-center text-sm text-teal-800/70">Maré UI · feito por Ana · 2026</footer>
    </div>
  )
}

export default App
