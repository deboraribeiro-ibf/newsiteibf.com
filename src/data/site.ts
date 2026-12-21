// Dados centrais do IBF. Edite aqui para atualizar o site inteiro.

export const contato = {
  telefone: '(11) 4063-5206',
  telefoneHref: 'tel:+551140635206',
  email: 'contato@ibflorestas.org.br',
  whatsapp:
    'https://api.whatsapp.com/send?phone=5511985320039&text=' +
    encodeURIComponent('Olá! Quero saber mais sobre as florestas de mogno africano do IBF.'),
  enderecos: [
    {
      cidade: 'Londrina (PR)',
      papel: 'Sede administrativa',
      linhas: ['Av. Aminthas de Barros, 611, sala 04', 'Ipanema, Londrina/PR', 'CEP 86015-180'],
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

export const redes = [
  { nome: 'Instagram', href: 'https://www.instagram.com/ibflorestas/' },
  { nome: 'YouTube', href: 'https://www.youtube.com/channel/UCTmuw_DMyaMfHX_904wiP8g' },
  { nome: 'LinkedIn', href: 'https://br.linkedin.com/company/ibflorestas' },
  { nome: 'Facebook', href: 'https://www.facebook.com/ibflorestas' },
  { nome: 'Spotify', href: 'https://open.spotify.com/show/56QVtt9IkD708ErnwrjspC' },
];

export const menu = [
  { label: 'Como funciona', href: '/#como-funciona' },
  { label: 'O mogno africano', href: '/mogno-africano' },
  { label: 'Quem somos', href: '/quem-somos' },
  { label: 'Dúvidas', href: '/perguntas-frequentes' },
];

export const etapas = [
  {
    titulo: 'Aquisição da propriedade',
    ibf: 'O IBF disponibiliza a área, faz a due diligence e transfere a titularidade.',
    voce: 'A terra passa para o seu nome, com matrícula individual e documentação correspondente.',
  },
  {
    titulo: 'Implantação da floresta',
    ibf: 'O IBF executa preparo do solo, plantio e todas as etapas de implantação.',
    voce: 'A operação florestal é contratada com o IBF, em condições definidas em contrato.',
  },
  {
    titulo: 'Manutenção e manejo',
    ibf: 'Engenheiros florestais conduzem manutenção, acompanhamento técnico, manejo e desbastes.',
    voce: 'Você acompanha a operação pelo aplicativo Florestas com Propósito e por relatórios anuais.',
  },
  {
    titulo: 'Comercialização da madeira',
    ibf: 'O IBF conduz a madeira à comercialização, conforme o planejamento da operação.',
    voce: 'A propriedade, terra e floresta, segue sua e pode ser vendida a qualquer momento.',
  },
];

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
