// Español. Los números, precios y tipo de cambio vienen de src/data/conteudo.ts; aquí solo están los textos.
// Guía de comunicación: nunca "inversión", "inversionista" ni "rentabilidad". Hablar de propiedad, operación y mercado.
import * as c from '../data/conteudo';
import { faq } from '../data/site';
import type { Textos } from './index';

const AV = '[A VALIDAR]';
const AC = '[A CONFIRMAR]';
const v = <T,>(x: T) => (x === c.AV ? AV : x === c.AC ? AC : x);

const produto: Record<string, string> = { Tora: 'Troza', 'Madeira serrada': 'Madera aserrada', 'Lâmina faqueada': 'Chapa a la plana' };
const origem: Record<string, string> = { 'África Ocidental': 'África Occidental', Gana: 'Ghana' };
const espec = (s: string) =>
  s.replace('qualidade LM', 'calidad LM').replace('seca ao ar', 'secada al aire').replace('seca em estufa', 'secada en horno').replace(/^Mogno$/, 'Caoba');
const papeis: Record<string, string> = { 'Sede administrativa': 'Sede administrativa', 'Unidade de tecnologia': 'Unidad de tecnología', 'Click Mudas': 'Vivero Click Mudas' };

export const es: Textos = {
  lang: 'es' as any,
  locale: 'es-ES',
  AV,
  AC,
  meta: {
    titulo: 'IBF Instituto Brasileño de Bosques | Caoba africana, de la tierra a la madera noble',
    sufixo: 'IBF Instituto Brasileño de Bosques',
    descricao: 'El IBF une propiedad rural, producción forestal de caoba africana y comercialización de madera noble.',
  },
  nav: {
    pular: 'Ir al contenido',
    inicio: 'IBF, página de inicio',
    principal: 'Principal',
    principalCelular: 'Principal (móvil)',
    menu: 'Menú',
    idioma: 'Idioma',
    itens: [
      { label: 'Institucional', hash: 'institucional' },
      { label: 'Producción', hash: 'producao' },
      { label: 'Mercado', hash: 'mercado' },
      { label: 'Socios', hash: 'parceiros' },
      { label: 'Negocios', hash: 'negocios' },
    ],
    visitarA: 'Visitar el ',
    florestaModelo: 'Bosque Modelo',
  },
  telefone: '+55 11 4063-5206',
  papeis,
  rodape: {
    resumo: 'Propiedad rural, producción forestal y comercialización de madera noble.',
    servicos: 'Servicios',
    empreendimento: 'Proyecto forestal',
    workshop: 'Taller Caoba Africana (en portugués)',
    loja: 'Tienda Click Mudas (Brasil)',
    faq: 'Preguntas frecuentes',
    enderecos: 'Direcciones',
    acompanhe: 'Síguenos',
    noticias: 'Noticias del mercado (en portugués)',
    mudas: ['El IBF no dona plántulas. Para proyectos de reforestación y educación ambiental, consulte el ', 'contenido ambiental', ' (en portugués).'],
    direitos: 'Textos, imágenes y videos protegidos por derechos de autor. Prohibida la reproducción sin autorización.',
    privacidade: 'Política de privacidad',
  },
  inicio: {
    visitar: 'Visitar el Bosque Modelo',
    conhecer: 'Conocer el IBF',
    portasRotulo: 'Cómo podemos ayudar',
    proposito: 'Propósito',
    missao: 'Misión',
    visao: 'Visión',
    valores: 'Valores',
    historia: 'Historia',
    historiaTexto: 'De la madera nativa al bosque plantado: el camino que llevó al IBF.',
    tronco: ['Año ', ' de 18'],
    fotoPendente: '[FOTO A VALIDAR]',
    mapaRotulo: 'Mapamundi: países de origen y producción de la caoba africana y principales mercados consumidores',
    legenda: ['Origen y producción', 'Principales mercados consumidores', 'Flujo de la madera plantada en Brasil', 'países a validar con el equipo comercial'],
    painel: 'Panel de precios de referencia',
    painelMeta: 'Mercado internacional de caoba africana, precios por m³ FOB',
    produto: 'Producto',
    origem: 'Origen',
    fonte: 'Fuente:',
    cambio: (valor: string, data: string) => `Tipo de cambio: R$ ${valor} por euro el ${data}.`,
    painelCompleto: 'Ver el panel de mercado completo',
    florestasBrasil: 'Bosques plantados en Brasil',
    divulgada: (data: string) => `publicada el ${data}`,
    caminhos: 'Tres caminos con el IBF',
    verifique: 'Antes de decidir, verifique',
    conheca: 'Conozca la operación de cerca antes de tomar cualquier decisión.',
    visitaTitulo: 'Venga a verlo de cerca',
    visitaTexto: 'El bosque que crece a su nombre está a una visita de distancia. Cuéntenos quién es y qué quiere conocer, y el equipo del IBF acordará la fecha con usted.',
    prefere: '¿Prefiere hablar ahora?',
    ou: 'o',
    form: {
      nome: 'Nombre',
      telefone: 'Teléfono, con código de país',
      cidade: 'Ciudad y país',
      interesse: 'Interés',
      opcoes: ['Adquirir tierra y formar un bosque', 'Vender madera que ya tengo plantada', 'Comprar madera', 'Conocer el IBF'],
      quando: '¿Cuándo prefiere visitarnos?',
      quandoExemplo: 'Ej.: segunda quincena de enero',
      enviar: 'Pedir visita por WhatsApp',
      faltando: 'Complete su nombre y teléfono para que el equipo pueda contactarle.',
      pronto: 'Abrimos WhatsApp con su mensaje listo. Solo tiene que enviarlo.',
      msgAbertura: '¡Hola! Quiero visitar el Bosque Modelo del IBF.',
      msgCampos: ['Nombre', 'Teléfono', 'Ciudad', 'Interés', 'Cuándo'],
    },
    proximaEdicao: 'Próxima edición',
    inscricao: 'Inscribirse',
  },
  heroi: {
    titulo: ['El mundo dependerá de la madera noble.', 'Hay que plantarla ahora.'],
    texto: 'El IBF une propiedad rural, producción forestal y comercialización para formar bosques de caoba africana.',
    contadores: c.heroi.contadores.map((x, i) => ({
      valor: v(x.valor),
      rotulo: ['propietarios con tierra en el IBF', 'hectáreas de caoba africana plantadas', 'árboles plantados', 'años de operación forestal, desde 2006'][i],
    })),
  },
  portas: [
    { id: 'adquirir', titulo: 'Quiero adquirir tierra y formar un bosque', texto: 'Propiedad a su nombre, operación a cargo del IBF.' },
    { id: 'vender', titulo: 'Quiero vender la madera que ya tengo plantada', texto: 'Evaluación del bosque y conexión con compradores.' },
    { id: 'comprar', titulo: 'Quiero comprar madera', texto: 'Caoba africana de bosque plantado, con origen documentado.' },
  ],
  institucional: {
    titulo: 'Una familia que planta árboles desde 1948',
    historia: [
      'La historia del IBF comienza en la Hacienda Granada, en Herculândia (São Paulo), donde Juan Martinez Garcia y Edith Aquino Garcia cultivaban plantas de la Mata Atlántica.',
      'La segunda generación llevó el trabajo a Paraná. En 1989, Higino Aquino empezó a recuperar una antigua cantera de grava degradada en Apucarana, con especies pioneras.',
      'En 2006, la tercera generación fundó el Instituto Brasileño de Bosques para convertir ese conocimiento en producción forestal profesional.',
    ],
    proposito: 'Hacer del bosque un legado que atraviese generaciones.',
    missao:
      'Estructurar propiedades rurales y conducir la producción de caoba africana con rigor técnico y transparencia, desde la implantación hasta la comercialización de la madera, conservando las áreas nativas de cada propiedad.',
    visao: 'Ser la operación forestal más transparente de Brasil, con cada rodal monitoreado y cada venta de madera documentada.',
    valores: [
      { nome: 'Transparencia', texto: 'Información clara sobre la propiedad, la operación y el mercado, con datos verificables.' },
      { nome: 'Rigor técnico', texto: 'Decisiones de manejo basadas en ingeniería forestal, inventario y ciencia.' },
      { nome: 'Respeto por la tierra', texto: 'Producción que conserva las áreas nativas y cuida el suelo y el agua de cada propiedad.' },
      { nome: 'Responsabilidad', texto: 'Compromisos claros con propietarios, equipos y las comunidades donde trabajamos.' },
      { nome: 'Constancia', texto: 'El bosque es un trabajo de largo plazo. Cada etapa se hace a su tiempo, sin atajos.' },
      { nome: 'Eficiencia', texto: 'Procesos estandarizados, uso de tecnología y mejora continua en toda la operación.' },
    ],
    unidades: c.institucional.unidades.map((x) => ({ cidade: x.cidade, papel: papeis[x.papel] ?? x.papel })),
  },
  frase: 'Las buenas decisiones sostienen el mañana.',
  linhaDoTempo: c.linhaDoTempo.map((m, i) => ({
    ...m,
    ano: m.ano === 'Hoje' ? 'Hoy' : v(m.ano),
    ...[
      { titulo: 'Raíces en la Mata Atlántica', texto: 'La familia Aquino Garcia empieza a cultivar especies nativas en la Hacienda Granada, en Herculândia (São Paulo).' },
      { titulo: 'El auge de la caoba brasileña', texto: 'La madera nativa de la Amazonía abastece el mercado internacional de muebles, embarcaciones y construcción.' },
      { titulo: 'La caoba africana llega a Brasil', texto: 'Las primeras plantaciones de la especie en el país abren camino a una alternativa plantada a la madera nativa.' },
      { titulo: 'Recuperar lo degradado', texto: 'Higino Aquino inicia la restauración de una cantera de grava en Apucarana (Paraná) con especies pioneras.' },
      { titulo: 'El origen empieza a importar', texto: 'Los mercados internacionales empiezan a exigir trazabilidad y origen documentado de la madera tropical.' },
      { titulo: 'Nace el IBF', texto: 'Los hermanos Aquino fundan el Instituto Brasileño de Bosques.' },
      { titulo: 'La silvicultura gana escala', texto: 'La plantación comercial de madera noble se consolida en Brasil como actividad de largo plazo.' },
      { titulo: 'Una estructura completa', texto: 'Propiedad rural, producción forestal y comercialización de la madera conectadas en una sola operación.' },
    ][i],
  })),
  producao: {
    ...c.producao,
    titulo: 'La caoba no tiene prisa. El manejo tampoco.',
    divisao:
      'La propiedad es suya, con titularidad y documentación. La operación forestal la conduce el IBF, con ingenieros forestales, dentro del modelo contratado.',
    etapas: c.producao.etapas.map((e, i) => ({
      ...e,
      ...[
        { nome: 'Plantación', texto: 'Preparación del suelo, plantación y cuidados intensivos en los primeros años, cuando el bosque se establece.' },
        { nome: 'Manejo', texto: 'Podas y raleos conducidos por ingenieros forestales forman troncos rectos y madera de mayor calidad.' },
        { nome: 'Inventario forestal', texto: 'Mediciones periódicas registran el crecimiento, el volumen y la sanidad de cada rodal. Usted lo sigue todo en la aplicación.' },
        { nome: 'Calidad de la madera', texto: 'Al final del ciclo, la madera se clasifica y se destina al mercado como trozas, aserrados o chapas.' },
      ][i],
    })),
    contadores: c.producao.contadores.map((x, i) => ({ valor: v(x.valor), rotulo: ['hectáreas plantadas', 'árboles en manejo', 'm³ de volumen estimado'][i] })),
  },
  aplicacoes: {
    ...c.aplicacoes,
    titulo: 'Del bosque a la industria',
    texto: 'La madera de caoba africana llega a muebles, embarcaciones, estructuras, acabados e instrumentos, en Brasil y en el exterior.',
    itens: c.aplicacoes.itens.map((x, i) => ({
      ...x,
      legenda: ['Muebles y ebanistería fina', 'Embarcaciones e industria naval', 'Madera aserrada', 'Estructuras y construcción', 'Acabados e instrumentos', 'Tablas clasificadas'][i],
    })),
  },
  mercado: {
    titulo: 'Dónde nace, crece y se consume la caoba africana',
    texto: 'La especie es nativa de África Occidental y Central. Hoy, bosques plantados en Brasil abastecen a compradores sobre todo de Europa y América del Norte.',
    precos: {
      ...c.mercado.precos,
      itens: c.mercado.precos.itens.map((x) => ({ ...x, produto: produto[x.produto] ?? x.produto, espec: espec(x.espec), origem: origem[x.origem] ?? x.origem })),
    },
    nota: 'Precios indicativos de exportación de África Occidental y Central, donde la caoba africana es nativa. No representan el precio de la caoba africana plantada en Brasil, que depende de la edad, la clase, el volumen y la negociación. Valores en reales convertidos al tipo de cambio indicado, solo como referencia.',
    cenario: [
      { valor: 'R$ 47.900 M', texto: 'fue el valor de la producción forestal brasileña en 2025, récord de la serie' },
      { valor: 'R$ 41.000 M', texto: 'vinieron de la silvicultura, los bosques plantados: el 85,6 % del total' },
      { valor: '22,5 %', texto: 'del valor de la silvicultura nacional está en Minas Gerais, el estado líder' },
      { valor: '10,4 M ha', texto: 'de bosques plantados en el país en 2025' },
    ],
    cenarioFonteNome: 'IBGE (Instituto Brasileño de Geografía y Estadística), Producción de la Extracción Vegetal y de la Silvicultura (PEVS) 2025',
  },
  parceiros: {
    titulo: 'Quién planta con el IBF',
    texto: 'Empresas, instituciones y proyectos que han plantado, apoyado o construido con el IBF: de la compensación de emisiones a los viveros forestales.',
    total: 'socios a lo largo de la historia',
  },
  negocios: c.negocios.map((n, i) => ({
    ...n,
    ...[
      {
        titulo: 'Adquirir tierra y formar un bosque',
        texto: 'Usted adquiere la propiedad rural, con transferencia de la titularidad. El IBF conduce la implantación, el mantenimiento, el manejo, los raleos y la comercialización de la madera.',
        verificar: ['Registro, reserva legal y documentación del área', 'Alcance, plazos y reajuste del contrato de operación', 'Costos no incluidos, como el impuesto de transmisión (ITBI), la escritura y el impuesto territorial rural (ITR)'],
        botao: 'Conversar sobre propiedades',
        mensagem: '¡Hola! Quiero conversar sobre adquirir una propiedad y formar un bosque con el IBF.',
      },
      {
        titulo: 'Vender la madera que ya está plantada',
        texto: 'Para quien ya tiene caoba africana plantada: el IBF evalúa el bosque y conecta la madera con compradores, mediante plataformas propias y de socios.',
        verificar: ['Inventario forestal actualizado', 'Edad, espaciamiento e historial de manejo', 'Documentación ambiental y de origen'],
        botao: 'Enviar los datos de mi bosque',
        mensagem: '¡Hola! Tengo caoba africana plantada y quiero evaluar la venta de la madera.',
      },
      {
        titulo: 'Comprar madera',
        texto: 'Para industrias y compradores: caoba africana de bosque plantado, con origen documentado.',
        verificar: ['Producto y especificación: troza, aserrado o chapa', 'Volumen y regularidad de suministro', 'Documentación de origen y trazabilidad'],
        botao: 'Consultar disponibilidad',
        mensagem: '¡Hola! Represento a un comprador y quiero consultar la disponibilidad de madera de caoba africana.',
      },
    ][i],
  })),
  workshop: { titulo: 'Taller Caoba Africana', data: v(c.workshop.data), frase: v(c.workshop.frase) },
  contatoBloco: {
    titulo: 'Venga a verlo de cerca',
    texto: 'Converse con el equipo sobre las propiedades disponibles y el modelo de operación, o programe una visita al Bosque Modelo.',
    telefone: 'Teléfono',
    email: 'Correo electrónico',
  },
  faqPagina: {
    titulo: 'Preguntas frecuentes',
    descricao: 'Respuestas sobre la propiedad de la tierra, costos, cosecha, venta de la madera y seguimiento de su bosque.',
    lead: 'Propiedad, operación, costos y comercialización: las preguntas más comunes sobre el modelo del IBF.',
    perguntas: [
      { p: '¿Es un condominio?', r: 'No. Cada propietario tiene total autonomía sobre su propia tierra y su propio bosque, aunque las plantaciones estén en la misma región.' },
      { p: '¿La tierra queda a mi nombre?', r: 'Sí, desde el inicio del proyecto. Cada área tiene registro individual. Puede comprar como persona física, como empresa o con socios.' },
      { p: '¿Puedo visitar mi área?', r: 'Sí, cuando quiera. Cada área tiene acceso propio y la visita no necesita programarse.' },
      { p: '¿Quién se encarga de los registros obligatorios de la tierra y del bosque?', r: 'El IBF. El equipo también puede encargarse de la contabilidad de su proyecto forestal y proporciona la información para la declaración del impuesto sobre la renta en Brasil.' },
      { p: '¿Por qué los pagos son mayores al principio?', r: 'Los primeros años exigen más trabajo para establecer la plantación. Después, el bosque se vuelve más autosuficiente y los cuidados disminuyen.' },
      { p: '¿Hay otros gastos?', r: 'Sí. El impuesto de transmisión (ITBI), la escritura y el impuesto territorial rural anual (ITR) no están incluidos. Vender la madera procesada implica costos de cosecha, transporte y procesamiento. Vender el bosque en pie implica solo los impuestos de la venta.' },
      { p: '¿Cuánto tiempo hasta la cosecha?', r: 'El ciclo estándar termina con la corta final a los 18 años. Es posible una cosecha anticipada, y usted puede vender el activo completo (tierra y bosque) en cualquier momento.' },
      { p: '¿La venta de la madera está garantizada?', r: 'No hay garantía de venta. El IBF estudia el mercado, participa en ferias, busca socios en el exterior y divulga la madera en plataformas propias y de terceros. Los principales compradores son importadores de Europa y América del Norte.' },
      { p: '¿Y si hay plagas o eventos climáticos?', r: 'El control de plagas es responsabilidad del IBF durante la implantación, con medidas preventivas. Para eventos extremos existe un seguro forestal de terceros, de unos R$ 400 por hectárea al año.' },
      { p: '¿Cómo se reajusta el contrato?', r: 'Anualmente, según una canasta de índices adecuada a cada tipo de operación.' },
      { p: '¿Por qué no hay registro en la CVM?', r: 'Porque usted es dueño directo de la tierra y del bosque. Por eso, la reforestación comercial de caoba africana no se trata como un valor mobiliario regulado por la CVM, la comisión de valores de Brasil.' },
    ] as typeof faq,
    aviso: 'La producción forestal es una actividad de largo plazo, sujeta a variaciones climáticas, de mercado y del precio de la madera.',
  },
  mogno: {
    titulo: 'La caoba africana',
    descricao: 'Qué es la caoba africana, por qué su madera es tan valorada y adónde va.',
    lead: 'Un árbol exótico de la familia de las meliáceas, de crecimiento rápido, que produce madera noble con mercado en Brasil y en el exterior.',
    porqueTitulo: 'Por qué esta madera vale tanto',
    porque: [
      'La madera de caoba africana reúne belleza, durabilidad y facilidad de trabajo. Por eso tiene un alto valor agregado y se usa donde la apariencia y la resistencia importan.',
      'Crece más rápido que otras especies de madera noble, lo que permite un ciclo comercial de unos 18 años hasta la corta final.',
    ],
    usosTitulo: 'Dónde se usa',
    usos: ['Muebles de alta gama', 'Industria naval', 'Construcción', 'Chapas y laminados', 'Ornamentación de lujo'],
    compradoresTitulo: 'A quién vende el IBF',
    compradores: 'Los principales compradores son importadores de Europa y América del Norte. El destino de cada lote de madera depende de la ubicación y del tamaño del proyecto.',
  },
  privacidade: {
    titulo: 'Política de privacidad',
    texto: 'Este sitio no usa formularios ni cookies de seguimiento. Para saber cómo el IBF trata sus datos o ejercer sus derechos según la LGPD, la ley brasileña de protección de datos, escriba a',
  },
};
