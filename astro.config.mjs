import { defineConfig } from 'astro/config';

// SITE_URL e BASE_PATH podem ser definidos no deploy.
// Com domínio próprio, deixe BASE_PATH vazio (padrão "/").
export default defineConfig({
  site: process.env.SITE_URL || 'https://ibflorestas.com.br',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
});
