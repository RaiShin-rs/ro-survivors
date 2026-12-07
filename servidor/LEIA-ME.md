# Servidor do Rune Survivors

Um único programa em Node que faz tudo:

- **Contas**: criar conta, entrar e recuperar a senha pelas perguntas de segurança (são as telas que o jogo já tinha).
- **Save na nuvem**: o progresso fica no servidor e a pessoa joga de qualquer aparelho. Quem joga como **Convidado** continua com o save só no aparelho, como antes.
- **Correio**: avisos e presentes do Admin chegam no Carteiro do jogo.
- **Ranking da torre**: o "ladder" da Endless Tower, pelo melhor piso de cada personagem.
- **Loja** (`/loja`): pagamento pelo Stripe. O item chega no Carteiro.
- **Painel Admin** (`/admin`): contas, bloqueios, troca de senha, cartas e presentes, catálogo da loja e vendas.
- **Site**: ele mesmo serve os arquivos do jogo. Não precisa de outro servidor web além do proxy com HTTPS.

Sem dependências: precisa só do **Node 22.13 ou mais novo** (recomendado: Node 24 LTS). O banco é um arquivo SQLite em `servidor/dados/jogo.db`.

## 1. Gerar o jogo

Na sua máquina (ou na VPS), na pasta do projeto:

```
npm install
npm run build          # dist/        site dos jogadores (online, sem painel Admin local)
npm run build:teste    # dist-teste/  site de teste (online, com o painel Admin local)
npm run build:offline  # dist-offline/ APK e pacote do PC (sem servidor)
```

A pasta `assets/` (imagens e sons) precisa estar no lugar antes do build. Veja o README principal.

## 2. Instalar na VPS (Ubuntu/Debian)

```
# Node 24
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo bash -
sudo apt install -y nodejs

# um usuario so para o jogo
sudo useradd -r -m -d /srv/rune rune
sudo -u rune git clone https://github.com/Pingdown/ro-survivors.git /srv/rune/jogo
# copie para /srv/rune/jogo/dist a pasta dist/ gerada no passo 1 (scp, rsync ou o build na propria VPS)
```

### Configuração

Crie `/srv/rune/rune.env` (só o usuário `rune` deve ler: `chmod 600`):

```
PORTA=8130
PASTA_JOGO=/srv/rune/jogo/dist
PASTA_DADOS=/srv/rune/dados
ENDERECO_SITE=https://SEU-DOMINIO
ADMIN_SENHA=uma-senha-longa-so-sua
STRIPE_CHAVE_SECRETA=sk_live_...
STRIPE_SEGREDO_WEBHOOK=whsec_...
```

| Variável | Para quê |
|---|---|
| `PORTA` | Porta local (padrão 8130). Só o proxy fala com ela. |
| `PASTA_JOGO` | A pasta `dist/` (ou `dist-teste/`). |
| `PASTA_DADOS` | Onde ficam o banco e o catálogo da loja. **Faça backup dela.** |
| `ENDERECO_SITE` | Endereço público, para o Stripe saber para onde voltar depois do pagamento. |
| `ADMIN_SENHA` | Senha do `/admin` (o usuário pode ser qualquer um). Vazia = painel desligado. |
| `STRIPE_CHAVE_SECRETA` | Chave secreta do Stripe. Vazia = loja desligada. |
| `STRIPE_SEGREDO_WEBHOOK` | Segredo do webhook. Sem ele as compras não são entregues. |

### Rodar sempre (systemd)

Copie `exemplos/rune-survivors.service` para `/etc/systemd/system/` e:

```
sudo systemctl daemon-reload
sudo systemctl enable --now rune-survivors
journalctl -u rune-survivors -f      # ver o log
```

### HTTPS (Caddy)

O Caddy pega o certificado sozinho. Instale (`sudo apt install caddy`), troque o domínio em `exemplos/Caddyfile`, copie para `/etc/caddy/Caddyfile` e rode `sudo systemctl reload caddy`. O domínio precisa apontar (registro A) para o IP da VPS.

## 3. Stripe

1. Crie a conta em stripe.com e ative os pagamentos (dados da empresa/pessoa e conta bancária).
2. **Developers → API keys**: copie a *Secret key* para `STRIPE_CHAVE_SECRETA`. Para testar antes, use as chaves de teste (`sk_test_...`) e o cartão `4242 4242 4242 4242`.
3. **Developers → Webhooks → Add endpoint**: `https://SEU-DOMINIO/stripe/webhook`, com os eventos `checkout.session.completed`, `checkout.session.async_payment_succeeded` e `checkout.session.expired`. Copie o *Signing secret* para `STRIPE_SEGREDO_WEBHOOK`.
4. Os meios de pagamento (cartão, Pix, boleto...) se ligam no painel do Stripe, em **Settings → Payment methods**.
5. Reinicie: `sudo systemctl restart rune-survivors`.

Os preços e itens ficam no painel `/admin` → **Loja** (o arquivo é `dados/loja.json`). O `preco` é em centavos (490 = R$ 4,90), e `entrega` diz o que a pessoa recebe:

```json
{ "kafra": 500, "cosmetics": [5451], "cards": { "4001": 1 }, "ores": { "984": 5 }, "gear": [{ "itemId": 1101, "quality": 3 }] }
```

## 4. Site de teste (com o painel Admin local)

Rode uma segunda cópia com outra porta, outra pasta de dados (contas separadas) e `PASTA_JOGO=.../dist-teste`, em outro domínio ou subdomínio (por exemplo `teste.SEU-DOMINIO`). O `exemplos/Caddyfile` já tem os dois. Deixe o Stripe da cópia de teste com chaves `sk_test_`.

## 5. Backup

Tudo está em `PASTA_DADOS`. Uma cópia por dia basta:

```
sqlite3 /srv/rune/dados/jogo.db ".backup '/srv/rune/backup/jogo-$(date +%F).db'"
```

## Teste rápido

```
node servidor/teste.mjs
```

## Limites desta versão

- A jogabilidade roda no aparelho do jogador, e o servidor guarda o save que o jogo manda. Quem souber mexer no navegador consegue editar o próprio save (e o ranking). As compras são seguras: o item só é entregue quando o Stripe confirma o pagamento.
- O chat, as trocas e o grupo online do jogo original não fazem parte desta versão.
