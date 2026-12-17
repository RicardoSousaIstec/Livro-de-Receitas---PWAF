import { useEffect, useState } from 'react'
import Botao from '../components/Botao'
import CartaoReceita from '../components/cartaoReceita'
import type { Recipe } from '../data/receita'
import { getRecipes } from '../services/ApiReceitas'
import { useNavigate } from 'react-router-dom'

function PaginaReceitas() {
  const navigate = useNavigate()
  const [receitas, setReceitas] = useState<Recipe[]>([])
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState('')
  const [pesquisa, setPesquisa] = useState('')
  const termoPesquisa = pesquisa.trim().toLowerCase()
  const receitasVisiveis = receitas.filter((receita) => {
    const nomeCorresponde = receita.name.toLowerCase().includes(termoPesquisa)
    const ingredienteCorresponde = receita.ingredients.some((ingrediente) =>
      ingrediente.toLowerCase().includes(termoPesquisa),
    )

    return nomeCorresponde || ingredienteCorresponde
  })

  useEffect(() => {
    let componenteAtivo = true

    async function carregarReceitas() {
      try {
        const dados = await getRecipes()
        if (componenteAtivo) setReceitas(dados)
      } catch (erroRecebido) {
        if (componenteAtivo) {
          setErro(
            erroRecebido instanceof Error
              ? erroRecebido.message
              : 'Ocorreu um erro ao carregar as receitas.',
          )
        }
      } finally {
        if (componenteAtivo) setACarregar(false)
      }
    }

    void carregarReceitas()
    return () => {
      componenteAtivo = false
    }
  }, [])

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold text-slate-900">Receitas disponíveis</h1>
        <p className="text-slate-600">Pesquisa receitas e consulta os detalhes de preparação.</p>
      </header>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="sr-only" htmlFor="pesquisa-receitas">Pesquisar receitas</label>
        <input
          id="pesquisa-receitas"
          type="search"
          value={pesquisa}
          onChange={(evento) => setPesquisa(evento.target.value)}
          placeholder="Pesquisar receitas ou ingredientes..."
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-800 placeholder:text-slate-500 focus:border-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-100 sm:max-w-xl"
        />
        <Botao type="button" onClick={() => navigate('/listapessoal')}>
          Ver lista pessoal
        </Botao>
      </div>

      {aCarregar && <p className="text-slate-600" role="status">A carregar receitas...</p>}
      {erro && (
        <p className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800" role="alert">
          {erro}
        </p>
      )}

      {!aCarregar && (
        <section aria-label="Lista de receitas" className="space-y-4">
          <p className="text-sm text-slate-600">{receitasVisiveis.length} receitas</p>
          {receitasVisiveis.length === 0 ? (
            <p className="rounded-lg border border-dashed border-slate-300 p-5 text-slate-600">
              Não foram encontradas receitas.
            </p>
          ) : (
            <div className="grid gap-5">
              {receitasVisiveis.map((receita) => (
                <CartaoReceita key={`api-${receita.id}`} receita={receita} mostrarLinkDetalhe />
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  )
}

export default PaginaReceitas
