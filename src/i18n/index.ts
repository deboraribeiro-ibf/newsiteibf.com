// Idiomas do site. O português é a versão de referência e fica na raiz (/);
// os outros ficam em /en/, /es/ e /zh/, com as mesmas páginas.
import { links } from '../data/site';
import { pt } from './pt';
import { en } from './en';
import { es } from './es';
import { zh } from './zh';

export type Lang = 'pt' | 'en' | 'es' | 'zh';
export type Textos = typeof pt;

export const idiomas: { lang: Lang; codigo: string; nome: string; htmlLang: string }[] = [
  { lang: 'pt', codigo: 'PT', nome: 'Português', htmlLang: 'pt-BR' },
  { lang: 'en', codigo: 'EN', nome: 'English', htmlLang: 'en' },
  { lang: 'es', codigo: 'ES', nome: 'Español', htmlLang: 'es' },
  { lang: 'zh', codigo: '中文', nome: '中文（简体）', htmlLang: 'zh-Hans' },
];

/** Idiomas com página própria além do português (para getStaticPaths). */
export const outrosIdiomas = ['en', 'es', 'zh'] as const;

const todos: Record<Lang, Textos> = { pt, en, es, zh };
export const textos = (lang: Lang): Textos => todos[lang];

/** Caminho interno com BASE_URL e prefixo do idioma. rota começa com "/" (ex.: "/", "/#mercado", "/perguntas-frequentes"). */
export function rotaEm(lang: Lang, rota: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const prefixo = lang === 'pt' ? '' : `/${lang}`;
  return base + prefixo + rota;
}

/** Destino dos botões da Floresta Modelo: a landing page, ou o formulário de visita no idioma atual. */
export const florestaModeloEm = (lang: Lang) => links.florestaModelo || rotaEm(lang, '/#visita');

/** Data AAAA-MM-DD escrita no idioma. */
export function dataEm(locale: string, iso: string, opcoes: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) {
  const [a, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, { ...opcoes, timeZone: 'UTC' }).format(new Date(Date.UTC(a, m - 1, d)));
}

/** Intervalo de datas AAAA-MM-DD escrito no idioma (ex.: "16 – 30 de novembro de 2026"). */
export function periodoEm(locale: string, de: string, ate: string) {
  const data = (iso: string) => { const [a, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(a, m - 1, d)); };
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).formatRange(data(de), data(ate));
}
