# Servidor do Rune Survivors

Um único programa em Node que faz tudo:

- **Contas**: criar conta, entrar e recuperar a senha pelas perguntas de segurança (são as telas que o jogo já tinha).
- **Save na nuvem**: o progresso fica no servidor e a pessoa joga de qualquer aparelho. Quem joga como **Convidado** continua com o save só no aparelho, como antes.
- **Correio**: avisos e presentes do Admin chegam no Carteiro do jogo.
- **Ranking da torre**: o "ladder" da Endless Tower, pelo melhor piso de cada personagem.
- **Loja** (`/loja`): pagamento pelo Stripe. O item chega no Carteiro.
- **Painel Admin** (`/admin`): contas, bloqueios, troca de senha, cartas e presentes, catálogo da loja e vendas.
- **Site**: ele mesmo serve os arquivos do jogo. Não precisa de outro servidor web além do proxy com HTTPS.

## Jeito principal: Cloudflare (grátis)

O site oficial roda no **Cloudflare Pages**, com o servidor junto (`worker.mjs`, que vira o `_worker.js` do site) e o banco **D1**. O GitHub publica sozinho a cada envio para o `main` (`.github/workflows/cloudflare.yml`): compila, testa, cria o banco na primeira vez, aplica o `esquema.sql` e publica.

- Token do Cloudflare no GitHub (segredo `CLOUDFLARE_API_TOKEN2`), com **Account → Cloudflare Pages → Edit** e **Account → D1 → Edit**.
- Segredos do jogo no Cloudflare: **Workers & Pages → rune-survivors → Settings → Variables and Secrets**, tipo *Secret*: `ADMIN_SENHA`, e quando for abrir a loja `STRIPE_CHAVE_SECRETA` e `STRIPE_SEGREDO_WEBHOOK` (o webhook do Stripe aponta para `https://SEU-SITE/stripe/webhook`). Depois de mudar um segredo, rode o deploy de novo (aba Actions → cloudflare → Run workflow).
- Limites do plano grátis: 100 mil pedidos ao servidor por dia e, no banco, 5 milhões de linhas lidas e 100 mil gravadas por dia. Os arquivos do jogo (imagens, sons) não contam. Se passar, o login e o save na nuvem param até a meia-noite (UTC); o plano pago custa US$ 5/mês.

O resto deste arquivo é para rodar o mesmo servidor numa VPS ou no próprio PC, com Node.

## Jeito alternativo: VPS ou PC (Node)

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

## 2b. Atualização automática pelo GitHub

Toda vez que alguém manda uma mudança para o `main`, o GitHub compila e envia para a VPS só o que mudou (`.github/workflows/deploy.yml`). As imagens e sons (`dist/assets/`) não vão por aí: suba uma vez na mão (`rsync -az dist/assets/ rune@VPS:/srv/rune/jogo/dist/assets/`) e de novo só quando mudarem.

Na VPS, uma vez:

```
sudo -u rune mkdir -p /srv/rune/.ssh
sudo -u rune ssh-keygen -t ed25519 -N "" -C deploy-github -f /srv/rune/.ssh/deploy
sudo -u rune sh -c 'cat /srv/rune/.ssh/deploy.pub >> /srv/rune/.ssh/authorized_keys'
echo 'rune ALL=(root) NOPASSWD: /usr/bin/systemctl restart rune-survivors' | sudo tee /etc/sudoers.d/rune-deploy
sudo cat /srv/rune/.ssh/deploy      # esta é a chave privada: vai só para o segredo do GitHub
```

No GitHub do projeto: **Settings → Secrets and variables → Actions → New repository secret**, crie `VPS_HOST` (IP ou domínio da VPS), `VPS_USER` (`rune`) e `VPS_CHAVE` (o conteúdo da chave privada acima). Depois disso, cada envio para o `main` coloca o site no ar em uns 2 minutos. Sem os segredos, o deploy só avisa e não faz nada.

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
node servidor/teste.mjs            # no Node
node servidor/teste.mjs --worker   # no worker do Cloudflare (com um D1 de mentira)
```

## Proteção contra trapaça (`vigia.mjs`)

O servidor compara cada save novo com o anterior antes de gravar.

**Corrige sozinho** (o que é impossível no jogo) e devolve o save certo para o jogo:
- Puntos Kafra que subiram mais do que a venda no Armeiro do que saiu da conta permite (é a única fonte de Kafra; o correio e a loja são aplicados pelo próprio servidor);
- cosméticos marcados como `"exclusivo": true` no catálogo da loja, para quem não comprou nem ganhou pelo correio;
- nível acima de 99 / nível de classe acima de 70, qualidade ou refino acima do máximo, números negativos.

Quando corrige, o jogo do trapaceiro pausa, o Baphomet aparece, zoa e dá uma machadada: morte instantânea (a partida acaba; fora de partida, volta para a tela inicial).

**Só avisa** no painel Admin → **Suspeitos** (o que é possível, mas improvável): muitos itens ou Relics de uma vez, níveis subindo rápido demais, andar da torre que o tempo jogado não permite, itens que não existem no jogo. Você decide se bloqueia.

**Ranking da torre**: conta só o andar que o tempo jogado permite (pelo menos 1 minuto por andar), então pular direto para o andar 100 não sobe no ranking.

Os limites do jogo (itens, cartas, cosméticos, valores de venda) ficam em `servidor/dados-jogo.json`. Se entrarem itens novos no jogo, gere de novo com `node ferramentas/gerar-dados-servidor.cjs` (precisa do Playwright).

## Limites desta versão

- A partida em si roda no aparelho do jogador. A proteção acima pega o que é impossível ou exagerado; quem forjar uma partida "plausível" (um ou outro item bom a mais) passa. A conferência completa das partidas, como no jogo original, é um projeto à parte.
- O chat, as trocas e o grupo online do jogo original não fazem parte desta versão.
