// Dados centrais do IBF. Edite aqui para atualizar o site inteiro.

export const contato = {
  telefone: '(11) 4063-5206',
  telefoneHref: 'tel:+551140635206',
  email: 'contato@ibflorestas.org.br',
  whatsapp:
    'https://api.whatsapp.com/send?phone=5511985320039&text=' +
    encodeURIComponent('Olá! Quero conversar com a equipe do IBF.'),
  enderecos: [
    {
      cidade: 'Londrina (PR)',
      papel: 'Sede administrativa',
      // Endereço omitido enquanto a sede muda de escritório. Preencha as linhas quando o novo estiver definido.
      linhas: [] as string[],
    },
    {
      cidade: 'Curitiba (PR)',
      papel: 'Unidade de tecnologia',
      linhas: ['R. Cândido de Abreu, 470, sala 411', 'Centro Cívico, Curitiba/PR', 'CEP 80530-000'],
    },
  ],
  cnpj: '35.273.310/0001-64',
  razaoSocial: 'Instituto Brasileiro de Florestas LTDA',
};

// WhatsApp da LP da Floresta Modelo (visita.ibflorestas.com.br/floresta-modelo), usado no botão "Conversar com o IBF".
export const whatsappFlorestaModelo = '554391007361';

export const redes = [
  { nome: 'Instagram', href: 'https://www.instagram.com/ibflorestas/' },
  { nome: 'YouTube', href: 'https://www.youtube.com/channel/UCTmuw_DMyaMfHX_904wiP8g' },
  { nome: 'LinkedIn', href: 'https://br.linkedin.com/company/ibflorestas' },
  { nome: 'Facebook', href: 'https://www.facebook.com/ibflorestas' },
  { nome: 'Spotify', href: 'https://open.spotify.com/show/56QVtt9IkD708ErnwrjspC' },
];

export const menu = [
  { label: 'Institucional', href: '/#institucional' },
  { label: 'Produção', href: '/#producao' },
  { label: 'Mercado', href: '/#mercado' },
  { label: 'Negócios', href: '/#negocios' },
];

export const links = {
  // TODO: endereço da landing page da Floresta Modelo. Enquanto vazio, os botões levam ao formulário de visita.
  florestaModelo: '',
  blog: 'https://ibflorestas.com.br/blog/', // TODO confirmar endereço do blog
  ambiental: 'https://ibflorestas.org.br', // TODO confirmar site ambiental (.org)
  workshop: 'https://workshopmognoafricano.org.br',
  clickMudas: 'https://clickmudas.com.br',
};

export const faq = [
  {
    p: 'É um condomínio?',
    r: 'Não. Cada proprietário tem autonomia total sobre a própria terra e a própria floresta, mesmo que os plantios fiquem na mesma região.',
  },
  {
    p: 'A terra fica no meu nome?',
    r: 'Sim, desde o início do projeto. Cada área tem matrícula individual. Você pode comprar como pessoa física, jurídica ou com sócios.',
  },
  {
    p: 'Posso visitar minha área?',
    r: 'Sim, quando quiser. Cada área tem acesso próprio e a visita não precisa ser agendada.',
  },
  {
    p: 'Quem cuida dos cadastros obrigatórios da terra e da floresta?',
    r: 'O IBF. A equipe também pode cuidar da contabilidade do seu empreendimento florestal e fornece as informações para a declaração de imposto de renda.',
  },
  {
    p: 'Por que os aportes são maiores no começo?',
    r: 'Os primeiros anos exigem mais trabalho para estabelecer o plantio. Depois, a floresta fica mais autossuficiente e os cuidados diminuem.',
  },
  {
    p: 'Existem outras despesas?',
    r: 'Sim. ITBI, escritura e o ITR anual não estão incluídos. Vender a madeira processada envolve custos de colheita, transporte e beneficiamento. Vender a floresta em pé envolve apenas os impostos da venda.',
  },
  {
    p: 'Quanto tempo leva até a colheita?',
    r: 'O ciclo padrão termina com o corte final aos 18 anos. A colheita antecipada é possível, e você pode vender o ativo inteiro (terra e floresta) a qualquer momento.',
  },
  {
    p: 'A venda da madeira é garantida?',
    r: 'Não há garantia de venda. O IBF estuda o mercado, participa de feiras, busca parceiros no exterior e divulga a madeira em plataformas próprias e de terceiros. Os principais compradores são importadores da Europa e da América do Norte.',
  },
  {
    p: 'E se houver pragas ou eventos climáticos?',
    r: 'O controle de pragas é responsabilidade do IBF durante a implantação, com medidas preventivas. Para eventos extremos, existe seguro florestal de terceiros, por cerca de R$ 400 por hectare ao ano.',
  },
  {
    p: 'Como o contrato é reajustado?',
    r: 'Anualmente, por uma cesta de índices adequada a cada tipo de operação.',
  },
  {
    p: 'Por que não há registro na CVM?',
    r: 'Porque você é dono direto da terra e da floresta. Por isso, o reflorestamento comercial de mogno africano não é tratado como um valor mobiliário regulado pela CVM.',
  },
];

export const aviso =
  'A produção florestal é uma atividade de longo prazo, sujeita a variações climáticas, de mercado e de preço da madeira.';
