import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CartaoReceita from '../components/cartaoReceita'
import type { Recipe } from '../data/receita'
import { getRecipeById } from '../services/ApiReceitas'

function PaginaDetalheReceita() {
  const { id } = useParams()
  const [receita, setReceita] = useState<Recipe | null>(null)
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    let componenteAtivo = true

    async function carregarReceita() {
      const idReceita = Number(id)
      if (!id || !Number.isInteger(idReceita) || idReceita < 1) {
        setErro('O identificador da receita é inválido.')
        setACarregar(false)
        return
      }

      try {
        const dados = await getRecipeById(idReceita)
        if (componenteAtivo) setReceita(dados)
      } catch (erroRecebido) {
        if (componenteAtivo) {
          setErro(
            erroRecebido instanceof Error
              ? erroRecebido.message
              : 'Ocorreu um erro ao carregar a receita.',
          )
        }
      } finally {
        if (componenteAtivo) setACarregar(false)
      }
    }

    void carregarReceita()
    return () => {
      componenteAtivo = false
    }
  }, [id])

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6">
      <Link
        className="w-fit font-medium text-emerald-800 underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        to="/"
      >
        ← Voltar às receitas
      </Link>
      <h1 className="text-3xl font-bold text-slate-900">Detalhe da receita</h1>
      {aCarregar && <p className="text-slate-600" role="status">A carregar receita...</p>}
      {erro && (
        <p className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800" role="alert">
          {erro}
        </p>
      )}
      {!aCarregar && !erro && receita && (
        <CartaoReceita receita={receita} />
      )}
    </main>
  )
}

export default PaginaDetalheReceita
