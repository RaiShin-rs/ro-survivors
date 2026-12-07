// Rune Survivors no Cloudflare Pages: este arquivo vira o _worker.js do site (veja ferramentas/build.mjs).
// O que e do servidor (api, loja, admin, webhook do Stripe) passa pelo nucleo com o banco D1; o resto sao os arquivos do jogo.
// Ligacoes no Cloudflare: banco D1 "DB" (wrangler.toml) e os segredos ADMIN_SENHA, STRIPE_CHAVE_SECRETA, STRIPE_SEGREDO_WEBHOOK.
import { criarNucleo } from './nucleo.mjs';
import loja from './paginas/loja.html';
import admin from './paginas/admin.html';

function bancoD1(d1) {
  const preparar = (sql, p) => d1.prepare(sql).bind(...p);
  return {
    get: (sql, ...p) => preparar(sql, p).first(),
    all: async (sql, ...p) => (await preparar(sql, p).all()).results,
    run: async (sql, ...p) => { const r = await preparar(sql, p).run(); return { changes: r.meta.changes, lastId: r.meta.last_row_id }; },
    batch: (lista) => d1.batch(lista.map(([sql, p = []]) => preparar(sql, p))), // o D1 roda o lote inteiro ou nada
  };
}

let nucleo = null;
export default {
  async fetch(request, env) {
    const p = new URL(request.url).pathname;
    const doServidor = p.startsWith('/api/') || p === '/stripe/webhook' || p === '/loja' || p === '/loja/' || p === '/admin' || p === '/admin/' || p.startsWith('/admin/api/');
    if (!doServidor) return env.ASSETS.fetch(request);
    if (!env.DB) return new Response(JSON.stringify({ error: 'server' }), { status: 503, headers: { 'content-type': 'application/json' } });
    nucleo ??= criarNucleo({
      db: bancoD1(env.DB),
      cfg: { adminSenha: env.ADMIN_SENHA ?? '', stripeChave: env.STRIPE_CHAVE_SECRETA ?? '', stripeWebhook: env.STRIPE_SEGREDO_WEBHOOK ?? '', site: (env.ENDERECO_SITE ?? '').replace(/\/+$/, '') },
      paginas: { loja, admin },
    });
    return (await nucleo(request, request.headers.get('cf-connecting-ip') ?? '')) ?? env.ASSETS.fetch(request);
  },
};
