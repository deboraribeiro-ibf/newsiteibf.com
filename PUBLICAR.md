# Como publicar com o repositório privado

Hoje o site está no GitHub Pages, que exige repositório público no plano gratuito.
Para fechar o código, publique no Cloudflare Pages (recomendado) ou no Netlify. Os dois são gratuitos
para este site e já estão configurados neste repositório.

## Opção A: Cloudflare Pages (recomendado)

1. Crie uma conta em dash.cloudflare.com.
2. Workers & Pages > Create > Pages > Connect to Git > autorize o GitHub e escolha `newsiteibf.com`.
3. Configure o build:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Variável de ambiente: `NODE_VERSION` = `22`
4. Save and Deploy. O site sai em `https://<nome>.pages.dev`.
5. O bloqueio de copiadores (`functions/_middleware.ts`) e os cabeçalhos (`public/_headers`) entram sozinhos.
6. Com o domínio do IBF no Cloudflare, ative também Security > Bots > **Bot Fight Mode**.

## Opção B: Netlify

1. Crie uma conta em app.netlify.com.
2. Add new site > Import an existing project > GitHub > escolha `newsiteibf.com`.
3. As configurações vêm do `netlify.toml`. Clique em Deploy.
4. O bloqueio de copiadores (`netlify/edge-functions/bloqueio.ts`) e os cabeçalhos entram sozinhos.

## Depois de publicar

1. No GitHub: Settings > General > Danger Zone > **Change visibility > Make private**.
2. Em Settings > Pages, desative o GitHub Pages (ou apague `.github/workflows/deploy.yml`).
3. A cada push na `main`, o Cloudflare ou o Netlify publica sozinho.

## No lançamento oficial

- Remova a meta `noindex` em `src/layouts/Base.astro`.
- Remova a linha `X-Robots-Tag` em `public/_headers`.
- Em `public/robots.txt`, troque o primeiro bloco por `User-agent: *` / `Allow: /`.
- Aponte o domínio do IBF para o Cloudflare ou o Netlify.
