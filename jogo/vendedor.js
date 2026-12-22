// O vendedor (Kenta Mori) atrás do balcão: o corpo, os gestos, o olhar e a boca. O que ele diz está em conversa.js.
//
// O modelo é um avatar da Microsoft Rocketbox (licença MIT, veja modelos/gente/LICENCA.txt) com a camiseta da loja.
// Animações do arquivo: parado, olhar, fala1, fala2, aceno (com a cabeça) e tchau (com a mão).
import * as THREE from "three";

export const LUGAR = { x: 1.6, z: -6.2 }; // em pé entre o balcão e a parede do fundo
const ARQUIVO = "modelos/gente/vendedor.glb";
const OLHOS = 1.6;                         // altura dos olhos dele, para onde a câmera vira na conversa
const VE = 3.6;                            // a partir desta distância ele acompanha você com a cabeça
// boca de cada letra; o resto fecha
const BOCA = {}; for (const [k, ls] of Object.entries({ a: "aáàâã", e: "eéêií", o: "oóôõuú", fecha: "bmpvf" })) for (const l of ls) BOCA[l] = k;

export function criarVendedor({ cena, loader, aoCarregar }) {
  const no = new THREE.Group(); no.position.set(LUGAR.x, 0, LUGAR.z); cena.add(no);
  // caixa invisível para a mira (o raio nos triângulos com ossos custa caro)
  const caixa = new THREE.Mesh(new THREE.BoxGeometry(.6, 1.8, .4)); caixa.position.y = .9; caixa.visible = false; no.add(caixa); no.updateMatrixWorld(true);
  const rosto = new THREE.Vector3(LUGAR.x, OLHOS, LUGAR.z);
  let mixer = null, atual = null, acoes = {}, ossos = null, caras = [], falando = false, letra = "", depois = 0;
  const alvo = { a: 0, e: 0, o: 0, fecha: 0, pisca: 0, sorri: .12, sobe: 0 };
  let relogio = 0, proximaPiscada = 2, atencao = 0, limpo = null;
  const frenteCabeca = new THREE.Vector3(0, 0, 1); // para onde o rosto aponta, nos eixos do osso da cabeça

  loader.load(ARQUIVO, g => {
    const corpo = g.scene;
    corpo.traverse(o => {
      if (!o.isMesh) return;
      o.frustumCulled = false;
      // a sombra da loja é parada: ele projeta a dele, mas não recebe (senão a própria sombra não acompanharia os gestos)
      o.castShadow = o.material.name !== "cabelo"; o.receiveShadow = false;
      if (o.material.name === "rosto") o.material.color.setScalar(.88); // as lâmpadas do teto estouravam a pele
      if (o.material.name === "cabelo") { o.material.depthWrite = false; o.renderOrder = 2; }
      if (o.morphTargetDictionary) caras.push(o);
    });
    no.add(corpo);
    ossos = { pescoco: corpo.getObjectByName("Bip01_Neck"), cabeca: corpo.getObjectByName("Bip01_Head") };
    no.updateMatrixWorld(true); frenteCabeca.applyQuaternion(ossos.cabeca.getWorldQuaternion(new THREE.Quaternion()).invert()); // na pose original ele olha para a frente
    mixer = new THREE.AnimationMixer(corpo);
    for (const c of g.animations) acoes[c.name] = mixer.clipAction(c);
    for (const n of ["aceno", "tchau", "olhar"]) { acoes[n].setLoop(THREE.LoopOnce); acoes[n].clampWhenFinished = true; }
    mixer.addEventListener("finished", () => tocar(falando ? "fala1" : "parado", .5));
    tocar("parado", 0); mixer.update(0);
    aoCarregar?.();
  }, undefined, e => console.warn("vendedor não carregou:", e)); // sem o modelo, a conversa funciona do mesmo jeito

  function tocar(nome, mistura = .35) {
    const nova = acoes[nome]; if (!nova || nova === atual) return;
    nova.reset().setEffectiveWeight(1).fadeIn(mistura).play(); atual?.fadeOut(mistura); atual = nova;
  }
  const gesto = (nome) => tocar(nome, .3);
  // chamada a cada letra que aparece na conversa ("" = terminou a frase)
  function falar(l) {
    const antes = falando; falando = l !== ""; letra = l.toLowerCase();
    if (falando && !antes && atual !== acoes.tchau && atual !== acoes.aceno) tocar(Math.random() < .5 ? "fala1" : "fala2", .5);
    if (!falando && antes) depois = relogio + .6;
  }

  const _q = new THREE.Quaternion(), _pai = new THREE.Quaternion(), _p = new THREE.Vector3(), _f = new THREE.Vector3(), _d = new THREE.Vector3(), PARADO = new THREE.Quaternion();
  // gira o osso para a frente do rosto apontar para "d"; parte = quanto do caminho (a animação fica com o resto)
  function virarOsso(osso, d, parte) {
    _f.copy(frenteCabeca).applyQuaternion(ossos.cabeca.getWorldQuaternion(_q));
    _q.setFromUnitVectors(_f, d).slerp(PARADO, 1 - parte);
    osso.parent.getWorldQuaternion(_pai);
    _q.multiply(_pai); osso.quaternion.premultiply(_pai.invert().multiply(_q)); // o giro é no mundo; o osso tem eixos próprios
    osso.updateMatrixWorld(true);
  }
  function andar(dt, camera) {
    if (!mixer) return;
    // desfaz o giro do quadro anterior antes da animação: nem todo gesto mexe na cabeça, e o giro iria somando
    if (limpo) { ossos.pescoco.quaternion.copy(limpo[0]); ossos.cabeca.quaternion.copy(limpo[1]); }
    relogio += dt; mixer.update(dt);
    limpo = [ossos.pescoco.quaternion.clone(), ossos.cabeca.quaternion.clone()];
    if (!falando && depois && relogio > depois) { depois = 0; if (atual === acoes.fala1 || atual === acoes.fala2) tocar("parado", .6); }
    // parado há um tempo: dá uma olhada pela loja
    if (atual === acoes.parado && Math.random() < dt / 18 && camera.position.distanceTo(rosto) > VE) tocar("olhar", .5);
    // cabeça acompanha você quando está perto
    _p.copy(camera.position).sub(rosto); const perto = Math.hypot(_p.x, _p.z);
    atencao += ((perto < VE ? 1 : 0) - atencao) * (1 - Math.exp(-dt * 4));
    const y = THREE.MathUtils.clamp(Math.atan2(_p.x, _p.z), -1, 1), x = THREE.MathUtils.clamp(Math.atan2(_p.y, perto), -.3, .3);
    no.updateMatrixWorld(true);
    _d.set(Math.sin(y) * Math.cos(x), Math.sin(x), Math.cos(y) * Math.cos(x));
    virarOsso(ossos.pescoco, _d, .3 * atencao); virarOsso(ossos.cabeca, _d, .75 * atencao);
    // rosto: piscar, sorrir e mexer a boca com o texto
    if (relogio > proximaPiscada + .13) proximaPiscada = relogio + 1.8 + Math.random() * 3.5;
    alvo.pisca = relogio > proximaPiscada ? 1 : 0;
    const b = falando ? BOCA[letra] : "";
    alvo.a = b === "a" ? .5 : 0; alvo.e = b === "e" ? .45 : 0; alvo.o = b === "o" ? .6 : 0; alvo.fecha = b === "fecha" ? .7 : 0;
    alvo.sorri = perto < VE ? (falando ? .3 : .6) : .15; alvo.sobe = falando ? .25 + .25 * Math.sin(relogio * 1.7) : 0;
    for (const m of caras) for (const [n, i] of Object.entries(m.morphTargetDictionary)) {
      const v = m.morphTargetInfluences; v[i] += ((alvo[n] ?? 0) - v[i]) * (1 - Math.exp(-dt * (n === "pisca" ? 40 : n === "sorri" || n === "sobe" ? 4 : 18)));
    }
  }
  return { no, caixa, rosto, andar, falar, gesto, pronto: () => !!mixer };
}
