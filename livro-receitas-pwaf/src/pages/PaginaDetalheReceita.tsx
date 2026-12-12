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
    <main className="pagina">
      <Link to="/">← Voltar às receitas</Link>
      <h1>Detalhe da receita</h1>
      {aCarregar && <p role="status">A carregar receita...</p>}
      {erro && <p className="mensagem-erro" role="alert">{erro}</p>}
      {!aCarregar && !erro && receita && (
        <CartaoReceita receita={receita} />
      )}
    </main>
  )
}

export default PaginaDetalheReceita
