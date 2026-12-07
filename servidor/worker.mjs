// Rune Survivors no Cloudflare Pages: este arquivo vira o _worker.js do site (veja ferramentas/build.mjs).
// O que e do servidor (api, loja, admin, webhook do Stripe) passa pelo nucleo com o banco D1; o resto sao os arquivos do jogo.
// Ligacoes no Cloudflare: banco D1 "DB" (wrangler.toml) e os segredos ADMIN_SENHA, STRIPE_CHAVE_SECRETA, STRIPE_SEGREDO_WEBHOOK.
import { criarNucleo } from './nucleo.mjs';
import { bancoD1 } from './banco-d1.mjs';
import loja from './paginas/loja.html';
import admin from './paginas/admin.html';

let nucleo = null;
export default {
  async fetch(request, env) {
    const p = new URL(request.url).pathname;
    // praca ao vivo e partida em grupo: vao para o Durable Object do mundo (mundo-worker.mjs)
    if (p === '/ws' || p === '/ws-run' || p === '/api/lobbies') {
      if (!env.MUNDO) return p === '/api/lobbies' ? Response.json({ lobbies: [] }) : new Response('offline', { status: 503 });
      return env.MUNDO.get(env.MUNDO.idFromName('mundo')).fetch(request);
    }
    const doServidor = p.startsWith('/api/') || p === '/stripe/webhook' || p === '/loja' || p === '/loja/' || p === '/admin' || p === '/admin/' || p.startsWith('/admin/api/');
    if (!doServidor) return env.ASSETS.fetch(request);
    if (!env.DB) return new Response(JSON.stringify({ error: 'server' }), { status: 503, headers: { 'content-type': 'application/json' } });
    nucleo ??= criarNucleo({
      db: bancoD1(env.DB),
      cfg: { adminSenha: env.ADMIN_SENHA ?? '', stripeChave: env.STRIPE_CHAVE_SECRETA ?? '', stripeWebhook: env.STRIPE_SEGREDO_WEBHOOK ?? '', site: (env.ENDERECO_SITE ?? '').replace(/\/+$/, '') },
      paginas: { loja, admin },
      aoCarta: (uid) => env.MUNDO?.get(env.MUNDO.idFromName('mundo')).fetch(`https://mundo/carta?u=${uid}`).catch(() => {}),
    });
    return (await nucleo(request, request.headers.get('cf-connecting-ip') ?? '')) ?? env.ASSETS.fetch(request);
  },
};
