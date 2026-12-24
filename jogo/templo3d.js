// O Sensō-ji como ambiente do jogo: o cenário (passeios/templo.js) com o que o jogo.js pede de um lugar (casa.js, tecnica3d.js).
// Não é um passeio: dá para ir quantas vezes quiser e não gasta o dia. Quem reza é oracao.js.
import { visitaDe } from "./papo.js";
import { convidar } from "./gente.js";
import * as THREE from "three";
import { TEMPO } from "./passeios/base.js";
import { situacao, CASA, LOJA } from "./passeios/calendario.js";

// hora: "manha", "tarde" ou "noite"; de: "casa" ou "loja", para onde se volta
export function montarTemplo({ renderer, dia, hora, de, papo = null, conversando = () => false }, modulo) {
  convidar(visitaDe(dia, "templo")); const sit = situacao(dia, "templo", hora), cena = new THREE.Scene(), camera = new THREE.PerspectiveCamera(66, innerWidth / innerHeight, .06, 2500), lugar = modulo.montar({ cena, renderer, sit });
  camera.position.set(lugar.inicio.x, 1.6, lugar.inicio.z); camera.rotation.set(0, lugar.inicio.giro, 0, "YXZ");
  const povo = cena.userData.povo || [], _d = new THREE.Vector3(), jog = () => { camera.getWorldDirection(_d); return { x: camera.position.x, y: camera.position.y, z: camera.position.z, dx: _d.x, dz: _d.z, mira: [0, -30] }; }, alguem = () => { const j = jog(); for (const g of povo) { const p = g.alcance(j); if (p) return p; } return null; };
  let T = 4, quadros = 0; lugar.posicionar(T);
  dispatchEvent(new CustomEvent("som:lugar", { detail: { lugar: "templo", hora, tempo: sit.tempo, evento: null, acontecimento: null, estacao: sit.estacao, camera } }));
  const naSaida = () => lugar.naSaida(camera.position.x, camera.position.z), naCaixa = () => lugar.naCaixa(camera.position.x, camera.position.z);
  return {
    templo: true, rito: "templo", de, cena, camera, lugar, ritmo: 2.2, pronto: lugar.pronto, chao: lugar.chao, livre: (x, z) => lugar.livre(x, z) && !povo.some(g => g.barra(x, z, camera.position.x, camera.position.z)), alguem,
    mirar: () => conversando() ? null : papo && alguem() ? { abre: "papo" } : naCaixa() ? { abre: "rezar" } : naSaida() ? { abre: "saidaDoTemplo" } : null,
    dicas: { papo: "Clique ou E para conversar", rezar: "Clique ou E para rezar", saidaDoTemplo: `Clique ou E para voltar para ${de === "casa" ? CASA.nome.toLowerCase() : `a ${LOJA.nome}`}` },
    andar(dt) { T += dt; TEMPO.value = T; const j = jog(); for (const g of povo) g.reagir(T, j, lugar.livre); lugar.posicionar(T); },
    desenhar(r) { if (quadros++ % 3 === 0) r.shadowMap.needsUpdate = true; r.render(cena, camera); },
    roda(dy) { camera.fov = Math.max(26, Math.min(70, camera.fov + dy * .03)); camera.updateProjectionMatrix(); },
    redimensionar() { camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); },
    encerrar() { cena.userData.descartar?.(); dispatchEvent(new CustomEvent("som:lugar", { detail: { lugar: null } })); },
  };
}
