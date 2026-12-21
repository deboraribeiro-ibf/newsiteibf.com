# Novo site do IBF (Instituto Brasileiro de Florestas)

Site institucional estático feito com [Astro](https://astro.build). Substitui o site atual em ibflorestas.com.br.

## Rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera o site final em dist/
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Telefone, e-mail, endereços, WhatsApp, redes, menu | `src/data/site.ts` |
| Etapas de "Como funciona", perguntas frequentes, aviso de risco | `src/data/site.ts` |
| Páginas | `src/pages/*.astro` |
| Cores, fontes e estilos gerais | `src/styles/global.css` |
| Cabeçalho e rodapé | `src/layouts/Base.astro` |
| Ilustração dos anéis do tronco (página inicial) | `src/components/Aneis.astro` |

## Copy

Toda a copy segue `docs/diretriz-comunicacao.md`: abordagem patrimonial e empresarial, sem promessas de rentabilidade.

## Páginas

- `/` início
- `/mogno-africano` a espécie e o mercado
- `/quem-somos` história, atuação e unidades
- `/perguntas-frequentes`
- `/contato`
- `/politica-de-privacidade`

## Identidade visual

- Cores tiradas do tronco do mogno: verde copa `#17331f`, cerne `#7a3322`, alburno `#e9d3b4`, papel `#f3f4ef`.
- Fontes: Newsreader (títulos) e Instrument Sans (texto), servidas pelo próprio site.

## Pendências

- [ ] Trocar a marca tipográfica "IBF" pelo logo oficial (colocar o arquivo em `public/` e usar em `src/layouts/Base.astro`).
- [ ] Inserir o texto oficial da política de privacidade (LGPD).
- [ ] Reescrever a copy da página inicial dobra a dobra, a partir do texto atual do site.
- [ ] Fotos reais das florestas e da fazenda.
- [ ] Decidir se blog, vídeos e podcasts migram para cá ou continuam fora.

## Publicação

O workflow em `.github/workflows/deploy.yml` publica no GitHub Pages a cada push na `main`
(ative em Settings > Pages > Source: GitHub Actions). Para usar o domínio próprio,
configure-o em Settings > Pages e remova `BASE_PATH` do workflow.
