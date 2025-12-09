import { useState } from 'react'
import { data as dataBase } from './data'
import { ProductGrid } from './ProductGrid'

function normalizarTexto(t = "") {
    const s = (t ?? "").toString()
    return s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
}

export default function MenuBusca() {
    const [data, setData] = useState(dataBase)
    const [busca, setBusca] = useState('')
    const [modoAdmin, setModoAdmin] = useState(false)
    const [tentandoLogar, setTentandoLogar] = useState(false)
    const [senhaDigitada, setSenhaDigitada] = useState('')
    const [adminLogado, setAdminLogado] = useState(false)

    const texto = normalizarTexto(busca)

    const ChocoFilter = data.filter((choco) => {
        const matchNome = normalizarTexto(choco.nome).includes(texto)

        if(!modoAdmin) {
            return matchNome && choco.estoque
        }
            return matchNome
    })

    function AlternarEstoque(id) {
        setData((prev) =>
        prev.map((p) =>
        p.id === id ? {...p, estoque : !p.estoque } : p
      ) 
     )
    }

    function TentarLogin() {
        if (senhaDigitada === '12345678') {
            setAdminLogado(true)
            setModoAdmin(true)
            setTentandoLogar(false)
            setSenhaDigitada('')
        } else {
            alert('Senha incorreta!')
        }
    }

    function SairDoAdmin() {
        setAdminLogado(false)
        setModoAdmin(false)
    }

    return (
        <>
         <main className='min-h-screen bg-[#F8F3E8] py-10 px-4'>
            <div className='max-w-6xl mx-auto'>

                <div className='flex items-center gap-3 mb-6 flex-wrap'>
                    <input 
                      type="text" 
                      placeholder='buscar..'
                      value={busca}
                      onChange={(e) => setBusca(e.target.value)}
                      className='flex-1 px-4 py-3 border border-[#D6C7A1] rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C9A86A] text-[#3A2C1A]'
                    />

                    

                    {tentandoLogar && (
                        <div className='flex gap-2'>
                         <input 
                           type="password"
                           placeholder='Digite a senha'
                           value={senhaDigitada}
                           onChange={(e) => setSenhaDigitada(e.target.value)}
                           className='px-3 py-2 border border-[#D6C7A1] rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-[#C9A86A]'
                        />
                          <button onClick={TentarLogin}
                                className='px-4 py-2 bg-[#3A2C1A] text-[#E6D3A8] rounded-md hover:bg-[#1F140A] transition'>Entrar</button>
                        </div>
                    )}

                    {adminLogado && (
                        <button onClick={SairDoAdmin} className='px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition'>
                            Sair do Modo Admin
                        </button>
                    )}
                </div>

                <div className='bg-white p-6 rounded-xl shadow-lg border border-[#E6D3A8]'>
                    <ProductGrid
                      produtos = {ChocoFilter}
                      modoAdmin = {modoAdmin}
                      onToggleEstoque = {AlternarEstoque}
                    />
                </div>

            </div>
         </main>
        </>
    )
}