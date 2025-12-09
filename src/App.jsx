import { Routes, Route, Link } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Store from "./pages/Store"
import './App.css'
import Titulo from './imagens/titulo.png'

function App() {

  return (
    <>
    <header>
      <nav className="w-full bg-yellow-700 text-gray-900 py-4 px-6 flex justify-between items-center shadow-lg">
         <img src={Titulo} alt="titulo" className="w-28 h-auto"/>
        <ul className="flex gap-8">
          <li>
            <Link to='/' className="hover:text-yellow-200 transition">Home</Link>
          </li>
          <li>
            <Link to='/about' className="hover:text-yellow-200 transition">Sobre</Link>
          </li>
          <li>
            <Link to='/store' className="hover:text-yellow-200 transition">Loja</Link>
          </li>
        </ul>
      </nav>

    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/store" element={<Store/>}/>
    </Routes>
    </header>  
    </>
  )
}

export default App
