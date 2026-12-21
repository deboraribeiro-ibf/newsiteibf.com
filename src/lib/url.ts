// Prefixa caminhos internos com o BASE_URL (necessário se o site rodar num subcaminho).
import { links } from '../data/site';

/** Destino dos botões "Visitar a Floresta Modelo": a landing page, ou o formulário de visita enquanto ela não estiver definida. */
export const florestaModelo = () => links.florestaModelo || u('/#visita');

export function u(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + path;
}
