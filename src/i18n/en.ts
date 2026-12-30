// English. Numbers, prices and exchange rate come from src/data/conteudo.ts; only the words live here.
// Communication guideline: never "investment", "investor" or "returns". Talk about property, operation and market.
import * as c from '../data/conteudo';
import { faq } from '../data/site';
import type { Textos } from './index';

const AV = '[TO BE VALIDATED]';
const AC = '[TO BE CONFIRMED]';
const v = <T,>(x: T) => (x === c.AV ? AV : x === c.AC ? AC : x);

const produto: Record<string, string> = { Tora: 'Log', 'Madeira serrada': 'Sawn timber', 'Lâmina faqueada': 'Sliced veneer' };
const origem: Record<string, string> = { 'África Ocidental': 'West Africa', Gana: 'Ghana' };
const espec = (s: string) =>
  s.replace('qualidade LM', 'LM grade').replace('seca ao ar', 'air-dried').replace('seca em estufa', 'kiln-dried').replace(/^Mogno$/, 'Mahogany');

export const en: Textos = {
  lang: 'en' as any,
  locale: 'en-US',
  AV,
  AC,
  meta: {
    titulo: 'IBF Brazilian Forestry Institute | African mahogany, from land to fine hardwood',
    sufixo: 'IBF Brazilian Forestry Institute',
    descricao: 'IBF brings together rural property, African mahogany forestry and the sale of fine hardwood.',
  },
  nav: {
    pular: 'Skip to content',
    inicio: 'IBF, home page',
    principal: 'Main',
    principalCelular: 'Main (mobile)',
    menu: 'Menu',
    idioma: 'Language',
    itens: [
      { label: 'About', hash: 'institucional' },
      { label: 'Production', hash: 'producao' },
      { label: 'Market', hash: 'mercado' },
      { label: 'Partners', hash: 'parceiros' },
      { label: 'Business', hash: 'negocios' },
    ],
    visitarA: 'Visit the ',
    florestaModelo: 'Model Forest',
  },
  telefone: '+55 11 4063-5206',
  papeis: { 'Sede administrativa': 'Head office', 'Unidade de tecnologia': 'Technology unit', 'Click Mudas': 'Click Mudas seedlings' },
  rodape: {
    resumo: 'Rural property, forestry production and the sale of fine hardwood.',
    servicos: 'Services',
    empreendimento: 'Forestry projects',
    workshop: 'African Mahogany Workshop (in Portuguese)',
    loja: 'Click Mudas store (Brazil)',
    faq: 'Frequently asked questions',
    enderecos: 'Addresses',
    acompanhe: 'Follow us',
    noticias: 'Market news (in Portuguese)',
    mudas: ['IBF does not donate seedlings. For reforestation and environmental education projects, see our ', 'environmental content', ' (in Portuguese).'],
    direitos: 'Texts, images and videos are protected by copyright. Reproduction without permission is prohibited.',
    privacidade: 'Privacy policy',
  },
  inicio: {
    visitar: 'Visit the Model Forest',
    conhecer: 'About IBF',
    portasRotulo: 'How we can help',
    proposito: 'Purpose',
    missao: 'Mission',
    visao: 'Vision',
    valores: 'Values',
    historia: 'History',
    historiaTexto: 'From native timber to planted forests: the path that led to IBF.',
    tronco: ['Year ', ' of 18'],
    fotoPendente: '[PHOTO TO BE VALIDATED]',
    mapaRotulo: 'World map: countries where African mahogany originates and is produced, and its main consumer markets',
    legenda: ['Origin and production', 'Main consumer markets', 'Flow of timber planted in Brazil', 'countries to be validated with the sales team'],
    painel: 'Reference price panel',
    painelMeta: 'International African mahogany market, prices per m³ FOB',
    produto: 'Product',
    origem: 'Origin',
    fonte: 'Source:',
    cambio: (valor: string, data: string) => `Exchange rate: R$ ${valor} per euro on ${data}.`,
    painelCompleto: 'See the full market panel',
    florestasBrasil: 'Planted forests in Brazil',
    divulgada: (data: string) => `released on ${data}`,
    caminhos: 'Three ways to work with IBF',
    verifique: 'Before you decide, check',
    conheca: 'See the operation up close before making any decision.',
    visitaTitulo: 'Come and see it in person',
    visitaTexto: 'The forest growing in your name is one visit away. Tell us who you are and what you would like to see, and the IBF team will arrange a date with you.',
    prefere: 'Prefer to talk now?',
    ou: 'or',
    form: {
      nome: 'Name',
      telefone: 'Phone, with country code',
      cidade: 'City and country',
      interesse: 'Interest',
      opcoes: ['Acquire land and establish a forest', 'Sell timber I have already planted', 'Buy timber', 'Get to know IBF'],
      quando: 'When would you like to visit?',
      quandoExemplo: 'E.g. second half of January',
      enviar: 'Request a visit on WhatsApp',
      faltando: 'Please fill in your name and phone so the team can contact you.',
      pronto: 'WhatsApp is open with your message ready. Just send it.',
      msgAbertura: 'Hello! I would like to visit the IBF Model Forest.',
      msgCampos: ['Name', 'Phone', 'City', 'Interest', 'When'],
    },
    proximaEdicao: 'Next edition',
    inscricao: 'Register',
  },
  heroi: {
    titulo: ['The world will depend on fine hardwood.', 'It must be planted now.'],
    texto: 'IBF brings together rural property, forestry production and timber sales to grow African mahogany forests.',
    contadores: c.heroi.contadores.map((x, i) => ({
      valor: v(x.valor),
      rotulo: ['landowners with land at IBF', 'hectares of African mahogany planted', 'trees planted', 'years of forestry operation, since 2006'][i],
    })),
  },
  portas: [
    { id: 'adquirir', titulo: 'I want to acquire land and establish a forest', texto: 'Property in your name, operation run by IBF.' },
    { id: 'vender', titulo: 'I want to sell timber I have already planted', texto: 'Forest assessment and connection with buyers.' },
    { id: 'comprar', titulo: 'I want to buy timber', texto: 'African mahogany from planted forests, with documented origin.' },
  ],
  institucional: {
    titulo: 'A family planting trees since 1948',
    historia: [
      'The IBF story begins at Fazenda Granada, in Herculândia (São Paulo state), where Juan Martinez Garcia and Edith Aquino Garcia grew Atlantic Forest plants.',
      'The second generation took the work to Paraná. In 1989, Higino Aquino began restoring a degraded former gravel pit in Apucarana with pioneer species.',
      'In 2006, the third generation founded the Brazilian Forestry Institute to turn this knowledge into professional forestry production.',
    ],
    proposito: 'To make the forest a legacy that lasts for generations.',
    missao:
      'To structure rural properties and run African mahogany production with technical rigor and transparency, from planting to the sale of the timber, while conserving the native areas of every property.',
    visao: 'To be the most transparent forestry operation in Brazil, with every stand monitored and every timber sale documented.',
    valores: [
      { nome: 'Transparency', texto: 'Clear information about the property, the operation and the market, with data that can be verified.' },
      { nome: 'Technical rigor', texto: 'Management decisions based on forest engineering, inventory and science.' },
      { nome: 'Respect for the land', texto: 'Production that conserves native areas and cares for the soil and water of every property.' },
      { nome: 'Responsibility', texto: 'Clear commitments to landowners, teams and the communities where we work.' },
      { nome: 'Constancy', texto: 'Forestry is long-term work. Each stage is done in its own time, with no shortcuts.' },
      { nome: 'Efficiency', texto: 'Standardized processes, use of technology and continuous improvement across the operation.' },
    ],
    unidades: c.institucional.unidades.map((x) => ({ cidade: x.cidade, papel: ({ 'Sede administrativa': 'Head office', 'Unidade de tecnologia': 'Technology unit', 'Click Mudas': 'Click Mudas seedlings' } as Record<string, string>)[x.papel] ?? x.papel })),
  },
  frase: 'Good choices sustain tomorrow.',
  linhaDoTempo: c.linhaDoTempo.map((m, i) => ({
    ...m,
    ano: m.ano === 'Hoje' ? 'Today' : v(m.ano),
    ...[
      { titulo: 'Roots in the Atlantic Forest', texto: 'The Aquino Garcia family begins growing native species at Fazenda Granada, in Herculândia (São Paulo state).' },
      { titulo: 'The peak of Brazilian mahogany', texto: 'Native Amazon timber supplies the international furniture, boatbuilding and construction markets.' },
      { titulo: 'African mahogany arrives in Brazil', texto: 'The first plantings of the species in the country open the way to a planted alternative to native timber.' },
      { titulo: 'Restoring degraded land', texto: 'Higino Aquino begins restoring a gravel pit in Apucarana (Paraná) with pioneer species.' },
      { titulo: 'Origin starts to matter', texto: 'International markets begin to require traceability and documented origin for tropical timber.' },
      { titulo: 'IBF is founded', texto: 'The Aquino siblings found the Brazilian Forestry Institute.' },
      { titulo: 'Silviculture gains scale', texto: 'Commercial planting of fine hardwood becomes established in Brazil as a long-term activity.' },
      { titulo: 'A complete structure', texto: 'Rural property, forestry production and timber sales connected in a single operation.' },
    ][i],
  })),
  producao: {
    ...c.producao,
    titulo: 'Mahogany is never in a hurry. Neither is good forest management.',
    divisao:
      'The property is yours, with title and documentation. The forestry operation is run by IBF, with forest engineers, under the contracted model.',
    etapas: c.producao.etapas.map((e, i) => ({
      ...e,
      ...[
        { nome: 'Planting', texto: 'Soil preparation, planting and intensive care in the first years, while the forest becomes established.' },
        { nome: 'Management', texto: 'Pruning and thinning carried out by forest engineers produce straight trunks and higher-quality timber.' },
        { nome: 'Forest inventory', texto: 'Regular measurements record the growth, volume and health of every stand. You follow everything in the app.' },
        { nome: 'Timber quality', texto: 'At the end of the cycle, the timber is graded and sent to market as logs, sawn timber or veneer.' },
      ][i],
    })),
    contadores: c.producao.contadores.map((x, i) => ({ valor: v(x.valor), rotulo: ['hectares planted', 'trees under management', 'm³ of estimated volume'][i] })),
  },
  aplicacoes: {
    ...c.aplicacoes,
    titulo: 'From the forest to industry',
    texto: 'African mahogany timber goes into furniture, boats, structures, finishes and instruments, in Brazil and abroad.',
    itens: c.aplicacoes.itens.map((x, i) => ({
      ...x,
      legenda: ['Furniture and fine joinery', 'Boats and the marine industry', 'Sawn timber', 'Structures and construction', 'Finishes and instruments', 'Graded boards'][i],
    })),
  },
  mercado: {
    titulo: 'Where African mahogany originates, grows and is consumed',
    texto: 'The species is native to West and Central Africa. Today, forests planted in Brazil supply buyers mainly in Europe and North America.',
    precos: {
      ...c.mercado.precos,
      itens: c.mercado.precos.itens.map((x) => ({ ...x, produto: produto[x.produto] ?? x.produto, espec: espec(x.espec), origem: origem[x.origem] ?? x.origem })),
    },
    nota: 'Indicative export prices from West and Central Africa, where African mahogany is native. They do not represent the price of African mahogany planted in Brazil, which depends on age, grade, volume and negotiation. Values in reais are converted at the rate shown, for reference only.',
    cenario: [
      { valor: 'R$ 47.9 bn', texto: 'was the value of Brazilian forestry production in 2025, a record for the series' },
      { valor: 'R$ 41 bn', texto: 'came from silviculture, planted forests: 85.6% of the total' },
      { valor: '22.5%', texto: 'of the value of national silviculture comes from Minas Gerais, the leading state' },
      { valor: '10.4 M ha', texto: 'of planted forests in the country in 2025' },
    ],
    cenarioFonteNome: 'IBGE (Brazilian Institute of Geography and Statistics), Forestry Production Survey (PEVS) 2025',
  },
  parceiros: {
    titulo: 'Who plants with IBF',
    texto: 'Companies, institutions and projects that have planted, supported or built with IBF, from emissions offsetting to forest nurseries.',
    total: 'partners over the years',
  },
  negocios: c.negocios.map((n, i) => ({
    ...n,
    ...[
      {
        titulo: 'Acquire land and establish a forest',
        texto: 'You acquire the rural property, with transfer of title. IBF runs planting, maintenance, management, thinning and the sale of the timber.',
        verificar: ['Land registration, legal reserve and documentation of the area', 'Scope, terms and adjustment of the operating contract', 'Costs not included, such as property transfer tax (ITBI), deed and rural land tax (ITR)'],
        botao: 'Talk about properties',
        mensagem: 'Hello! I would like to talk about acquiring a property and establishing a forest with IBF.',
      },
      {
        titulo: 'Sell timber that is already planted',
        texto: 'For those who already have African mahogany planted: IBF assesses the forest and connects the timber with buyers, through its own and partner platforms.',
        verificar: ['Up-to-date forest inventory', 'Age, spacing and management history', 'Environmental and origin documentation'],
        botao: 'Send my forest details',
        mensagem: 'Hello! I have African mahogany planted and would like to assess selling the timber.',
      },
      {
        titulo: 'Buy timber',
        texto: 'For industries and buyers: African mahogany from planted forests, with documented origin.',
        verificar: ['Product and specification: log, sawn timber or veneer', 'Volume and regularity of supply', 'Origin documentation and traceability'],
        botao: 'Check availability',
        mensagem: 'Hello! I represent a buyer and would like to check the availability of African mahogany timber.',
      },
    ][i],
  })),
  workshop: { titulo: 'African Mahogany Workshop', data: v(c.workshop.data), frase: v(c.workshop.frase) },
  contatoBloco: {
    titulo: 'Come and see it in person',
    texto: 'Talk to the team about available properties and the operating model, or schedule a visit to the Model Forest.',
    telefone: 'Phone',
    email: 'Email',
  },
  faqPagina: {
    titulo: 'Frequently asked questions',
    descricao: 'Answers about land ownership, costs, harvest, timber sales and monitoring your forest.',
    lead: 'Property, operation, costs and sales: the most common questions about the IBF model.',
    perguntas: [
      { p: 'Is it a condominium?', r: 'No. Each landowner has full autonomy over their own land and forest, even when the plantations are in the same region.' },
      { p: 'Is the land in my name?', r: 'Yes, from the start of the project. Each area has its own individual land registration. You can buy as an individual, as a company or with partners.' },
      { p: 'Can I visit my area?', r: 'Yes, whenever you like. Each area has its own access and visits do not need to be scheduled.' },
      { p: 'Who handles the mandatory registrations for the land and the forest?', r: 'IBF. The team can also handle the accounting for your forestry project and provides the information for your Brazilian income tax return.' },
      { p: 'Why are the payments higher at the beginning?', r: 'The first years require more work to establish the plantation. After that, the forest becomes more self-sufficient and the care it needs decreases.' },
      { p: 'Are there other expenses?', r: 'Yes. Property transfer tax (ITBI), the deed and the annual rural land tax (ITR) are not included. Selling processed timber involves harvesting, transport and processing costs. Selling the standing forest involves only the taxes on the sale.' },
      { p: 'How long until harvest?', r: 'The standard cycle ends with the final harvest at 18 years. An earlier harvest is possible, and you can sell the whole asset (land and forest) at any time.' },
      { p: 'Is the sale of the timber guaranteed?', r: 'There is no guarantee of sale. IBF studies the market, attends trade fairs, seeks partners abroad and promotes the timber on its own and third-party platforms. The main buyers are importers in Europe and North America.' },
      { p: 'What about pests or extreme weather?', r: 'Pest control is IBF’s responsibility during planting, with preventive measures. For extreme events, third-party forestry insurance is available, for about R$ 400 per hectare per year.' },
      { p: 'How is the contract adjusted?', r: 'Annually, by a basket of indices suited to each type of operation.' },
      { p: 'Why is there no registration with the CVM?', r: 'Because you directly own the land and the forest. For that reason, commercial African mahogany reforestation is not treated as a security regulated by the CVM, Brazil’s securities commission.' },
    ] as typeof faq,
    aviso: 'Forestry production is a long-term activity, subject to variations in climate, the market and timber prices.',
  },
  mogno: {
    titulo: 'African mahogany',
    descricao: 'What African mahogany is, why its timber is so valued and where it goes.',
    lead: 'A fast-growing exotic tree of the Meliaceae family that produces fine hardwood with a market in Brazil and abroad.',
    porqueTitulo: 'Why this timber is so valued',
    porque: [
      'African mahogany timber combines beauty, durability and ease of working. That is why it has high added value and is used where appearance and strength matter.',
      'It grows faster than other fine hardwood species, which allows a commercial cycle of about 18 years until the final harvest.',
    ],
    usosTitulo: 'Where it is used',
    usos: ['High-end furniture', 'Marine industry', 'Construction', 'Veneers', 'Luxury interiors'],
    compradoresTitulo: 'Who IBF sells to',
    compradores: 'The main buyers are importers in Europe and North America. Where each lot of timber goes depends on the location and size of the project.',
  },
  privacidade: {
    titulo: 'Privacy policy',
    texto: 'This site does not use forms or tracking cookies. To find out how IBF handles your data or to exercise your rights under the LGPD, Brazil’s data protection law, write to',
  },
};

