# Rune Survivors: código-fonte reconstruído

Este projeto é o código do jogo remontado a partir da versão compilada (a que o site servia), em arquivos legíveis,
separados por sistema, com nomes de verdade onde foi possível. É a mesma versão do **Rune Survivors (Admin)** offline:
modo dev do autor ligado, painel Admin, servidor local embutido (Joalheiro, Torre sem Fim, Presets e Festival
funcionando sem internet).
##

O site encerrou em 2 de dezembro de 2026.


## Jogar a partir do código (Windows)

1. Instale o **Node.js** (versão LTS): https://nodejs.org
2. As imagens e sons (pasta `assets`, uns 280 MB) não vêm neste zip. Arraste a pasta do jogo que você já tem
   (por exemplo `Rune Survivors (Admin)` ou a pasta `jogo` dentro dela) em cima do **`copiar-assets.bat`**.
3. Abra o **`Jogar (codigo-fonte).bat`**. O jogo abre em http://localhost:8130.

O save fica no navegador e é separado por endereço: o jogo em `localhost:8130` começa sem personagens.
Para trazer os seus, use **Exportar save** no painel Admin do jogo de sempre e **Importar save** aqui.

Sem Windows: `node ferramentas/servir.mjs` na pasta do projeto faz o mesmo.

## App para Android (APK)

A pasta `android/` tem um app pequeno que abre o jogo num WebView, com todos os arquivos dentro do APK:
instala e joga, sem servidor e sem internet. O save fica guardado no próprio app.

- O GitHub Actions compila a casca do app e testa num emulador a cada mudança em `android/`
  (o resultado vai para o branch `apk-build`).
- O APK final, com a pasta `assets`, é montado com `android/montar-apk.sh` (precisa de Java e `zip`).
- Assine sempre com a mesma chave: com outra, o celular não atualiza o app e o save se perde.

## Gerar a versão compilada (opcional)

O código roda direto no navegador, sem compilar. Para gerar uma versão empacotada e minificada como a original:

```
npm install
npm run build          (dist/: site online dos jogadores, com login, save na nuvem e loja; SEM o painel Admin local)
npm run build:teste    (dist-teste/: site online de teste, COM o painel Admin local)
npm run build:offline  (dist-offline/: sem servidor, para o APK e o pacote do PC)
npm run servidor       (roda o servidor do jogo; veja servidor/LEIA-ME.md)
```

## Como o projeto está organizado

```
index.html, talents.html   páginas do jogo (o código entra por src/main.js e src/paginas/talentos.js)
estilos/jogo.css           todo o visual das telas
admin/admin.js             painel Admin (criar itens, editar atributos, liberar fases...)
src/                       o jogo
  main.js                  ponto de entrada: carrega tudo na mesma ordem do jogo original
  _ordem/                  índices que fixam essa ordem (não mexa na ordem das linhas)
  motor/                   carregamento de recursos, sprites, câmera, controle por toque, PNG
  dados/                   itens, cartas, monstros, classes, poções, fases e save
  habilidades/             as skills de cada classe (tipos: projétil, zona, pulso...)
  talentos/                árvores de talento por classe
  partida/  fases/  monstros/  entidades/  efeitos/   o jogo em si
  interface/  praca/  npcs/  joias/  torre/  wiki/  conquistas/  pets/  historia/
  conta/  rede/            contas, personagens e conversa com o servidor
  offline/servidor-local.js   o "servidor" que roda dentro do navegador (para funcionar sem internet)
  admin/                   ponte entre o jogo e o painel Admin
  seguranca/               proteções do jogo original (anti-bot, caixa-preta de partidas)
  i18n/                    traduções (o jogo foi escrito em espanhol; inglês, português, japonês e chinês)
  novidades/               telas de novidades (os textos também estão em docs/novidades/*.md)
vendor/                    bibliotecas que estavam dentro do jogo: three.js r171, pixi.js 8.22.0 e ajudantes do Vite
ferramentas/               servidor local, build, conversor de sprites e o registro da reconstrução
docs/novidades/            o changelog completo do jogo (espanhol, inglês, chinês)
```

Algumas chaves úteis:

- Modo dev do autor: `let devMode = true;` em `src/dados/fases-e-save.js`.
- Painel Admin: a linha `<script src="admin/admin.js">` no `index.html`.
- Itens: `defineItem(id, slot, cartas, [bônus])` em `src/dados/itens.js`.

## Sobre os nomes

A compilação apaga os nomes originais (sobra `Qa`, `t`, `e`...). Eles foram recuperados assim:

- **Glossário manual**: as funções e variáveis mais usadas do jogo, lidas uma a uma (`loadAccount`, `openJeweler`, `translate`...).
- **Automático**: classes das bibliotecas, chaves de objetos (`const {text, apply} = ...`), `new Container()` → `container`,
  `byId("npc-options")` → `npcOptionsEl`, `for (const monster of monsters)` e parecidos.
- O que não teve pista segura ficou com o nome curto da compilação. Trocar nome nunca mudou o comportamento:
  cada troca foi checada contra conflito de escopo, e o jogo foi testado depois.

Também foram desfeitos os atalhos do minificador (`a(), b()` → duas linhas; `x && f()` → `if (x) f()`; `!0` → `true`).
Os comentários originais não existem mais e não voltam. `ferramentas/reconstrucao/nomes.json` liga cada nome da versão
compilada ao nome novo, útil para comparar com o jogo original.

## Sprites novos (chapéus e outros)

`ferramentas/sprites/spr-para-jogo.mjs` converte `.spr` + `.act` do Ragnarok para o formato do jogo:

```
node ferramentas/sprites/spr-para-jogo.mjs chapeu.spr chapeu.act assets/parts/equip/acc_5086_m --parte
```

Para um chapéu novo (exemplo: item 5086):

1. Converta o sprite masculino e o feminino com `--parte` para `assets/parts/equip/acc_5086_m` e `acc_5086_f`.
2. Em `assets/manifest.json`, em `equipment.headgear`, acrescente
   `"5086": {"m": "parts/equip/acc_5086_m.json", "f": "parts/equip/acc_5086_f.json"}`
   e em `items` o nome, o ícone (`items/5086.png`) e a descrição.
3. Em `src/dados/itens.js`, acrescente `defineItem(5086, "head_mid", 0, [ ...bônus ])`
   (`head_top`, `head_mid` ou `head_low`, conforme onde o chapéu fica).

Sem `--parte` sai uma imagem colorida comum, como a dos monstros (`assets/sprites/`).
O conversor foi testado com arquivos `.spr`/`.act` montados no teste; ainda não com arquivos do Ragnarok de verdade.

## Como foi testado

Rodando a partir deste código, em navegador de celular simulado, foram conferidos: o jogo abre, o painel Admin cria
itens (com o editor de atributos), Joalheiro (criar, engastar, tirar, quebrar), talentos de outro ramo, Presets,
Festival (bolinhas e recompensas), Torre sem Fim offline, e o botão de encerrar partida, sem nenhum erro no console.
A versão da `dist/` passa pelo mesmo teste de abertura e criação de item.
