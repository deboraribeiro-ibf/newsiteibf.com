// Cloudflare Pages Function: recusa copiadores de site e robôs de IA pelo user-agent.
const BLOQUEADOS = /httrack|webcopier|webzip|offline explorer|sitesnagger|teleport|wget|curl|python-requests|scrapy|go-http-client|gptbot|chatgpt-user|ccbot|claudebot|anthropic-ai|bytespider|perplexitybot|google-extended|headlesschrome|phantomjs/i;

export const onRequest = async (ctx: { request: Request; next: () => Promise<Response> }) => {
  const ua = ctx.request.headers.get('user-agent') || '';
  if (!ua || BLOQUEADOS.test(ua)) {
    return new Response('Acesso não permitido.', { status: 403, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  }
  return ctx.next();
};
