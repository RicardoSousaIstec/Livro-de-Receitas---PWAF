import { useState } from 'react'
import type { FormEvent } from 'react'
import Botao from '../components/Botao'
import { receitas as receitasIniciais, type ReceitaCriada } from '../data/listaPerfil'
import { useNavigate } from 'react-router-dom'

function lerImagem(ficheiro: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const leitor = new FileReader()
    leitor.onload = () => {
      if (typeof leitor.result === 'string') resolve(leitor.result)
      else reject(new Error('Não foi possível ler a imagem selecionada.'))
    }
    leitor.onerror = () => reject(new Error('Não foi possível ler a imagem selecionada.'))
    leitor.readAsDataURL(ficheiro)
  })
}

function ListaPessoal() {
  const navigate = useNavigate()
  const [nome, setNome] = useState('')
  const [ingredientes, setIngredientes] = useState('')
  const [instrucoes, setInstrucoes] = useState('')
  const [tempoPreparacao, setTempoPreparacao] = useState('')
  const [tempoCozedura, setTempoCozedura] = useState('')
  const [porcoes, setPorcoes] = useState('')
  const [imagem, setImagem] = useState<File | null>(null)
  const [receitas, setReceitas] = useState<ReceitaCriada[]>(receitasIniciais)
  const [aGuardar, setAGuardar] = useState(false)
  const [erro, setErro] = useState('')


  async function adicionarReceita(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault()
    setErro('')
    const formulario = evento.currentTarget

    if (!imagem) {
      setErro('Seleciona uma imagem para a receita.')
      return
    }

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
    const idNovo = Math.max(0, ...receitas.map((p) => p.id)) + 1;

    setAGuardar(true)
    try {
      const novaReceita: ReceitaCriada = {
        id: idNovo,
        name: nome.trim(),
        ingredients: ingredientesDaReceita,
        instructions: instrucoesDaReceita,
        prepTimeMinutes: tempoPreparacaoMinutos,
        cookTimeMinutes: tempoCozeduraMinutos,
        servings: numeroPorcoes,
        image: await lerImagem(imagem),
      }
      setReceitas((atuais) => [...atuais, novaReceita])
      setNome('')
      setIngredientes('')
      setInstrucoes('')
      setTempoPreparacao('')
      setTempoCozedura('')
      setPorcoes('')
      setImagem(null)
      formulario.reset()
    } catch (erroRecebido) {
      setErro(
        erroRecebido instanceof Error
          ? erroRecebido.message
          : 'Não foi possível guardar a receita.',
      )
    } finally {
      setAGuardar(false)
    }
  }

  function eliminarReceita(id: number) {
    setReceitas((atuais) => atuais.filter((receita) => receita.id !== id))
  }

//#region HTML

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col items-center gap-8 px-4 py-8 sm:px-6">

        <Botao
          type="button"
          onClick={() => navigate(-1)}
        >
          ← Voltar
        </Botao>
      <h1 className="w-full text-center text-3xl font-bold text-slate-900">
        A minha lista de receitas
      </h1>
      <section aria-labelledby="adicionar-receita" className="w-full space-y-4">
        <h2 id="adicionar-receita" className="text-center text-2xl font-semibold text-slate-800">
          Adicionar receita
        </h2>
        <form
          className="mx-auto grid w-full max-w-2xl gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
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
          <label className="grid gap-2 text-sm font-medium text-slate-700">
            Imagem
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-base file:mr-3 file:rounded-md file:border-0 file:bg-emerald-50 file:px-3 file:py-1 file:font-medium file:text-emerald-800"
              type="file"
              accept="image/*"
              onChange={(evento) => setImagem(evento.target.files?.[0] ?? null)}
              required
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
          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              className="h-4 w-4 accent-emerald-700"
              type="checkbox"
              required
            />
            Confirmo que os dados da receita estão corretos
          </label>
          <Botao
            type="submit"
            disabled={aGuardar}
          >
            {aGuardar ? 'A guardar...' : 'Guardar receita'}
          </Botao>
        </form>
      </section>

      {erro && <p className="w-full rounded-lg border border-red-300 bg-red-50 p-4 text-red-800" role="alert">{erro}</p>}

      <section aria-labelledby="receitas-criadas" className="w-full space-y-4">
        <h2 id="receitas-criadas" className="text-center text-2xl font-semibold text-slate-800">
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
                className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
                key={receita.id}
              >
                <img className="h-40 w-full object-cover" src={receita.image} alt={receita.name} />
                <div className="space-y-2 p-5">
                  <h3 className="text-lg font-semibold text-slate-900">{receita.name}</h3>
                  <p className="text-sm text-slate-600">
                    Preparação: {receita.prepTimeMinutes} min · Cozedura:{' '}
                    {receita.cookTimeMinutes} min · Porções: {receita.servings}
                  </p>
                  <div className="py-4 space-y-1 text-sm text-slate-600">
                    <p className="font-semibold text-slate-800">Ingredientes:</p>
                    <ul className="list-disc space-y-1 pl-5">
                      {receita.ingredients.map((ingrediente, indice) => (
                        <li key={`${receita.id}-ingrediente-${indice}`}>{ingrediente}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="space-y-1 text-sm text-slate-600">
                    <p className="font-semibold text-slate-800">Instruções:</p>
                    <ol className="list-decimal space-y-1 pl-5">
                      {receita.instructions.map((instrucao, indice) => (
                        <li key={`${receita.id}-instrucao-${indice}`}>{instrucao}</li>
                      ))}
                    </ol>
                  </div>
                  <div className="py-2">
                  <Botao
                    type="button"
                    variante="perigo"
                    onClick={() => eliminarReceita(receita.id)}
                  >
                    Eliminar receita
                  </Botao>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  )

  //#endregion
}

export default ListaPessoal