// Copy da página inicial, dobra a dobra (português, a versão de referência).
// As versões em inglês, espanhol e chinês ficam em src/i18n/. Números, preços e câmbio vêm daqui para todos os idiomas.
// Tudo marcado com AV (a validar) ou AC (a confirmar) aparece no site como marcador
// tracejado até o diretor validar o dado. Nunca substitua por números inventados.

export const AV = '[A VALIDAR]';
export const AC = '[A CONFIRMAR]';

// Número oficial: anos desde a fundação do IBF (2006). A origem familiar de 1948 fica no institucional e na linha do tempo.
const anosDeOperacao = new Date().getFullYear() - 2006;

// 1. Topo
export const heroi = {
  titulo: ['O mundo dependerá de madeira nobre.', 'Ela precisa ser plantada agora.'],
  texto:
    'O IBF une propriedade rural, produção florestal e comercialização para formar florestas de mogno africano.',
  contadores: [
    { valor: AV, rotulo: 'proprietários com terra no IBF' },
    { valor: AV, rotulo: 'hectares de mogno africano plantados' },
    { valor: AV, rotulo: 'árvores plantadas' },
    { valor: anosDeOperacao, rotulo: 'anos de operação florestal, desde 2006' },
  ],
};

// 2. Portas de entrada
export const portas = [
  { id: 'adquirir', titulo: 'Quero adquirir terra e formar uma floresta', texto: 'Propriedade no seu nome, operação conduzida pelo IBF.' },
  { id: 'vender', titulo: 'Quero vender a madeira que já tenho plantada', texto: 'Avaliação da floresta e conexão com compradores.' },
  { id: 'comprar', titulo: 'Quero comprar madeira', texto: 'Mogno africano de floresta plantada, com origem documentada.' },
];

// 3. Institucional
export const institucional = {
  titulo: 'Uma família que planta árvores desde 1948',
  historia: [
    'A história do IBF começa na Fazenda Granada, em Herculândia (SP), onde Juan Martinez Garcia e Edith Aquino Garcia cultivavam plantas da Mata Atlântica.',
    'A segunda geração levou o trabalho ao Paraná. Em 1989, Higino Aquino começou a recuperar uma antiga cascalheira degradada em Apucarana, com espécies pioneiras.',
    'Em 2006, a terceira geração fundou o Instituto Brasileiro de Florestas para transformar esse conhecimento em produção florestal profissional.',
  ],
  proposito: 'Fazer da floresta um patrimônio que atravessa gerações.',
  missao:
    'Estruturar propriedades rurais e conduzir a produção de mogno africano com rigor técnico e transparência, da implantação à comercialização da madeira, conservando as áreas nativas de cada propriedade.',
  visao:
    'Ser a operação florestal mais transparente do Brasil, com cada talhão acompanhado e cada venda de madeira documentada.',
  valores: [
    { nome: 'Transparência', texto: 'Informação clara sobre a propriedade, a operação e o mercado, com dados que podem ser verificados.' },
    { nome: 'Rigor técnico', texto: 'Decisões de manejo baseadas em engenharia florestal, inventário e ciência.' },
    { nome: 'Respeito à terra', texto: 'Produção que conserva as áreas nativas e cuida do solo e da água de cada propriedade.' },
    { nome: 'Responsabilidade', texto: 'Compromissos claros com proprietários, equipes e comunidades onde atuamos.' },
    { nome: 'Constância', texto: 'Floresta é trabalho de longo prazo. Cada etapa é feita no seu tempo, sem atalhos.' },
    { nome: 'Eficiência', texto: 'Processos padronizados, uso de tecnologia e melhoria contínua em toda a operação.' },
  ],
  unidades: [
    { cidade: 'Londrina (PR)', papel: 'Sede administrativa' },
    { cidade: 'Curitiba (PR)', papel: 'Unidade de tecnologia' },
    { cidade: 'Apucarana (PR)', papel: 'Click Mudas' },
  ],
};

// 3c. Frase sobre a folha do mogno
export const frase = 'Boas escolhas sustentam o amanhã.';

// 4. História (linha do tempo horizontal)
export const linhaDoTempo = [
  { ano: '1948', titulo: 'Raízes na Mata Atlântica', texto: 'A família Aquino Garcia começa a cultivar espécies nativas na Fazenda Granada, em Herculândia (SP).' },
  { ano: AC, titulo: 'O auge do mogno brasileiro', texto: 'A madeira nativa da Amazônia abastece o mercado internacional de móveis, embarcações e construção.' },
  { ano: '1975', confirmar: true, titulo: 'O mogno africano chega ao Brasil', texto: 'Os primeiros plantios da espécie no país abrem caminho para uma alternativa plantada à madeira nativa.' },
  { ano: '1989', titulo: 'Recuperar o que foi degradado', texto: 'Higino Aquino inicia a restauração de uma cascalheira em Apucarana (PR) com espécies pioneiras.' },
  { ano: AC, titulo: 'A origem passa a importar', texto: 'Mercados internacionais passam a exigir rastreabilidade e origem documentada da madeira tropical.' },
  { ano: '2006', titulo: 'Nasce o IBF', texto: 'Os irmãos Aquino fundam o Instituto Brasileiro de Florestas.' },
  { ano: AC, titulo: 'A silvicultura ganha escala', texto: 'O plantio comercial de madeira nobre se consolida no Brasil como atividade de longo prazo.' },
  { ano: 'Hoje', titulo: 'Uma estrutura completa', texto: 'Propriedade rural, produção florestal e comercialização da madeira conectadas em uma só operação.' },
];

// 5. Produção (cena fixada)
export const producao = {
  titulo: 'O mogno não tem pressa. O manejo também não.',
  divisao:
    'A propriedade é sua, com titularidade e documentação. A operação florestal é conduzida pelo IBF, com engenheiros florestais, dentro do modelo contratado.',
  etapas: [
    { nome: 'Plantio', img: 'etapa-plantio', texto: 'Preparo do solo, plantio e cuidados intensivos nos primeiros anos, quando a floresta se estabelece.' },
    { nome: 'Manejo', img: 'etapa-manejo', texto: 'Podas e desbastes conduzidos por engenheiros florestais formam troncos retos e madeira de maior qualidade.' },
    { nome: 'Inventário florestal', img: 'etapa-inventario', texto: 'Medições periódicas registram crescimento, volume e sanidade de cada talhão. Você acompanha tudo pelo aplicativo.' },
    { nome: 'Qualidade da madeira', img: 'etapa-qualidade', texto: 'No fim do ciclo, a madeira é classificada e destinada ao mercado como toras, serrados ou lâminas.' },
  ],
  contadores: [
    { valor: AV, rotulo: 'hectares plantados' },
    { valor: AV, rotulo: 'árvores em manejo' },
    { valor: AV, rotulo: 'm³ de volume estimado' },
  ],
};

// 5b. Aplicações da madeira (faixa em movimento)
export const aplicacoes = {
  titulo: 'Da floresta para a indústria',
  texto: 'A madeira do mogno africano chega a móveis, embarcações, estruturas, acabamentos e instrumentos, no Brasil e no exterior.',
  // img: nome do arquivo em public/img (sem -800/-1600.webp). Sem img, aparece o marcador [FOTO A VALIDAR].
  // credito: aparece discreto sobre a foto. Use apenas fotos com licença ou autorização por escrito.
  itens: [
    { img: 'aplic-movel', legenda: 'Móveis e marcenaria fina' },
    { img: 'aplic-barco', legenda: 'Embarcações e indústria naval', credito: 'Foto: Patrick / Unsplash' }, // provisória, licença Unsplash
    { img: 'aplic-serrada', legenda: 'Madeira serrada' },
    { img: 'aplic-telhado', legenda: 'Estruturas e construção civil' },
    { img: 'aplic-piano', legenda: 'Acabamentos e instrumentos' },
    { img: 'aplic-tabuas', legenda: 'Tábuas classificadas' },
  ],
};

// 6. Mercado
export const mercado = {
  titulo: 'Onde o mogno africano nasce, cresce e é consumido',
  texto:
    'A espécie é nativa da África Ocidental e Central. Hoje, florestas plantadas no Brasil abastecem compradores sobretudo da Europa e da América do Norte.',
  // códigos ISO 3166 numéricos (world-atlas). Listas a validar com a equipe comercial.
  produtores: ['076', '288', '384', '566', '120'],
  consumidores: ['840', '124', '276', '250', '826', '380', '724', '528', '056', '620'],
  // ---------------------------------------------------------------------------
  // PAINEL DE PREÇOS: atualize aqui a cada nova edição do ITTO e do câmbio.
  // Fonte: ITTO Tropical Timber Market Report (quinzenal, cadastro gratuito em itto.int).
  // Valores em euros por m³, FOB porto de origem (África Ocidental e Central).
  // ---------------------------------------------------------------------------
  precos: {
    fonte: {
      nome: 'ITTO Tropical Timber Market Report',
      edicao: '30:22',
      // Período coberto pela edição, no formato AAAA-MM-DD (o site escreve a data em cada idioma).
      periodo: { de: '2026-11-16', ate: '2026-11-30' },
      url: 'https://www.itto.int/market_information_service/',
    },
    // Câmbio único usado em todas as conversões. Atualize valor e data juntos (data no formato AAAA-MM-DD).
    cambio: { eurBrl: 6.07, data: '2026-12-21' },
    itens: [
      { produto: 'Tora', espec: 'Acajou / Khaya / N’Gollon, qualidade LM', origem: 'África Ocidental', eur: 220 },
      { produto: 'Madeira serrada', espec: 'Khaya, FAS GMS', origem: 'África Ocidental', eur: 420 },
      { produto: 'Madeira serrada', espec: 'Khaya ivorensis, FAS, seca ao ar', origem: 'Gana', eur: 783 },
      { produto: 'Madeira serrada', espec: 'Khaya ivorensis, FAS, seca em estufa', origem: 'Gana', eur: 927 },
      { produto: 'Lâmina faqueada', espec: 'Mogno', origem: 'Gana', eur: 1971 },
    ],
  },
  nota: 'Preços indicativos de exportação da África Ocidental e Central, onde o mogno africano é nativo. Não representam o preço do mogno africano plantado no Brasil, que depende de idade, classe, volume e negociação. Valores em reais convertidos pelo câmbio indicado, só como referência.',
  // Cenário no Brasil: IBGE, PEVS 2025 (divulgada em 24/09/2026). Atualize todo ano, quando sair a PEVS nova (setembro/outubro).
  // Os textos traduzidos do cenário ficam em src/i18n/en.ts, es.ts e zh.ts: atualize lá também.
  cenario: [
    { valor: 'R$ 47,9 bi', texto: 'foi o valor da produção florestal brasileira em 2025, recorde da série' },
    { valor: 'R$ 41 bi', texto: 'vieram da silvicultura, as florestas plantadas: 85,6% do total' },
    { valor: '22,5%', texto: 'do valor da silvicultura nacional está em Minas Gerais, o estado líder' },
    { valor: '10,4 mi ha', texto: 'de florestas plantadas no país em 2025' },
  ],
  cenarioFonte: {
    nome: 'IBGE, Produção da Extração Vegetal e da Silvicultura (PEVS) 2025',
    divulgacao: '2026-09-24', // AAAA-MM-DD
    url: 'https://www.ibge.gov.br/estatisticas/economicas/agricultura-e-pecuaria/9105-producao-da-extracao-vegetal-e-da-silvicultura.html',
  },
};

// 7. Negócios
export const negocios = [
  {
    id: 'adquirir',
    img: 'neg-adquirir',
    titulo: 'Adquirir terra e formar uma floresta',
    texto: 'Você adquire a propriedade rural, com transferência da titularidade. O IBF conduz implantação, manutenção, manejo, desbastes e a comercialização da madeira.',
    verificar: ['Matrícula, reserva legal e documentação da área', 'Escopo, prazos e reajuste do contrato de operação', 'Custos não incluídos, como ITBI, escritura e ITR'],
    botao: 'Conversar sobre propriedades',
    mensagem: 'Olá! Quero conversar sobre adquirir uma propriedade e formar uma floresta com o IBF.',
  },
  {
    id: 'vender',
    img: 'neg-vender',
    titulo: 'Vender a madeira que já está plantada',
    texto: 'Para quem já tem mogno africano plantado: o IBF avalia a floresta e conecta a madeira a compradores, por plataformas próprias e de parceiros.',
    verificar: ['Inventário florestal atualizado', 'Idade, espaçamento e histórico de manejo', 'Documentação ambiental e de origem'],
    botao: 'Enviar dados da minha floresta',
    mensagem: 'Olá! Tenho mogno africano plantado e quero avaliar a venda da madeira.',
  },
  {
    id: 'comprar',
    img: 'neg-comprar',
    titulo: 'Comprar madeira',
    texto: 'Para indústrias e compradores: mogno africano de floresta plantada, com origem documentada.',
    verificar: ['Produto e especificação: tora, serrado ou lâmina', 'Volume e regularidade de fornecimento', 'Documentação de origem e rastreabilidade'],
    botao: 'Consultar disponibilidade',
    mensagem: 'Olá! Represento um comprador e quero consultar a disponibilidade de madeira de mogno africano.',
  },
];

// 9. Workshop
export const workshop = {
  titulo: 'Workshop Mogno Africano',
  data: AV,
  frase: AV,
};
