import { useEffect, useState } from 'react'
import CartaoReceita from '../components/cartaoReceita'
import type { Recipe } from '../data/receita'
import { getRecipes } from '../services/ApiReceitas'

function PaginaReceitas() {
  const [receitas, setReceitas] = useState<Recipe[]>([])
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState('')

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
    <main className="pagina">
      <h1>Receitas</h1>
      <p className="pagina__introducao">Consulta ingredientes, tempos e instruções de preparação.</p>

      {aCarregar && <p role="status">A carregar receitas...</p>}
      {erro && <p className="mensagem-erro" role="alert">{erro}</p>}

      {!aCarregar && !erro && (
        <section>
          <p className="pagina__contagem">{receitas.length} receitas</p>
          {receitas.length === 0 ? (
            <p>Não foram encontradas receitas.</p>
          ) : (
            <div className="lista-receitas">
              {receitas.map((receita) => (
                <CartaoReceita key={receita.id} receita={receita} mostrarLinkDetalhe />
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  )
}

export default PaginaReceitas
