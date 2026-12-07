-- Banco do Rune Survivors (SQLite no Node, D1 no Cloudflare). Pode rodar de novo sem perder nada.
CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE COLLATE NOCASE, pass TEXT NOT NULL,
  answers TEXT, recovery TEXT, created INTEGER NOT NULL, last_seen INTEGER NOT NULL,
  banned_until INTEGER, ban_reason TEXT);
CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, created INTEGER NOT NULL, last INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id);
CREATE TABLE IF NOT EXISTS saves (user_id INTEGER PRIMARY KEY, rev INTEGER NOT NULL, doc TEXT NOT NULL, updated INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS mail (id INTEGER PRIMARY KEY, user_id INTEGER, kind TEXT NOT NULL, title TEXT NOT NULL,
  body TEXT NOT NULL, attach TEXT, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS mail_user ON mail(user_id);
CREATE TABLE IF NOT EXISTS mail_state (mail_id INTEGER NOT NULL, user_id INTEGER NOT NULL,
  read INTEGER NOT NULL DEFAULT 0, claimed INTEGER NOT NULL DEFAULT 0, deleted INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (mail_id, user_id));
CREATE TABLE IF NOT EXISTS purchases (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, item TEXT NOT NULL, name TEXT NOT NULL,
  amount INTEGER NOT NULL, currency TEXT NOT NULL, stripe_id TEXT UNIQUE, status TEXT NOT NULL, at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS tentativas (chave TEXT NOT NULL, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS tentativas_chave ON tentativas(chave, at);
CREATE TABLE IF NOT EXISTS vigia (user_id INTEGER PRIMARY KEY, torre TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS torre (user_id INTEGER NOT NULL, char_id TEXT NOT NULL, name TEXT NOT NULL, job TEXT NOT NULL,
  andar INTEGER NOT NULL, PRIMARY KEY (user_id, char_id));
CREATE INDEX IF NOT EXISTS torre_andar ON torre(andar DESC);
CREATE TABLE IF NOT EXISTS ganhos (user_id INTEGER NOT NULL, cosmetic INTEGER NOT NULL, PRIMARY KEY (user_id, cosmetic));
CREATE TABLE IF NOT EXISTS suspeitas (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, at INTEGER NOT NULL, tipo TEXT NOT NULL,
  detalhe TEXT NOT NULL, corrigido INTEGER NOT NULL, visto INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS suspeitas_user ON suspeitas(user_id, at);
CREATE TABLE IF NOT EXISTS config (chave TEXT PRIMARY KEY, valor TEXT NOT NULL);
-- Rune Coin: saldo so no servidor (o jogo nao consegue mexer) e extrato de cada movimento
CREATE TABLE IF NOT EXISTS carteira (user_id INTEGER PRIMARY KEY, saldo INTEGER NOT NULL DEFAULT 0 CHECK (saldo >= 0));
CREATE TABLE IF NOT EXISTS extrato (id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL, delta INTEGER NOT NULL, motivo TEXT NOT NULL, ref TEXT, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS extrato_user ON extrato(user_id, at);
CREATE TABLE IF NOT EXISTS amigos (user_id INTEGER NOT NULL, amigo_id INTEGER NOT NULL, estado TEXT NOT NULL, at INTEGER NOT NULL, PRIMARY KEY (user_id, amigo_id));
CREATE INDEX IF NOT EXISTS amigos_alvo ON amigos(amigo_id, estado);
CREATE TABLE IF NOT EXISTS trocas (user_id INTEGER NOT NULL, com INTEGER NOT NULL, at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS trocas_user ON trocas(user_id, at);
