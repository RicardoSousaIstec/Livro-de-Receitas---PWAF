import { Link, Route, Routes } from 'react-router-dom'
import PaginaDetalheReceita from './pages/PaginaDetalheReceita'
import PaginaReceitas from './pages/PaginaReceitas'
import ListaPessoal from './pages/PaginaListaPessoal'

function App() {
  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <Link
            className="text-xl font-bold text-emerald-900 no-underline"
            to="/"
          >
            Livro de Receitas
          </Link>
          <nav className="flex flex-wrap gap-4 text-sm font-medium" aria-label="Navegação principal">
            <Link className="text-emerald-800 underline-offset-4 hover:underline" to="/">
              Receitas
            </Link>
          </nav>
        </div>
      </header>

      <Routes>
        <Route path="/" element={<PaginaReceitas />} />
        <Route path="/receitas/:id" element={<PaginaDetalheReceita />} />
        <Route path="/listapessoal" element={<ListaPessoal />} />
        <Route
          path="*"
          element={
            <main className="mx-auto flex w-full max-w-5xl flex-col gap-4 px-4 py-8 sm:px-6">
              <h1 className="text-3xl font-bold text-slate-900">Página não encontrada</h1>
              <Link className="font-medium text-emerald-800 underline-offset-4 hover:underline" to="/">
                Voltar à lista de receitas
              </Link>
            </main>
          }
        />
      </Routes>
    </>
  )
}

export default App
