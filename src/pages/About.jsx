import Hotel from '../imagens/hotel.png'
import Cafeteria from '../imagens/cafeteria.png'
import './abaout.css'
import Footer from '../footer/Footer'

export default function About() {
    return (
        <>
          <main className='bg-[#faf7f2} text-[#3a2e25] py-16 px-6'>
            <h1 className='text-center text-4xl font-bold tracking-wide text-[#A8895B] mb-12'>Bellus</h1>

            <div className='max-w-4xl mx-auto space-y-12'>
              <section >
                <h2 className='text-2xl font-semibold text-[#A8895B] mb-4'>Fundação</h2>
                <p className='leading-relaxed mb-3'>A empresa <strong>Bellus</strong> foi fundada em 27 de Junho 2003 por Alexandre Willian, a sua origem teve início com a venda de chocolates belgas e suíços para empresas de confeitarias e estendeu os produtos. Ao decorrer do tempo devido ao seu sucesso de vendas começou a vender trufas de chocolate onde a demanda pelos produtos aumentaram e também se valorizaram no mercado, dando assim início a empresa Bellus.</p>
                <p className='leading-relaxed'>Ao decorrer do tempo a empresa tournou uma das maiores empresas de chocolate do Brasil, considerado uma das marcas de chocolate mais luxuosas atualmente.</p>
              </section>
            
            <div className='h-[1px] bg-[#D7C7B4] w-full' />

              <section>
                <h2 className='text-2xl font-semibold text-[#A8895B] mb-4'>Unidades</h2>
                <p className='leading-relaxed'>Com a alta demanda da empresa diversas unidades de negócios para espandir a marca entre eles está o Café conhecido Como <strong>Bellus Premiun</strong> e também o <strong>Hotel Bellus</strong> faznedo assim o nome da marca se alanvancar ainda fazendo assim a empresa se tornar uma empresa milionária.</p>
              </section>
              
            
            <section>
              <h3 className='text-xl font-semibold text-[#A8895B] mb-6'>Bellus Premiun</h3>
              <img src={Cafeteria} alt="cafeteria" className='rounded-xl shadow-lg w-full object-cover mb-6'/>
              <p className='leading-relaxed mb-6'>Localizda na <strong>Rua Renato de Miranda</strong> na cidade de Teresópolis o café foi fundado em 2016 e no seu dia inauguração obteve uma alta demanda. Os produtos do Bellus Premiun consiste em diversos tipos de produtos dentre eles está:</p>
              <h4 className='text-lg font-semibold text-[#A8895B] mb-3'>Bebidas</h4>
              <ul className='list-disc pl-6 space-y-2'>
                <li><strong>Espresso</strong> - café 100% arábica com notas de cacau e toque de raspas de chocolate belga.</li>
                <li><strong>Cappuccino Viennois</strong> - cappuccino tradicional com chantilly artesanal e lascas de chocolate meio amargo.</li>
                <li><strong>Affogato Classique</strong> - sorvete de baunilha de Madagascar servido com café expresso intenso e calda quente de chocolate.</li>
                <li><strong>Chocolat Chaud Royal</strong> - chocolate quente cremoso com cacau 70%, baunilha e um toque de flor de sal.</li>
                <li><strong>Mocha Noir</strong> - mistura de café e chocolate amargo com espuma de leite e raspas de cacau.</li>
                <li><strong>White Mocha Trufado</strong> - leite vaporizado com chocolate branco e essência de laranja.</li>
                <li><strong>Espresso Martini au Chocolat</strong> - vodka, licor de café e calda de chocolate belga.</li>
                <li><strong>Cacao Spritz</strong> - espumante com licor de cacau e toque cítrico.</li>
                <li><strong>Choco Old Fashioned</strong> - whisky infusionado com cacau e toque de laranja queimada.</li>
              </ul>
              </section>

              
              <section>
                <h4 className='text-lg font-semibold text-[#A8895B] mb-3'>Sobremesas</h4>
                <ul className='list-disc pl-6 space-y-2'>
                  <li><strong>Tartelette au Chocolat 70%</strong> - mini torta com ganache intensa e base amanteigada.</li>
                  <li><strong>Éclair de Praliné</strong> - massa choux recheada com creme de avelã e chocolate.</li>
                  <li><strong>Mousse de Cacau</strong> - mousse areado de chocolate com folhas de ouro comestível.</li>
                  <li><strong>Entremet de Chocolate</strong> - camadas de branco, ao leite e amargo.</li>
                  <li><strong>Macarons de Cacau e Framboesa</strong> - leve, colorido e com recheio de ganache.</li>
                  <li><strong>Gelato de Chocolate Ruby</strong> - sorvete artesanal com cacau Ruby e notas frutadas.</li>
                  <li><strong>Fondue de Chocolate Belga</strong> - servido com frutas frescas, madeleines e marshmallows.</li>
                  <li><strong>Petit Gâteau Noir</strong> - bolinho quente com centro de ganache e sorvete artesanal.</li>
                  <li><strong>Pavê de Cacau e Café Arábica</strong> - um pavê em camadas finas de biscoitos embebido em café arábica, creme de chocolate meio amargo e chantilly de baunilha, finalizado com grãos de café cobertos de chocolate.</li>
                </ul>
              </section>

              <section>
                <h4 className='text-lg font-semibold text-[#A8895B] mb-3'>Aperitivos</h4>
                <ul className='list-disc pl-6 space-y-2'>
                  <li><strong>Feuilleté de Fromage</strong> - massa folhada crocante com queijo brie e toque de mel trufado.</li>
                  <li><strong>Croissant de Presunto Royale</strong> - presunto de parma e queijo gruyère.</li>
                  <li><strong>Mini Quiches Gourmandes</strong> - quiches de espinafre, cebola caramelizada e queijo de cabra.</li>
                  <li><strong>Pão de Brioche com Brie e Damasco</strong> - doce-salgado refinado, ótimo com vinho ou café.</li>
                  <li><strong>Tartine de Queijo Brie e Mel de Cacau</strong> - torrada artesanal com mel produzido a partir de flores de cacau.</li>
                  <li><strong>Sanduíche Caprese Trufado</strong> - pão artesanal com muçarela de búfala, tomate confit e azeite trufado.</li>
                  <li><strong>Salada de Cacau Verde</strong> - mix de folhas, nozes e vinagrete leve com toque de cacau amargo.</li>
                  <li><strong>Croissant Noir</strong> - croissant amanteigado com massa levemente escurecida por cacau recheado com queijo brie e cogumelos trufados.</li>
                  <li><strong>Vol-au-Vent de Salmão e Cream Cheese</strong> - delicada massa folhada em formato de torre recheada com creme de salmão defumado, cream cheese e toque de dill fresco.</li>
                </ul>
              </section>

              <section>
                <h4 className='text-lg font-semibold text-[#A8895B] mb-3'>Extras</h4>
                <ul className='list-disc pl-6 space-y-2'>
                  <li><strong>Água mineral importada ou com gás em garrafa de vidro</strong> (ex: San Pellegrino, Evian).</li>
                  <li><strong>Cafés de origem única</strong> (Etiópia, Colômbia, Brasil Cerrado).</li>
                  <li><strong>Vinho do Porto e licores finos harmonizados com chocolate</strong>.</li>
                </ul>
              </section>

              <section>
                <h3 className='text-xl font-semibold text-[#A8895B] mb-6'>Bellus Hotel</h3>
                <img src={Hotel} alt="hotel" className='rounded-xl shadow-lg w-full object-cover mb-6'/>
                <p className='leading-relaxed mb-6'>Localizado no bairro da <strong>Bavária</strong> em Gramado no Rio Grande do Sul, o <strong>Hotel Bellus</strong> foi construido por volta de 2015 - 2016 atendendo a vontade do empresário Alexandre Willian que desejava um hotel na cidade em que ele habita já que o mesmo percebe a alta demanda do turismo em sua cidade, buscando auxiliar a hospedagem de um grande número de visitantes.</p>

                <h4 className='text-lg font-semibold text-[#A8895B] mb-3'>Estrutura</h4>
                <div>
                  <h5 className='text-lg font-semibold text-[#A8895B] mb-3'>Tipos de Suítes</h5>
                  <ul className='list-disc pl-6 space-y-2 mb-6'>
                    <li><strong>Suíte Presidencial</strong> com spa privado, varanda panorâmica e mordomo exclusivo.</li>
                    <li><strong>Suíte Royal Garden</strong> com jardim interno e banheira de mármore.</li>
                    <li><strong>Suíte Sensory Sky</strong> com teto de vidro e vista para as estrelas.</li>
                  </ul>
                  <section>
                    <h6 className='text-lg font-semibold text-[#A8895B] mb-3'>O hotel também providencia:</h6>
                    <ul className='list-disc pl-6 space-y-2 mb-6'>
                      <li>Lençóis de algidão egípcio 1000 fios.</li>
                      <li>Aromaterapia personalizada.</li>
                      <li>Iluminação inteligente.</li>
                      <li>Menu de travesseiros e fragrâncias.</li>
                    </ul>
                  </section>
                </div>
                <div>
                  <h5 className='text-lg font-semibold text-[#A8895B] mb-3'>Gastronomia</h5>
                  <ul className='list-disc pl-6 space-y-2 mb-6'>
                    <li><strong>Restaurante Michelin</strong> com menu de degustação de chefs renomados.</li>
                    <li><strong>Louge de champagne e caviar</strong>.</li>
                    <li><strong>Rooftop Bar</strong> com vista para o pôr do sol.</li>
                  </ul>
                  <section>
                    <h6 className='text-lg font-semibold text-[#A8895B] mb-3'>Experiências Gourmet</h6>
                    <ul className='list-disc pl-6 space-y-2 mb-6'>
                      <li>Jantar privado em uma adega subterrânea com sommelier pessoal.</li>
                      <li>Café da manhã gourmet.</li>
                      <li><strong>Noite Sensorial</strong> - uma experiência gastronômica imersiva em que cada prato é harmonizado com projeções visuais, aromas e música que remetem à origem de cada ingrediente, levando o hóspede a uma viagem sensorial pelos cinco continentes.</li>
                    </ul>
                  </section>
                </div>
                <div>
                  <h5 className='text-lg font-semibold text-[#A8895B] mb-3'>Bem-estar e Lazer</h5>
                  <ul className='list-disc pl-6 space-y-2 mb-6'>
                    <li>Spa inspirado em rituais asiáticos com massagens à base de ouro, pedras vulcânicas e óleos raros.</li>
                    <li>Sauna aromática, sala de cromoterapia e piscina com fundo de vidro.</li>
                    <li>Academia com vista panorâmica e personal trsiner 24h.</li>
                  </ul>
                  <section>
                    <h6 className='text-lg font-semibold text-[#A8895B] mb-3'>Experiências Exclusivas</h6>
                    <ul className='list-disc pl-6 space-y-2 mb-6'>
                      <li>Passeios de Helicóptero, iates privados e degustação de vinhos.</li>
                      <li>Galeria de arte própria com exposições temporárias.</li>
                      <li>Cinema privativo e biblioteca com laleira.</li>
                    </ul>
                  </section>
                </div>
                <div>
                  <h5 className='text-lg font-semibold text-[#A8895B] mb-3'>Tecnologia e Sustentabilidade</h5>
                  <ul className='list-disc pl-6 space-y-2 mb-6'>
                    <li>Quartos com automoção completa (controle por voz, cortina, som e temperatura).</li>
                    <li>Check-in digital e reconhecimento facial.</li>
                    <li>Painés solares, sistema de reaproveitamento de água e produtos ecológicos.</li>
                    <li>Wi-Fi 6 ultra-rápido e carregadores sem fio em todos os ambientes.</li>
                  </ul>
                </div>
                
                  <h5 className='text-lg font-semibold text-[#A8895B] mb-3'>Serviços Exclusivos</h5>
                  <ul className='list-disc pl-6 space-y-2 mb-6'>
                    <li>Mordomo pessoal e concierge de experiências (organiza jantares secretos, reserva eventos, viagens de helicóptero).</li>
                    <li>Transfer Vip em carros de luxo.</li>
                    <li>Serviço de lavanderia expressa e engomadoria de cortesias.</li>
                    <li>Pet Luxury Suite - hospedagem 5 estrelas para animais de estimação.</li>
                  </ul>
                </section>

              </div>   

          </main>
          <Footer/>
        </>
    )
}