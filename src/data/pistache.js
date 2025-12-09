import BarraP from '../imagens/barra pistache.png'
import TrufaP from '../imagens/trufap.png'
import BomBomP from '../imagens/bonbons pistache.png'
import PP from '../imagens/pp.png'

export const Pistache = [
    {
        id: 4,
        nome: 'Barra de Pistache',
        descricao: 'Barra de chocolate ao leite recheada com creme de pistache',
        imagem: BarraP,
        tipo: ['chocolate', 'pistache'],
        preco: 'R$ 60,00',
        linkPagamento: 'https://buy.stripe.com/test_eVq7sN2P8bBf5XZ4RW7ss09'
    },
    {
        id: 5,
        nome: 'Trufa de Pistache',
        descricao: 'Trufa de chocolate ao leite recheada com creme de pistache',
        imagem: TrufaP,
        tipo: ['trufa', 'chocolate', 'pistache'],
        preco: 'R$ 8,00',
        linkPagamento: 'https://buy.stripe.com/test_fZufZj3TccFj2LN7047ss0a'
    },
    {
        id: 6,
        nome: 'Bombons de Pistache',
        descricao: 'Bombons de chocolate ao leite e chocolate branco com recheados com creme de pistache',
        imagem: BomBomP,
        tipo: ['bombom', 'chocolate', 'pistache'],
        preco: 'R$ 80,00',
        linkPagamento: 'https://buy.stripe.com/test_8x24gB61k48NcmnfwA7ss0b'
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