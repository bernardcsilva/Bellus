import Belga from '../imagens/belga.png'
import Swiss from '../imagens/swiss.png'
import Mallow from '../imagens/mallow.png'
import BarraP from '../imagens/barra pistache.png'
import TrufaP from '../imagens/trufap.png'
import BomBomP from '../imagens/bonbons pistache.png'
import Maracuja from '../imagens/maracuja.png'
import ChocoT from '../imagens/choco trufa.png'
import Cereja from '../imagens/trufa-cereja.png'
import Chocotone from '../imagens/panetone.png'
import ST from '../imagens/st.png'
import RJ from '../imagens/rj.png'
import PP from '../imagens/pp.png'
import Lingua from '../imagens/lg.png'

export const data = [
    {
        id: 1,
        nome: 'Barra de chocolate Belga',
        descricao: 'Barra de chocolate Belga 70% cacau',
        imagem: Belga,
        tipo: ['chocolate', 'belga'],
        preco: 'R$ 45,00',
        estoque: true,
        linkPagamento: 'https://buy.stripe.com/test_fZu8wR0H048N0DFbgk7ss06'
    },
    {
        id: 2,
        nome: 'Barra de chocolate Suíço',
        descricao: 'Barra de chocolate suíço extremamnete cremoso',
        imagem: Swiss,
        tipo: ['chocolate', 'suíço'],
        preco: 'R$ 45,00',
        estoque: true,
        linkPagamento: 'https://buy.stripe.com/test_eVqdRbahAfRv9ab8487ss07'
    },
    {
        id: 3,
        nome: 'Mallow',
        descricao: 'Chocolate recheado com marshmallow e biscoito',
        imagem: Mallow,
        tipo: ['chocolate', 'marshmallow'],
        preco: 'R$ 50,00',
        estoque: true,
        linkPagamento: 'https://buy.stripe.com/test_3cIbJ3blE9t7723acg7ss08'
    },
    {
        id: 4,
        nome: 'Barra de Pistache',
        descricao: 'Barra de chocolate ao leite recheada com creme de pistache',
        imagem: BarraP,
        tipo: ['chocolate', 'pistache'],
        preco: 'R$ 60,00',
        estoque: true,
        linkPagamento: 'https://buy.stripe.com/test_eVq7sN2P8bBf5XZ4RW7ss09'
    },
    {
        id: 5,
        nome: 'Trufa de Pistache',
        descricao: 'Trufa de chocolate ao leite recheada com creme de pistache',
        imagem: TrufaP,
        tipo: ['trufa', 'chocolate', 'pistache'],
        preco: 'R$ 8,00',
        estoque: true,
        linkPagamento: 'https://buy.stripe.com/test_fZufZj3TccFj2LN7047ss0a'
        },
        {
            id: 6,
            nome: 'Bombons de Pistache',
            descricao: 'Bombons de chocolate ao leite e chocolate branco com recheados com creme de pistache',
            imagem: BomBomP,
            tipo: ['bombom', 'chocolate', 'pistache'],
            preco: 'R$ 80,00',
            estoque: true,
            linkPagamento: 'https://buy.stripe.com/test_8x24gB61k48NcmnfwA7ss0b'
        },
         {
                id: 7,
                nome: 'Trufa de Maracujá',
                descricao: 'Trufa com recheio de maracujá',
                imagem: Maracuja,
                tipo: ['trufa', 'chocolate', 'maracujá'],
                preco: 'R$ 8,00',
                estoque: true,
                linkPagamento: 'https://buy.stripe.com/test_bJeeVffBUaxb7234RW7ss0c'
            },
            {
                id: 8,
                nome: 'Trufa de Chocolate',
                descricao: 'Trufa com recheio de chocolate',
                imagem: ChocoT,
                tipo: ['trufa', 'chocolate'],
                preco: 'R$ 8,00',
                estoque: true,
                linkPagamento: 'https://buy.stripe.com/test_9B6cN72P8cFj2LN4RW7ss0d'
            },
            {
                id: 9,
                nome: 'Trufa de Licor de Cereja',
                descricao: 'Trufa com recheio de licor de cereja',
                imagem: Cereja,
                tipo: ['trufa', 'chocolate', 'cereja'],
                preco: 'R$ 8,00',
                estoque: true,
                linkPagamento: 'https://buy.stripe.com/test_4gMaEZgFY8p3bijgAE7ss0e'
            },
            {
                    id: 10,
                    nome: "Panetone de Chocolate Trufado",
                    descricao: "Panetone com recheio de chocolate trufado",
                    imagem: Chocotone,
                    tipo: ['panetone', 'chocolate'],
                    preco: 'R$ 70,00',
                    estoque: true,
                    linkPagamento: 'https://buy.stripe.com/test_5kQ00l61k9t75XZacg7ss0f'
                },
                {
                    id: 11,
                    nome: 'Barra de Chocolate "Stranger Things"',
                    descricao: "Barra de chocolate com avelã temático de Stranger Things",
                    imagem: ST,
                    tipo: ['chocolate', 'avelã'],
                    preco: 'R$ 15,00',
                    estoque: true,
                    linkPagamento: 'https://buy.stripe.com/test_dRm14pcpI20F5XZ1FK7ss0g'
                },
                {
                    id: 12,
                    nome: 'Panetone de Romeu e Julieta',
                    descricao: 'Panetone com recheio de Romeu e Julieta',
                    imagem: RJ,
                    tipo: ['panetone', 'queijo', 'goiabada'],
                    preco: 'R$ 80,00',
                    estoque: true,
                    linkPagamento: 'https://buy.stripe.com/test_4gM3cx4XgdJngCD98c7ss0h'
                },
                {
                    id: 13,
                    nome: 'Panetone de Pistache',
                    descricao: 'Panetone com recheio de creme de Pistache',
                    imagem: PP,
                    tipo: ['panetone', 'pistache'],
                    preco: 'R$ 80,00',
                    estoque: true,
                    linkPagamento: 'https://buy.stripe.com/test_7sY4gB0H048N8672JO7ss0i'
                },
                 {
                        id: 14,
                        nome: 'Língua de Gato',
                        descricao: 'Chocolate língua de gato',
                        imagem: Lingua,
                        tipo: ['Chocolate'],
                        preco: 'R$ 20,00',
                        estoque: true,
                        linkPagamento: 'https://buy.stripe.com/test_14AeVfexQeNr9ab7047ss0j'
                    }
]