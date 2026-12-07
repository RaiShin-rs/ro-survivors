// Castigo para quem mexe no proprio save: o servidor desfaz a trapaca e avisa o jogo (evento "rs-trapaca").
// O jogo pausa na hora, o Baphomet aparece, zoa o jogador e da uma machadada: morte instantanea.
import { game, onGameOver } from "../jogo.js";
import { closeSkillPicker, hidePanel } from "./escolha-de-cartas.js";
import { translate } from "../i18n/traducao.js";

let ESCALA = 3;
let rodando = false;

function som(nome, volume = 0.8) {
  try {
    const a = new Audio(new URL(`assets/sounds/${nome}.wav`, document.baseURI).href);
    a.volume = volume;
    a.play().catch(() => {});
  } catch {}
}
async function carregarBaphomet() {
  const base = new URL("assets/sprites/", document.baseURI).href;
  const sheet = await (await fetch(base + "baphomet.json")).json();
  const img = new Image();
  img.src = base + sheet.image;
  await img.decode();
  return { sheet, img };
}
// desenha um quadro de uma acao (direcao 0: de frente para a tela), com os pes no ponto (px, py)
function desenhar(ctx, { sheet, img }, acao, i, px, py) {
  const quadros = sheet.actions[acao].dirs[0];
  const [x, y, w, h, ox, oy] = sheet.frames[quadros[i % quadros.length]];
  ctx.drawImage(img, x, y, w, h, px - ox * ESCALA, py - oy * ESCALA, w * ESCALA, h * ESCALA);
}

async function castigar() {
  if (rodando) return;
  rodando = true;
  const naPartida = !!game && game.state !== "over";
  if (naPartida) game.state = "paused"; // congela a partida na hora
  const tela = document.createElement("div");
  tela.className = "rs-castigo";
  tela.innerHTML = `<canvas></canvas><div class="rs-fala"></div>`;
  document.body.appendChild(tela);
  const canvas = tela.querySelector("canvas"),
    fala = tela.querySelector(".rs-fala"),
    ctx = canvas.getContext("2d");
  const ajustar = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    ctx.imageSmoothingEnabled = false;
    ESCALA = Math.max(1.5, Math.min(3, (innerHeight * 0.5) / 118)); // o Baphomet tem ~118 px de altura; cabe abaixo da fala
  };
  ajustar();
  addEventListener("resize", ajustar);
  let baph = null;
  try {
    baph = await carregarBaphomet();
  } catch {}
  const falar = (t) => {
    fala.textContent = t;
    fala.classList.remove("show");
    void fala.offsetWidth;
    fala.classList.add("show");
  };
  // roteiro: entra rindo, fala duas vezes, ataca; no 4o quadro do ataque vem a pancada
  const inicio = performance.now(),
    T_ATAQUE = 5200,
    DELAY = baph ? baph.sheet.actions.attack.delay : 150;
  let bateu = false;
  som("baphomet_breath", 0.7);
  setTimeout(() => falar(translate("¿Haciendo trampas, mortal? Te estoy viendo.")), 400);
  setTimeout(() => falar(translate("Lo que tocaste ya está deshecho. Y ahora... ¡a dormir!")), 2800);
  await new Promise((fim) => {
    const quadro = (agora) => {
      const t = Math.max(0, agora - inicio), // o relogio do quadro pode vir um pouco antes do inicio
        px = canvas.width / 2,
        py = canvas.height * 0.95;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (baph) {
        // chega deslizando de cima, como se tivesse se teletransportado
        const entrada = Math.min(1, t / 600),
          y = py - (1 - entrada) * canvas.height * 0.5;
        ctx.globalAlpha = entrada;
        if (t < T_ATAQUE) desenhar(ctx, baph, "idle", Math.floor(t / baph.sheet.actions.idle.delay), px, y);
        else desenhar(ctx, baph, "attack", Math.min(7, Math.floor((t - T_ATAQUE) / DELAY)), px, y);
        ctx.globalAlpha = 1;
      }
      if (!bateu && t >= T_ATAQUE + DELAY * 3) {
        bateu = true;
        som("baphomet_attack", 1);
        fala.classList.remove("show");
        tela.classList.add("rs-pancada");
      }
      if (t < T_ATAQUE + DELAY * 9) requestAnimationFrame(quadro);
      else fim();
    };
    requestAnimationFrame(quadro);
  });
  removeEventListener("resize", ajustar);
  tela.innerHTML = `<div class="rs-morte"><b>${translate("¡Muerte instantánea por hacer trampas!")}</b><small>${translate(
    naPartida ? "La partida termina aquí." : "Volviendo a la portada…",
  )}</small></div>`;
  tela.classList.add("rs-fim");
  await new Promise((r) => setTimeout(r, 2600));
  if (naPartida && game) {
    closeSkillPicker();
    hidePanel("skill-tip");
    game.state = "over";
    onGameOver(false);
    tela.remove();
    rodando = false;
  } else location.reload();
}

addEventListener("rs-trapaca", () => void castigar());

export { castigar };
