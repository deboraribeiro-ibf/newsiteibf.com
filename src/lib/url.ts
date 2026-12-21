// Prefixa caminhos internos com o BASE_URL (necessário se o site rodar num subcaminho).
export function u(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + path;
}
