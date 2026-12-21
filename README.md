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
| Toda a copy da página inicial | `src/data/conteudo.ts` |
| Contatos, endereços, redes, menu, links externos, FAQ | `src/data/site.ts` |
| Cores, fontes, botões, topo, rodapé | `src/styles/global.css`, `src/layouts/Base.astro` |
| Animações | `src/scripts/movimento.ts` |
| Logo (provisório) | `src/components/Logo.astro` |
| Vídeos de fundo | `public/media/*.mp4` (com pôster `.jpg` do mesmo nome) |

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

- [ ] Logo oficial em SVG (versão integral ou reduzida dentro do círculo)
- [ ] Validar números: proprietários, hectares, árvores, volume
- [ ] Confirmar datas da linha do tempo e fontes do cenário de mercado
- [ ] Preencher o painel de preços (produto, unidade, origem, data, fonte)
- [ ] Validar com o diretor: propósito, missão, visão e valores
- [ ] Data e frase do próximo Workshop
- [ ] Confirmar endereços do blog e do site ambiental (`src/data/site.ts`)
- [ ] Texto oficial da política de privacidade
- [ ] No lançamento: remover a meta `noindex` de `src/layouts/Base.astro` e liberar `User-agent: *` em `public/robots.txt`
- [ ] Avaliar repositório privado (hoje o código-fonte e os vídeos estão públicos no GitHub)

## Publicação

Para publicar com o repositório privado (Cloudflare Pages ou Netlify), veja `PUBLICAR.md`.

`.github/workflows/deploy.yml` publica no GitHub Pages a cada push na `main`
(ative em Settings > Pages > Source: GitHub Actions). Com domínio próprio, remova `BASE_PATH` do workflow.
