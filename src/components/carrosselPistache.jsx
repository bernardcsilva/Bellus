import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Routes, Route, Link } from 'react-router-dom'
import Store from '../pages/Store'

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';
import './carrossel.css';

import { motion } from 'framer-motion';

import { Pistache } from '../data/pistache';

export default function BellusClassicosCarousel() {
  return (
    <div className="w-full max-w-6xl mx-auto py-14">
      <motion.h2
        className="text-4xl font-bold text-center mb-10 tracking-wide text-[#4A2E1B]"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Pistache Bellus
      </motion.h2>

      <Swiper
        modules={[EffectCoverflow, Navigation, Pagination, Autoplay]}
        effect='coverflow'
        
        slidesPerView={3}
        centeredSlides={true}
        loop={true}
        navigation
        pagination={{ clickable: true }}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 100,
          modifier: 2,
          slideShadows: false,
        }}
        className="pb-12"
      >
        {Pistache.map((p) => (
          <SwiperSlide key={p.id}>
            <motion.div
              className="card bg-white rounded-3xl shadow-xl overflow-hidden border border-[#E5D4C5] hover:shadow-2xl transition-shadow duration-300"
              whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 180 }}
            >
              <motion.img
                src={p.imagem}
                alt={p.nome}
                className="w-full h-40 object-contain"
                style={{ height: "160px", width: "100%", objectFit: "contain" }}
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold mb-2 text-[#3B2413]">{p.nome}</h3>
                <p className="text-sm text-gray-600 mb-4">{p.descricao}</p>
                <p className="font-bold text-xl text-[#6A3E1F]">{p.preco}</p>

                <Link to='/store'className="mt-4 w-full bg-[#6A3E1F] hover:bg-[#4A2E1B] text-white py-2 px-4 rounded-xl tracking-wide shadow-md cursor-pointer">
                 Comprar
                </Link>

                <Routes>
                  <Route path='/store' element={<Store/>}/>
                </Routes>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}