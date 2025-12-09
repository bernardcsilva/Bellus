import FundoP from '../imagens/pistache-fundo.png'
import './overlay.css'
import { Routes, Route, Link } from 'react-router-dom'
import Store from '../pages/Store'

export default function ImgPistache() {
    return (
        <section className="bg-white py-12">
          
            <div className="section-container">
                
            
                <img 
                    src={FundoP} 
                    alt="Conjunto Pistache" 
                    className="section-img"
                />

            
                <div className="section-content">
                    <h2>Sabor que Encanta</h2>

                    <p className="text-lg text-gray-700 leading-relaxed mb-4">
                        O pistache chegou para transformar seus momentos em algo 
                        ainda mais especial. Com seu aroma marcante e sabor 
                        sofisticado, nossos produtos foram pensados para 
                        surpreender quem ama delicadeza e intensidade em cada 
                        mordida.
                    </p>

                    <p className="text-lg text-gray-700 leading-relaxed mb-6"> 
                        Se já é incrível celebrar, imagine fazer isso com o toque 
                        irresistível do pistache. Venha descobrir por que esse 
                        sabor conquista todos que provam.
                    </p>

                    <Link to='/store' className='btn-luxo'>
                     Loja
                    </Link>

                    <Routes>
                        <Route path='/store' element={<Store/>}/>
                    </Routes>
                </div>

            </div>

        </section>
    )
}