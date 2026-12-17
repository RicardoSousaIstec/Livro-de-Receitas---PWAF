import { Link } from 'react-router-dom'
import type { Recipe } from '../data/receita'

type CartaoReceitaProps = {
  receita: Recipe
  mostrarLinkDetalhe?: boolean
}

function CartaoReceita({ receita, mostrarLinkDetalhe = false }: CartaoReceitaProps) {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="grid h-full md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        {mostrarLinkDetalhe ? (
          <Link
            className="block overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-700"
            to={`/receitas/${receita.id}`}
            aria-label={`Ver receita: ${receita.name}`}
          >
            <img
              className="h-56 w-full object-cover transition duration-300 hover:scale-105 md:h-full md:min-h-64"
              src={receita.image}
              alt=""
            />
          </Link>
        ) : (
          <img
            className="h-64 w-full object-cover md:h-full md:min-h-80"
            src={receita.image}
            alt={receita.name}
          />
        )}
        <div className="flex flex-col gap-5 p-5 sm:p-6">
          <header className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">
            {mostrarLinkDetalhe ? (
              <Link
                className="rounded-sm underline-offset-4 hover:text-emerald-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
                to={`/receitas/${receita.id}`}
              >
                {receita.name}
              </Link>
            ) : (
              receita.name
            )}
            </h2>
            <div className="flex flex-wrap gap-2 text-sm text-slate-600">
              <span className="rounded-full bg-emerald-50 px-3 py-1.5">
                Preparação: {receita.prepTimeMinutes} min
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1.5">
                Cozedura: {receita.cookTimeMinutes} min
              </span>
              <span className="rounded-full bg-slate-100 px-3 py-1.5">
                {receita.servings} porções
              </span>
            </div>
          </header>

          {mostrarLinkDetalhe ? (
            <Link
              className="mt-auto inline-flex w-fit items-center gap-1 font-semibold text-emerald-800 underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              to={`/receitas/${receita.id}`}
            >
              Ver receita <span aria-hidden="true">→</span>
            </Link>
          ) : (
            <div className="grid gap-5 border-t border-slate-100 pt-5">
              <section className="space-y-2">
                <h3 className="text-lg font-semibold text-slate-800">Ingredientes</h3>
                <ul className="list-inside list-disc space-y-1 text-slate-600 marker:text-emerald-700">
                  {receita.ingredients.map((ingrediente, index) => (
                    <li key={`${receita.id}-ingrediente-${index}`}>{ingrediente}</li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2">
                <h3 className="text-lg font-semibold text-slate-800">Instruções</h3>
                <ol className="list-inside list-decimal space-y-2 text-slate-600 marker:font-semibold marker:text-emerald-800">
                  {receita.instructions.map((instrucao, index) => (
                    <li key={`${receita.id}-instrucao-${index}`}>{instrucao}</li>
                  ))}
                </ol>
              </section>
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

export default CartaoReceita
