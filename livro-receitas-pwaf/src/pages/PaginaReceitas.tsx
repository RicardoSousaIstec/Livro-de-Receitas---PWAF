import { useEffect, useState } from 'react'
import CartaoReceita from '../components/CartaoReceita'
import type { Recipe } from '../data/receita'
import { getRecipes } from '../services/ApiReceitas'

function PaginaReceitas() {
  const [receitas, setReceitas] = useState<Recipe[]>([])
  const [aCarregar, setACarregar] = useState(true)
  const [erro, setErro] = useState('')

  const [pesquisa, setPesquisa] = useState("")

  const visiveis = receitas.filter((receitas) =>
    receitas.name.toLowerCase().includes(pesquisa.toLowerCase())
  );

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

      <div className="">
<input type="text"
       value={pesquisa}
       onChange={(evento) => setPesquisa(evento.target.value)}
       placeholder="Procure por receitas..."
       className="mt-4 w-full rounded-lg border border-gray-800 px-4 py-2
                     text-slate-700 placeholder:text-gray-800
                     focus:border-slate-500 focus:outline-none"
/>
</div>

      {aCarregar && <p role="status">A carregar receitas...</p>}
      {erro && <p className="mensagem-erro" role="alert">{erro}</p>}

      {!aCarregar && !erro && (
        <section className="py-5">
          <p className="pagina__contagem">{visiveis.length} receitas</p>
          {visiveis.length <= 0 ? (
            <p>Não foram encontradas receitas.</p>
          ) : (
            <div className="lista-receitas">
              {visiveis.map((receita) => (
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
