import { Link, Route, Routes } from 'react-router-dom'
import PaginaDetalheReceita from './pages/PaginaDetalheReceita'
import PaginaReceitas from './pages/PaginaReceitas'
import './App.css'

function App() {
  return (
    <>
      <header className="cabecalho">
        <Link className="cabecalho__marca" to="/">Livro de Receitas</Link>
        <nav className="navegacao" aria-label="Navegação principal">
          <Link to="/">Receitas</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<PaginaReceitas />} />
        <Route path="/receitas/:id" element={<PaginaDetalheReceita />} />
        <Route
          path="*"
          element={
            <main className="pagina">
              <h1>Página não encontrada</h1>
              <Link to="/">Voltar à lista de receitas</Link>
            </main>
          }
        />
      </Routes>
    </>
  )
}

export default App
