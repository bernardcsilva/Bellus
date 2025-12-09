import Footer from "../footer/Footer"
import Carrossel from "../components/Carrossel"
import CarrosselPistache from "../components/carrosselPistache"
import Trufa from '../components/Trufa'
import Overlay from "../overflow/Overlay"
import Fundo from '../imagens/pexels-pixabay-65882.jpg'
import Novidade from '../components/Novo'
import './home.css'

export default function Home() {
    return (
    <>
      <main className="bg-[#F9F4E8]">
        <section className="relative w-full">
            <img src={Fundo} alt="imagem" className="w-full max-h-[450px] object-cover shadow-lg"/>

            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h1 className="text-white text-4xl md:text-5xl font-semibold tracking-wide drop-shadow-xl">
                  Chocolate Premium Bellus
                </h1>
            </div>
        </section>

        <section className="max-w-4xl mx-auto text-center px-6 py-12">
          
            <p className="text-3xl font-semibold text-[#4A2C2A] mb-4">O prazer em sua forma mais elegante</p>
          
          <div>
            <p className="text-lg text-[#5A463A] leading-relaxed">O requinte do verdadeiro chocolate. Cada detalhe foi criado para transformar o simples ato de saborear em uma experiência de beleza e prazer.</p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4  py-12">
          
          <Novidade/>
          <br />
        </section>

        <section className="max-w-6xl mx-auto px-4 py-12">
          
          <Carrossel/>
          <br />
        </section>

        <section className="max-w-6xl mx-auto px-4 py-12">
          
          <CarrosselPistache/>
          <br />
        </section>

          <section className="max-w-6xl mx-auto px-4 py-16">
           <Overlay/>
           <br />
          </section>

        <section className="max-w-6xl mx-auto px-4 py-12">
          
          <Trufa/>
        </section>
      </main>
      <Footer/>
    </>
    )
}