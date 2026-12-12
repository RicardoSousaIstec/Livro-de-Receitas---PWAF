import { Link } from 'react-router-dom'
import type { Recipe } from '../data/receita'

type CartaoReceitaProps = {
  receita: Recipe
  mostrarLinkDetalhe?: boolean
}

function CartaoReceita({ receita, mostrarLinkDetalhe = false }: CartaoReceitaProps) {
  return (
    <article className="cartao-receita">
      <img className="cartao-receita__imagem" src={receita.image} alt={receita.name} />
      <div className="cartao-receita__conteudo">
        <header className="cartao-receita__cabecalho">
          <h2>
            {mostrarLinkDetalhe ? (
              <Link to={`/receitas/${receita.id}`}>{receita.name}</Link>
            ) : (
              receita.name
            )}
          </h2>
          <p className="cartao-receita__tempo">
            Preparação: {receita.prepTimeMinutes} min
            {' · '}
            Cozedura: {receita.cookTimeMinutes} min
          </p>
        </header>

        <section className="cartao-receita__secao cartao-receita__secao--ingredientes">
          <h3>Ingredientes</h3>
          <ul>
            {receita.ingredients.map((ingrediente, index) => <li key={`${receita.id}-ingrediente-${index}`}>{ingrediente}</li>)}
          </ul>
        </section>

        <section className="cartao-receita__secao">
          <h3>Instruções</h3>
          <ol>
            {receita.instructions.map((instrucao, index) => <li key={`${receita.id}-instrucao-${index}`}>{instrucao}</li>)}
          </ol>
        </section>
      </div>
    </article>
  )
}

export default CartaoReceita
