import Chocotone from '../imagens/panetone.png'
import ST from '../imagens/st.png'
import RJ from '../imagens/rj.png'
import PP from '../imagens/pp.png'

export const Novo = [
    {
        id: 10,
        nome: "Panetone de Chocolate Trufado",
        descricao: "Panetone com recheio de chocolate trufado",
        imagem: Chocotone,
        tipo: ['panetone', 'chocolate'],
        preco: 'R$ 70,00',
    },
    {
        id: 11,
        nome: 'Barra de Chocolate "Stranger Things"',
        descricao: "Barra de chocolate com avelã temático de Stranger Things",
        imagem: ST,
        tipo: ['chocolate', 'avelã'],
        preco: 'R$ 15,00',
    },
    {
        id: 12,
        nome: 'Panetone de Romeu e Julieta',
        descricao: 'Panetone com recheio de Romeu e Julieta',
        imagem: RJ,
        tipo: ['panetone', 'queijo', 'goiabada'],
        preco: 'R$ 80,00',
    },
    {
        id: 13,
        nome: 'Panetone de Pistache',
        descricao: 'Panetone com recheio de creme de Pistache',
        imagem: PP,
        tipo: ['panetone', 'pistache'],
        preco: 'R$ 80,00'
    }
]
