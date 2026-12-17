import { useState } from 'react'
import type { FormEvent } from 'react'
import { perfil, type ReceitaCriada } from '../data/listaPerfil'

function ListaPessoal() {
  const [nome, setNome] = useState('')
  const [ingredientes, setIngredientes] = useState('')
  const [instrucoes, setInstrucoes] = useState('')
  const [tempoPreparacao, setTempoPreparacao] = useState('')
  const [tempoCozedura, setTempoCozedura] = useState('')
  const [porcoes, setPorcoes] = useState('')
  const [receitas, setReceitas] = useState<ReceitaCriada[]>(perfil.receitasCriadas)

  function adicionarReceita(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()

    const ingredientesDaReceita = ingredientes
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean)
    const instrucoesDaReceita = instrucoes
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean)
    const tempoPreparacaoMinutos = Number(tempoPreparacao)
    const tempoCozeduraMinutos = Number(tempoCozedura)
    const numeroPorcoes = Number(porcoes)

    const novaReceita: ReceitaCriada = {
      id: crypto.randomUUID(),
      name: nome.trim(),
      ingredients: ingredientesDaReceita,
      instructions: instrucoesDaReceita,
      prepTimeMinutes: tempoPreparacaoMinutos,
      cookTimeMinutes: tempoCozeduraMinutos,
      servings: numeroPorcoes,
    }

    setReceitas((atuais) => [...atuais, novaReceita])
    setNome('')
    setIngredientes('')
    setInstrucoes('')
    setTempoPreparacao('')
    setTempoCozedura('')
    setPorcoes('')
  }

//HTML

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">A minha lista de receitas</h1>
      <section aria-labelledby="adicionar-receita" className="space-y-4">
        <h2 id="adicionar-receita" className="text-2xl font-semibold text-slate-800">
          Adicionar receita
        </h2>
        <form
          className="grid max-w-2xl gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          onSubmit={adicionarReceita}
        >
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Nome
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-base outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              value={nome}
              onChange={(evento) => setNome(evento.target.value)}
              required
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Ingredientes (um por linha)
            <textarea
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-base outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              value={ingredientes}
              onChange={(evento) => setIngredientes(evento.target.value)}
              required
              rows={4}
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Instruções (uma por linha)
            <textarea
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-base outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
              value={instrucoes}
              onChange={(evento) => setInstrucoes(evento.target.value)}
              required
              rows={4}
            />
          </label>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Preparação (min)
              <input
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-base outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                type="number"
                min="0"
                value={tempoPreparacao}
                onChange={(evento) => setTempoPreparacao(evento.target.value)}
                required
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Cozedura (min)
              <input
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-base outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                type="number"
                min="0"
                value={tempoCozedura}
                onChange={(evento) => setTempoCozedura(evento.target.value)}
                required
              />
            </label>
            <label className="grid gap-2 text-sm font-medium text-slate-700">
              Porções
              <input
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-base outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100"
                type="number"
                min="1"
                step="1"
                value={porcoes}
                onChange={(evento) => setPorcoes(evento.target.value)}
                required
              />
            </label>
          </div>
          <button
            className="w-fit rounded-md bg-emerald-700 px-5 py-2.5 font-semibold text-white transition hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            type="submit"
          >
            Guardar receita
          </button>
        </form>
      </section>

      <section aria-labelledby="receitas-criadas" className="space-y-4">
        <h2 id="receitas-criadas" className="text-2xl font-semibold text-slate-800">
          Receitas criadas
        </h2>
        {receitas.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-300 p-5 text-slate-600">
            Ainda não adicionaste receitas.
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {receitas.map((receita) => (
              <li
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                key={receita.id}
              >
                <h3 className="text-lg font-semibold text-slate-900">{receita.name}</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Preparação: {receita.prepTimeMinutes} min · Cozedura: {receita.cookTimeMinutes}{' '}
                  min · Porções: {receita.servings}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )
}

export default ListaPessoal