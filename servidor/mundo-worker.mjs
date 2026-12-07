// Worker separado so com o Durable Object "Mundo" (o site no Pages manda /ws, /ws-run e /api/lobbies para ca).
// Um objeto so para o jogo todo: guarda as conexoes da praca, os grupos e as salas da partida em grupo.
// Publicado pelo .github/workflows/cloudflare.yml com servidor/mundo.toml.
import { DurableObject } from 'cloudflare:workers';
import { criarMundo } from './mundo.mjs';
import { bancoD1 } from './banco-d1.mjs';

export class Mundo extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.mundo = criarMundo({ db: bancoD1(env.DB) });
  }
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/api/lobbies') return Response.json({ lobbies: this.mundo.lobbies() });
    if (url.pathname === '/carta') { this.mundo.avisarCarta(Number(url.searchParams.get('u'))); return new Response('ok'); }
    if (request.headers.get('upgrade') !== 'websocket') return new Response('websocket', { status: 426 });
    const [cliente, servidor] = Object.values(new WebSocketPair());
    servidor.accept();
    const c = { send: (t) => servidor.send(t), close: (code, motivo) => { try { servidor.close(code, motivo); } catch {} } };
    this.mundo.abrir(c);
    servidor.addEventListener('message', (ev) => { if (typeof ev.data === 'string' && ev.data.length < 200000) this.mundo.mensagem(c, ev.data, url); });
    servidor.addEventListener('close', () => this.mundo.fechar(c));
    servidor.addEventListener('error', () => this.mundo.fechar(c));
    return new Response(null, { status: 101, webSocket: cliente });
  }
}

export default { fetch: () => new Response('Rune Survivors: mundo', { status: 404 }) };
