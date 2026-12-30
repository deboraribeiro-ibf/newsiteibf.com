// Parceiros do IBF, a partir de ibflorestas.com.br/parceiros-ibf (lista de dez/2026).
// logo: nome do arquivo em public/parceiros/. Sem o arquivo, o card mostra só o nome.
// d: descrição curta em [pt, en, es, zh]. Vazia quando a página original não descreve a parceria.
export type Grupo = 'plantio' | 'viveiros' | 'rede';
export type Parceiro = { nome: string; logo: string; grupo: Grupo; d?: [string, string, string, string] };

export const grupos: Record<Grupo, [string, string, string, string]> = {
  plantio: ['Plantio e compensação', 'Planting and offsetting', 'Plantación y compensación', '植树与碳补偿'],
  viveiros: ['Viveiros, insumos e tecnologia', 'Nurseries, supplies and technology', 'Viveros, insumos y tecnología', '苗圃、物资与技术'],
  rede: ['Redes, instituições e projetos', 'Networks, institutions and projects', 'Redes, instituciones y proyectos', '网络、机构与项目'],
};

export const parceiros: Parceiro[] = [
  // Plantio e compensação
  { nome: 'Google', logo: 'google-1.png', grupo: 'plantio', d: ['Uma árvore por Doodle recebido: a Floresta Doodle', 'One tree for every Doodle received: the Doodle Forest', 'Un árbol por cada Doodle recibido: el Bosque Doodle', '每收到一幅涂鸦种一棵树：涂鸦森林'] },
  { nome: 'Site Sustentável', logo: 'site.s.png', grupo: 'plantio', d: ['Neutralização de emissões de sites por pageviews', 'Offsetting website emissions by page views', 'Compensación de emisiones de sitios web por visitas', '按网页浏览量抵消网站排放'] },
  { nome: 'Produquímica', logo: 'produquimica.png', grupo: 'plantio', d: ['Parceira do Programa Florestas Corporativas', 'Partner in the Corporate Forests Program', 'Socia del Programa Bosques Corporativos', '企业森林计划合作伙伴'] },
  { nome: 'VLI', logo: 'vli.png', grupo: 'plantio', d: ['Recomposição florestal', 'Forest restoration', 'Recomposición forestal', '森林恢复'] },
  { nome: 'ALD Automotive', logo: 'ald.png', grupo: 'plantio', d: ['Árvores nativas para neutralizar emissões da frota', 'Native trees to offset fleet emissions', 'Árboles nativos para compensar las emisiones de la flota', '种植本土树木抵消车队排放'] },
  { nome: 'Centro de Criogenia Brasil', logo: 'ccb.png', grupo: 'plantio', d: ['Árvores nativas ligadas à coleta de células-tronco', 'Native trees linked to stem-cell collection', 'Árboles nativos vinculados a la recolección de células madre', '与干细胞采集相关的本土植树'] },
  { nome: 'Alemanha', logo: 'alemanha.png', grupo: 'plantio', d: ['Doou 1.000 mudas ao Programa Plante Árvore', 'Donated 1,000 seedlings to the Plant a Tree Program', 'Donó 1.000 plántulas al Programa Plante Árvore', '向“植树计划”捐赠 1000 株树苗'] },
  { nome: 'Instituto Atsushi e Kimiko Yoshii', logo: 'iaky.png', grupo: 'plantio', d: ['Compensação de emissões pelo Plante Árvore', 'Emissions offsetting through Plant a Tree', 'Compensación de emisiones con Plante Árvore', '通过“植树计划”抵消排放'] },
  { nome: 'Sicredi', logo: 'sicredi.png', grupo: 'plantio', d: ['Árvores nativas para compensar emissões nas pistas', 'Native trees to offset racing emissions', 'Árboles nativos para compensar emisiones en las carreras', '种植本土树木抵消赛车排放'] },
  { nome: 'Bristol e Pivaudran', logo: 'bristol.png', grupo: 'plantio', d: ['4.130 árvores nativas para neutralizar emissões', '4,130 native trees to offset emissions', '4.130 árboles nativos para compensar emisiones', '种植 4130 棵本土树木抵消排放'] },
  { nome: 'Itautec', logo: 'itautec.png', grupo: 'plantio', d: ['Ação socioambiental com 1.000 árvores nativas', 'Social and environmental action with 1,000 native trees', 'Acción socioambiental con 1.000 árboles nativos', '种植 1000 棵本土树木的社会环境行动'] },
  { nome: 'Grupo Memorial', logo: 'grupo-memorial.png', grupo: 'plantio', d: ['Projeto de cremação ecológica', 'Ecological cremation project', 'Proyecto de cremación ecológica', '生态火化项目'] },
  { nome: 'Apex', logo: 'apex.png', grupo: 'plantio', d: ['1.001 árvores para compensação ambiental', '1,001 trees for environmental offsetting', '1.001 árboles para compensación ambiental', '种植 1001 棵树用于环境补偿'] },
  { nome: 'Unimed Brasil', logo: 'unimed.png', grupo: 'plantio', d: ['Compensação de emissões pelo Plante Árvore', 'Emissions offsetting through Plant a Tree', 'Compensación de emisiones con Plante Árvore', '通过“植树计划”抵消排放'] },
  { nome: 'Usina Santa Isabel', logo: 'usina-santa-isabel.png', grupo: 'plantio', d: ['Empresa com o Selo Amiga da Floresta', 'Holder of the Friend of the Forest seal', 'Empresa con el Sello Amiga del Bosque', '获得“森林之友”认证的企业'] },
  { nome: 'Usina Caeté', logo: 'usina-caete.png', grupo: 'plantio', d: ['Mais de 300 mil árvores nativas plantadas', 'Over 300,000 native trees planted', 'Más de 300.000 árboles nativos plantados', '已种植超过 30 万棵本土树木'] },
  { nome: 'Usina Dracena', logo: 'usina-dracena.png', grupo: 'plantio', d: ['Programa Semear: ressocialização e plantio', 'Semear Program: social reintegration and planting', 'Programa Semear: reinserción social y plantación', '“播种计划”：社会融入与植树'] },
  { nome: 'Usina Ipê', logo: 'usina-ipe.png', grupo: 'plantio', d: ['Programa Semear: ressocialização e plantio', 'Semear Program: social reintegration and planting', 'Programa Semear: reinserción social y plantación', '“播种计划”：社会融入与植树'] },
  { nome: 'Ecodrive', logo: 'ecodrive.png', grupo: 'plantio', d: ['Compensação das emissões da frota', 'Offsetting fleet emissions', 'Compensación de las emisiones de la flota', '抵消车队排放'] },
  { nome: 'Panasonic', logo: 'panasonic.png', grupo: 'plantio', d: ['Eco Ideias Londrina: 5.000 árvores', 'Eco Ideias Londrina: 5,000 trees', 'Eco Ideias Londrina: 5.000 árboles', '隆德里纳生态创意：5000 棵树'] },
  { nome: 'Instituto Ressoar', logo: 'ressoar.png', grupo: 'plantio', d: ['Plantio de mudas doadas pelo IBF em Santos', 'Planting seedlings donated by IBF in Santos', 'Plantación de plántulas donadas por el IBF en Santos', '在桑托斯种植 IBF 捐赠的树苗'] },
  { nome: 'Sigla Construtora', logo: 'sigla.png', grupo: 'plantio', d: ['Compensação de emissões pelo Plante Árvore', 'Emissions offsetting through Plant a Tree', 'Compensación de emisiones con Plante Árvore', '通过“植树计划”抵消排放'] },
  { nome: 'Cartão OuroFácil', logo: 'cartao.png', grupo: 'plantio', d: ['Uma árvore plantada a cada cartão vendido', 'One tree planted for every card sold', 'Un árbol plantado por cada tarjeta vendida', '每售出一张卡种一棵树'] },
  { nome: 'Faculdade Arthur Thomas', logo: 'faculdade-arthur-thomas.png', grupo: 'plantio', d: ['Uma árvore por inscrito no vestibular', 'One tree for every entrance-exam applicant', 'Un árbol por cada inscrito en el examen de ingreso', '每位入学考试报名者种一棵树'] },
  { nome: 'bandUP!', logo: 'band-up.png', grupo: 'plantio', d: ['Uma árvore a cada produto vendido', 'One tree for every product sold', 'Un árbol por cada producto vendido', '每售出一件商品种一棵树'] },
  { nome: 'Brahman Sustentável', logo: 'brahman.png', grupo: 'plantio', d: ['Ações para uma pecuária sustentável', 'Actions for sustainable cattle farming', 'Acciones por una ganadería sostenible', '推动可持续畜牧业的行动'] },

  // Viveiros, insumos e tecnologia
  { nome: 'Tigre', logo: 'tigre.png', grupo: 'viveiros', d: ['Tubos e conexões para viveiros de mudas nativas', 'Pipes and fittings for native-seedling nurseries', 'Tubos y conexiones para viveros de plántulas nativas', '为本土苗圃提供管材和管件'] },
  { nome: 'Schneider', logo: 'schneider.png', grupo: 'viveiros', d: ['Materiais para os viveiros florestais', 'Materials for the forest nurseries', 'Materiales para los viveros forestales', '为林业苗圃提供材料'] },
  { nome: 'Tropical Estufas', logo: 'tropical-estufas.png', grupo: 'viveiros', d: ['Patrocinou uma estufa de germinação', 'Sponsored a germination greenhouse', 'Patrocinó un invernadero de germinación', '赞助了一座育苗温室'] },
  { nome: 'Visafertil', logo: 'visafertil.png', grupo: 'viveiros', d: ['Fornecimento de substratos', 'Supply of growing media', 'Suministro de sustratos', '提供育苗基质'] },
  { nome: 'ISLA Sementes', logo: 'isla.png', grupo: 'viveiros' },
  { nome: 'Media Factory', logo: 'media-factory.png', grupo: 'viveiros', d: ['Serviços de tecnologia', 'Technology services', 'Servicios de tecnología', '技术服务'] },
  { nome: 'Território Online', logo: 'territorio.png', grupo: 'viveiros', d: ['Recursos para o projeto Sementes do Trabalho', 'Resources for the Seeds of Work project', 'Recursos para el proyecto Semillas del Trabajo', '为“劳动之种”项目提供资源'] },
  { nome: 'Shiva Conexões', logo: 'logo-shiva-conec.png', grupo: 'viveiros' },
  { nome: 'Hidracamp Irrigação', logo: 'hidrocamp.png', grupo: 'viveiros', d: ['Serviços de tecnologia', 'Technology services', 'Servicios de tecnología', '技术服务'] },
  { nome: 'Carrer Agrícola', logo: 'carrer.png', grupo: 'viveiros', d: ['Irrigação para os viveiros do Programa Semear', 'Irrigation for the Semear Program nurseries', 'Riego para los viveros del Programa Semear', '为“播种计划”苗圃提供灌溉'] },
  { nome: 'Irritron', logo: 'irritron.png', grupo: 'viveiros', d: ['Materiais para os viveiros do Programa Semear', 'Materials for the Semear Program nurseries', 'Materiales para los viveros del Programa Semear', '为“播种计划”苗圃提供材料'] },
  { nome: 'Equipesca', logo: 'equipesca.png', grupo: 'viveiros', d: ['Materiais para os viveiros do Programa Semear', 'Materials for the Semear Program nurseries', 'Materiales para los viveros del Programa Semear', '为“播种计划”苗圃提供材料'] },
  { nome: 'Irrigaplan', logo: 'irrigaplan.png', grupo: 'viveiros', d: ['Irrigação para os viveiros do Programa Semear', 'Irrigation for the Semear Program nurseries', 'Riego para los viveros del Programa Semear', '为“播种计划”苗圃提供灌溉'] },
  { nome: 'Majestic', logo: 'majestic.png', grupo: 'viveiros', d: ['Tubos de irrigação para o Programa Semear', 'Irrigation tubes for the Semear Program', 'Tubos de riego para el Programa Semear', '为“播种计划”提供灌溉管'] },
  { nome: 'Aluminox', logo: 'aluminox.png', grupo: 'viveiros', d: ['Materiais plásticos para o Programa Semear', 'Plastic materials for the Semear Program', 'Materiales plásticos para el Programa Semear', '为“播种计划”提供塑料材料'] },
  { nome: 'Florestal Plast', logo: 'florestalplast.png', grupo: 'viveiros', d: ['Horticultura florestal', 'Forest horticulture', 'Horticultura forestal', '林业园艺'] },
  { nome: 'Laborsolo', logo: 'logo-200x200-laborsolo-1.png', grupo: 'viveiros', d: ['Análises agronômicas, Londrina (PR)', 'Agronomic analysis, Londrina (Paraná)', 'Análisis agronómicos, Londrina (Paraná)', '农艺分析，隆德里纳（巴拉那州）'] },
  { nome: 'IFA', logo: 'ifa.png', grupo: 'viveiros', d: ['Serviços de projetos florestais', 'Forestry project services', 'Servicios de proyectos forestales', '林业项目服务'] },
  { nome: 'Conquista Montanhismo', logo: 'conquista.png', grupo: 'viveiros', d: ['Kit de coleta de sementes do Sementes do Trabalho', 'Seed-collection kit for Seeds of Work', 'Kit de recolección de semillas de Semillas del Trabajo', '为“劳动之种”提供采种工具包'] },
  { nome: 'Instituto Carlos Roberto Hansen', logo: 'instituto-c-r-h.png', grupo: 'viveiros' },

  // Redes, instituições e projetos
  { nome: 'Pacto Global da ONU', logo: 'global-compact.png', grupo: 'rede', d: ['O IBF é parceiro desde 2007', 'IBF has been a participant since 2007', 'El IBF es socio desde 2007', 'IBF 自 2007 年起参与'] },
  { nome: 'Pacto pela Restauração da Mata Atlântica', logo: 'pacto-mata.png', grupo: 'rede', d: ['O IBF é membro', 'IBF is a member', 'El IBF es miembro', 'IBF 是成员'] },
  { nome: 'Plant-for-the-Planet', logo: 'plant-for-the-planet.png', grupo: 'rede', d: ['Integrante da The Billion Tree Campaign', 'Part of The Billion Tree Campaign', 'Integrante de The Billion Tree Campaign', '“十亿棵树运动”成员'] },
  { nome: 'Ministério Público do Paraná', logo: 'ministerio.png', grupo: 'rede' },
  { nome: 'PUCPR', logo: 'pucpr.png', grupo: 'rede', d: ['Revitalização do Rio Belém, em Curitiba', 'Revitalizing the Belém River in Curitiba', 'Revitalización del río Belém, en Curitiba', '库里蒂巴贝伦河治理'] },
  { nome: 'Abrace esta Causa', logo: 'abrace-esta-causa.png', grupo: 'rede', d: ['Revitalização do Rio Belém, em Curitiba', 'Revitalizing the Belém River in Curitiba', 'Revitalización del río Belém, en Curitiba', '库里蒂巴贝伦河治理'] },
  { nome: 'SENAI', logo: 'senai.png', grupo: 'rede', d: ['Qualificação profissional', 'Professional training', 'Formación profesional', '职业培训'] },
  { nome: 'AIESEC', logo: 'aiesec.png', grupo: 'rede', d: ['Rede global de jovens universitários', 'Global network of university students', 'Red global de jóvenes universitarios', '全球大学生网络'] },
  { nome: 'Record Cambé', logo: 'record.png', grupo: 'rede', d: ['Parceira de comunicação', 'Media partner', 'Socio de comunicación', '媒体合作伙伴'] },
  { nome: 'Harmonia Verde Paisagismo', logo: 'harmonia.png', grupo: 'rede', d: ['Reforma de uma creche no Extreme Makeover Social', 'Daycare renovation on Extreme Makeover Social', 'Reforma de una guardería en Extreme Makeover Social', '在《改造大行动》中翻新托儿所'] },
  { nome: 'Geração Sustentável', logo: 'geracao.png', grupo: 'rede', d: ['Concurso de vídeos ambientais para estudantes', 'Environmental video contest for students', 'Concurso de videos ambientales para estudiantes', '面向学生的环保视频大赛'] },
  { nome: 'Canto Redondo', logo: 'canto-redondo.png', grupo: 'rede', d: ['Projetos de cultura e patrimônio', 'Culture and heritage projects', 'Proyectos de cultura y patrimonio', '文化与遗产项目'] },
  { nome: 'Veolia Water', logo: 'veolia.png', grupo: 'rede', d: ['Soluções para tratamento de água', 'Water treatment solutions', 'Soluciones para el tratamiento de agua', '水处理解决方案'] },
  { nome: 'Duke Energy', logo: 'duke-energy.png', grupo: 'rede', d: ['Setor de energia', 'Energy sector', 'Sector energético', '能源行业'] },
  { nome: 'Elektro', logo: 'elektro.png', grupo: 'rede', d: ['Distribuição de energia', 'Power distribution', 'Distribución de energía', '电力分销'] },
  { nome: 'UMOE Bioenergy', logo: 'umoe.png', grupo: 'rede' },
  { nome: 'Bio Energia', logo: 'bio-energia.png', grupo: 'rede', d: ['Cana-de-açúcar para alimento e energia renovável', 'Sugarcane for food and renewable energy', 'Caña de azúcar para alimentos y energía renovable', '甘蔗用于食品和可再生能源'] },
  { nome: 'Usina Rio Vermelho', logo: 'usina-rio-vermelho.png', grupo: 'rede', d: ['Junqueirópolis (SP)', 'Junqueirópolis (São Paulo)', 'Junqueirópolis (São Paulo)', '容凯罗波利斯（圣保罗州）'] },
];
