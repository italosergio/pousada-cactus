export const WHATS = '5598987406114'
export const wa = (msg) => `https://wa.me/${WHATS}?text=${encodeURIComponent(msg)}`
export const quartos = [
  { n:'01', nome:'Quarto de casal', img:'/images/quarto-casal.webp', texto:'Cama de casal, ar-condicionado e enxoval branquinho para descansar depois do passeio.', itens:['Ar-condicionado','Wi-fi','Roupa de cama e banho'] },
  { n:'02', nome:'Quarto triplo', img:'/images/quarto-triplo.webp', texto:'Espaço para a família ou o grupo de amigos, a poucos metros do centro de Barreirinhas.', itens:['Ideal para grupos','Guarda-roupa','Banheiro compartilhado*'] },
  { n:'03', nome:'Detalhes da casa', img:'/images/detalhe-quarto.webp', texto:'Frigobar, cabideiro e acabamento em madeira: o básico bem feito, sem complicação.', itens:['Frigobar','Cabideiro','Ambiente acolhedor'] },
]
export const comodidades = [
  ['Estacionamento gratuito','Um dos poucos lugares da região com estacionamento no local.'],
  ['Wi-fi','Internet para planejar os passeios e falar com a família.'],
  ['Ar-condicionado','Quartos climatizados para o calor de Barreirinhas.'],
  ['Perto do centro','A poucos metros do centro, da Beira Rio, restaurantes e padarias.'],
  ['Custo-benefício','Sem café da manhã incluso — e é isso que segura um dos melhores preços da região.'],
  ['Base para os passeios','Fácil acesso às excursões dos Lençóis Maranhenses.'],
]
export const galeria = [
  ['/images/fachada.webp','Fachada da Pousada Cactus'],
  ['/images/quarto-casal.webp','Quarto de casal'],
  ['/images/quarto-triplo.webp','Quarto triplo'],
  ['/images/cama-casal.webp','Cama de casal com toalhas'],
  ['/images/detalhe-quarto.webp','Detalhe do quarto'],
  ['/images/hero-lencois.webp','Lagoa nos Lençóis Maranhenses ao pôr do sol'],
]
