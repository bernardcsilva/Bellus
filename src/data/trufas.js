import Maracuja from '../imagens/maracuja.png'
import ChocoT from '../imagens/choco trufa.png'
import Cereja from '../imagens/trufa-cereja.png'
import TrufaP from '../imagens/trufap.png'

export const Trufas = [
    {
        id: 7,
        nome: 'Trufa de Maracujá',
        descricao: 'Trufa com recheio de maracujá',
        imagem: Maracuja,
        tipo: ['trufa', 'chocolate', 'maracujá'],
        preco: 'R$ 8,00',
        linkPagamento: 'https://buy.stripe.com/test_bJeeVffBUaxb7234RW7ss0c'
    },
    {
        id: 8,
        nome: 'Trufa de Chocolate',
        descricao: 'Trufa com recheio de chocolate',
        imagem: ChocoT,
        tipo: ['trufa', 'chocolate'],
        preco: 'R$ 8,00',
        linkPagamento: 'https://buy.stripe.com/test_9B6cN72P8cFj2LN4RW7ss0d'
    },
    {
        id: 9,
        nome: 'Trufa de Licor de Cereja',
        descricao: 'Trufa com recheio de licor de cereja',
        imagem: Cereja,
        tipo: ['trufa', 'chocolate', 'cereja'],
        preco: 'R$ 8,00',
        linkPagamento: 'https://buy.stripe.com/test_4gMaEZgFY8p3bijgAE7ss0e'
    },
    {
        id: 5,
        nome: 'Trufa de Pistache',
        descricao: 'Trufa de chocolate ao leite recheada com creme de pistache',
        imagem: TrufaP,
        tipo: ['trufa', 'chocolate', 'pistache'],
        preco: 'R$ 8,00',
        linkPagamento: 'https://buy.stripe.com/test_fZufZj3TccFj2LN7047ss0a'
    }
]