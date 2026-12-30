# Novo site do IBF (Instituto Brasileiro de Florestas)

Página única de rolagem contínua, feita com [Astro](https://astro.build), GSAP (ScrollTrigger) e Lenis.

## Rodar no computador

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # site final em dist/
```

## Estrutura da página inicial

1. **Topo**: vídeo de fundo, título, contadores e botão "Visitar a Floresta Modelo" (link da landing page em `src/data/site.ts`)
2. **Portas de entrada**: adquirir terra, vender madeira plantada, comprar madeira
3. **Institucional**: história da família, propósito, missão, visão, valores e unidades
4. **História**: linha do tempo horizontal que avança com a rolagem (cena fixada)
5. **Produção**: o tronco ganha um anel por ano conforme a rolagem; etapas do manejo
6. **Mercado**: mapa-múndi (origem, mercados e fluxos), painel de preços, cenário no Brasil
7. **Negócios**: três caminhos (#adquirir, #vender, #comprar)
8. **Visita**: formulário que abre o WhatsApp com a mensagem pronta
9. **Workshop Mogno Africano**

Em celular e com "reduzir movimento" ligado, as cenas fixadas viram listas comuns e os vídeos ficam parados.

## Onde editar

| O quê | Arquivo |
|---|---|
| Toda a copy da página inicial (português) | `src/data/conteudo.ts` |
| Parceiros (nome, grupo, descrição nos 4 idiomas) | `src/data/parceiros.ts`; logos em `public/parceiros/` com o nome indicado em cada item |
| Versões em inglês, espanhol e chinês | `src/i18n/en.ts`, `es.ts`, `zh.ts` (textos de interface em português: `src/i18n/pt.ts`) |
| Contatos, endereços, redes, menu, links externos, FAQ | `src/data/site.ts` |
| Cores, fontes, botões, topo, rodapé | `src/styles/global.css`, `src/layouts/Base.astro` |
| Animações | `src/scripts/movimento.ts` |
| Logo (provisório) | `src/components/Logo.astro` |
| Vídeos de fundo | `public/media/*.mp4` (com pôster `.jpg` do mesmo nome) |

## Como atualizar o painel de preços

Tudo fica em `src/data/conteudo.ts`, no bloco `precos`:

Periodicidade: uma vez por mês, preço e câmbio no mesmo dia. Responsável: Débora.

1. Baixe a edição mais recente do ITTO Tropical Timber Market Report (itto.int > Market Information Service, cadastro gratuito).
2. Nas tabelas de África Ocidental e Gana, copie: tora Acajou/Khaya/N'Gollon (LM), serrada Khaya FAS GMS,
   serrada Khaya ivorensis de Gana (seca ao ar e em estufa) e lâmina faqueada de mogno de Gana. Todos em € por m³ FOB.
3. Atualize `fonte.edicao` e `fonte.periodo` (datas no formato AAAA-MM-DD, ex.: `{ de: '2026-12-01', ate: '2026-12-15' }`).
4. Atualize `cambio.eurBrl` e `cambio.data` juntos (data no formato AAAA-MM-DD). Os valores em reais são calculados sozinhos.
   Preços, câmbio e datas valem para os quatro idiomas: o site escreve as datas no formato de cada idioma.
5. Faça o push. O site publica em cerca de um minuto.

Escopo: o ITTO cobre exportações da África Ocidental e Central. Não traz preço de mogno plantado no Brasil,
e o site deixa isso escrito abaixo da tabela.

## Idiomas

O português fica na raiz (`/`) e as versões em inglês, espanhol e chinês simplificado em `/en/`, `/es/` e `/zh/`,
com as mesmas páginas. O seletor de idioma fica no cabeçalho.

- Mudou um texto em `src/data/conteudo.ts`? Atualize a mesma frase em `src/i18n/en.ts`, `es.ts` e `zh.ts`.
- Números, preços, câmbio, fotos e marcadores [A VALIDAR] vêm do arquivo em português e valem para todos os idiomas.
- O cenário do IBGE (bloco `cenario`) tem os números escritos por extenso em cada idioma: atualize os quatro arquivos quando sair a PEVS nova.
- As traduções seguem a diretriz de comunicação (sem "investment", "inversión", "投资"). Antes do lançamento, peça revisão de um falante nativo, principalmente no chinês.

## Copy

Segue `docs/diretriz-comunicacao.md` e a apresentação de redesign: abordagem patrimonial, sem a palavra
investimento e sem números de retorno. Dados sem fonte aparecem como **[A VALIDAR]** ou **[A CONFIRMAR]**
até o diretor validar. Nunca substitua por números estimados.

## Identidade visual (kit provisório do redesign)

- Verde-escuro `#0C3733` (principal), verde-lima `#9BBD11` (só destaques), creme `#FCEFE2` (fundo claro), cinza `#3C3C3B` (texto)
- Títulos: Barlow Condensed Bold, caixa alta. Textos: Montserrat Light com destaques em Bold

## Vídeos

Trechos dos vídeos "Visita à floresta" e "Pedro Lopes", sem pessoas e sem letreiros, em câmera lenta leve
e em loop: `heroi` (copa, tronco, fileiras, pôr do sol), `faixa` (madeira serrada, estrutura, móveis),
`historia` (floresta ao entardecer, copas) e `visita` (viveiro e plantio vistos de drone).

## Pendências

### Conteúdo (depende do IBF / diretor)
- [ ] Logo oficial em SVG (versão integral ou reduzida dentro do círculo)
- [ ] Link da landing page da Floresta Modelo (`links.florestaModelo` em `src/data/site.ts`)
- [ ] Números do topo: proprietários, hectares, árvores
- [ ] Números da produção: hectares, árvores em manejo, volume estimado
- [ ] Datas da linha do tempo marcadas [A CONFIRMAR]
- [x] Cenário de mercado atualizado para IBGE PEVS 2025 (os números antigos eram da PEVS 2020; o de 21 mi m³ saiu por não ter fonte)
- [ ] Atualizar o cenário quando sair a PEVS 2026 (setembro/outubro de 2027)
- [x] Painel de preços preenchido com ITTO 30:22 (16 a 30 nov 2026) e câmbio de 21/12/2026
- [ ] Conferir a edição de 1 a 15 dez 2026 do ITTO (não foi possível abrir o PDF daqui)
- [x] Atualização do painel: mensal, preço e câmbio no mesmo dia, por Débora
- [ ] Países do mapa (origem e mercados)
- [ ] Aprovação de propósito, missão, visão e valores
- [ ] Data e frase do próximo Workshop
- [ ] Endereços do blog e do site ambiental (.org)
- [ ] Novo endereço da sede em Londrina
- [ ] Texto oficial da política de privacidade (LGPD)
- [ ] Foto definitiva de embarcação (hoje provisória do Unsplash)
- [ ] Decidir seção "Quem conduz" (retratos do Jasiel e equipe)

### Copy
- [ ] Revisar dobra a dobra: portas, institucional, história, produção, aplicações, mercado, negócios, visita, workshop
- [ ] Revisar as páginas Mogno africano e Perguntas frequentes à luz da diretriz

### Técnico e lançamento
- [ ] Conectar Cloudflare Pages (ou Netlify) e tornar o repositório privado (ver `PUBLICAR.md`)
- [ ] Apontar o domínio do IBF
- [ ] No lançamento: remover a meta `noindex` (`src/layouts/Base.astro`), a linha `X-Robots-Tag` (`public/_headers`) e liberar `User-agent: *` em `public/robots.txt`
- [ ] Imagem de compartilhamento (og:image) para WhatsApp e redes
- [ ] Decidir integração do formulário (hoje abre o WhatsApp) com CRM ou e-mail
- [ ] Analytics, se houver, com aviso de cookies (LGPD)
- [ ] Teste em aparelhos reais (iPhone/Safari e Android)

## Publicação

Para publicar com o repositório privado (Cloudflare Pages ou Netlify), veja `PUBLICAR.md`.

`.github/workflows/deploy.yml` publica no GitHub Pages a cada push na `main`
(ative em Settings > Pages > Source: GitHub Actions). Com domínio próprio, remova `BASE_PATH` do workflow.
