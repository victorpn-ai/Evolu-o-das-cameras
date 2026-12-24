// O seu Mori, dono da loja, atrás do balcão: o corpo, os gestos, o olhar e a boca. O que ele diz está em conversa.js.
// O Tanaka-san da assistência (assistencia.js) é o mesmo boneco com outras cores e outro visual: boné, lupa e sem bigode.
//
// É um boneco low poly montado aqui mesmo, sem arquivo de modelo: poucas faces, sem alisar (flatShading) e cores chapadas.
// Os gestos são poses (POSES): cada quadro anda um pouco da pose atual para a pedida.
import * as THREE from "three";

export const LUGAR = { x: 1.6, z: -6.25 }; // entre o balcão e a parede do fundo: mais perto, as mãos entram no tampo quando ele fala
const OLHOS = 1.43;                        // altura dos olhos dele, para onde a câmera vira na conversa
const VE = 3.6;                            // a partir desta distância ele acompanha você com a cabeça
// quanto a boca abre em cada letra: [largura, altura]; o resto fecha
const BOCA = {}; for (const [ls, m] of [["aáàâã", [1, 1]], ["eéêií", [1.2, .5]], ["oóôõuú", [.65, .9]]]) for (const l of ls) BOCA[l] = m;

const COR = { pele: 0xd0946c, rosado: 0xcf7560, cabelo: 0xe6e4de, camisa: 0xa4583a, gola: 0xded8ca, avental: 0x2c4a6b, calca: 0x6b5a48, sapato: 0x3a2a20, oculos: 0x3b2618, olho: 0x1d1612, boca: 0x6e2b28, amarelo: "#f5d21a" };
const mats = {}; let cores = COR; // cores do boneco que está sendo montado
const mat = (cor) => mats[cores[cor]] ||= new THREE.MeshStandardMaterial({ color: cores[cor], roughness: .9, flatShading: true });
// bola facetada, achatada ou esticada
function bola(pai, cor, x, y, z, rx, ry = rx, rz = rx, det = 1) {
  const m = new THREE.Mesh(new THREE.IcosahedronGeometry(1, det), mat(cor)); m.position.set(x, y, z); m.scale.set(rx, ry, rz); m.castShadow = true; pai.add(m); return m;
}
function tubo(pai, cor, r0, r1, alt, x, y, z, lados = 7) { // r0 em cima, r1 embaixo; y = topo
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, alt, lados), mat(cor)); m.position.set(x, y - alt / 2, z); m.castShadow = true; pai.add(m); return m;
}
const grupo = (pai, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); pai.add(g); return g; };
const torno = (pts, ...arco) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), ...arco);

function texAvental([jp, nome]) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 512; const g = c.getContext("2d");
  g.fillStyle = "#" + cores.avental.toString(16).padStart(6, "0"); g.fillRect(0, 0, 512, 512); g.fillStyle = COR.amarelo; g.textAlign = "center";
  g.font = "bold 76px 'Yu Gothic', 'Hiragino Sans', 'Noto Sans CJK JP', sans-serif"; g.fillText(jp, 256, 128);
  g.font = "bold 34px system-ui, sans-serif"; g.fillText(nome, 256, 176);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function montar(no, avental, visual) {
  const tecnico = visual === "tecnico";
  // pernas (quase sempre atrás do balcão)
  for (const l of [-1, 1]) { tubo(no, "calca", .1, .075, .52, l * .095, .58, 0); bola(no, "sapato", l * .1, .045, .04, .075, .05, .125); }
  const tronco = grupo(no, 0, .55, 0); // a reverência dobra aqui
  const corpo = [[.001, -.02], [.17, -.01], [.215, .12], [.225, .26], [.2, .42], [.155, .57], [.09, .66], [.001, .69]];
  const camisa = new THREE.Mesh(torno(corpo, 10), mat("camisa")); camisa.scale.z = .86; camisa.castShadow = true; tronco.add(camisa);
  // avental: a mesma forma, um pouco maior, só na frente
  const frente = corpo.slice(1, 6).map(([r, y]) => [r + .012, y]); frente[0][1] = -.16; frente[0][0] = .2;
  const av = new THREE.Mesh(torno(frente, 8, -1.15, 2.3), new THREE.MeshStandardMaterial({ map: texAvental(avental), roughness: .95, flatShading: true, side: THREE.DoubleSide }));
  av.scale.z = .88; tronco.add(av);
  for (const l of [-1, 1]) { const a = tubo(tronco, "avental", .014, .014, .17, l * .085, .7, .082, 5); a.rotation.set(-.62, 0, l * .12); }
  // gola
  for (const l of [-1, 1]) { const g = bola(tronco, "gola", l * .045, .655, .075, .05, .022, .03, 0); g.rotation.z = l * -.5; }

  const cabeca = grupo(tronco, 0, .67, .015);
  const cr = bola(cabeca, "pele", 0, .2, 0, .19, .195, .18, 2);
  { // bochechas cheias e topo mais estreito
    const p = cr.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = y < 0 ? 1 + .1 * Math.sin(-y * Math.PI) : 1 - .1 * y * y; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * (y < 0 ? 1 + .04 * -y : k)); } cr.geometry.computeVertexNormals();
  }
  for (const l of [-1, 1]) {
    bola(cabeca, "pele", l * .195, .19, -.005, .028, .048, .035);            // orelha
    bola(cabeca, "rosado", l * .108, .135, .138, .034, .022, .02);           // bochecha rosada
    // cabelo branco só dos lados e atrás
    for (const [x, y, z, r] of [[.178, .27, -.035, .052], [.182, .215, -.075, .056], [.165, .15, -.095, .05], [.12, .24, -.135, .068], [.1, .15, -.14, .06], [.04, .2, -.165, .066]]) bola(cabeca, "cabelo", l * x, y, z, r, r * .95, r, 0).rotation.set(x * 9, y * 7, z * 5);
    const s = bola(cabeca, "cabelo", l * .075, .295, .158, .042, .015, .018); s.rotation.z = l * -.22; s.name = "sobrancelha";
    if (!tecnico) { const b = bola(cabeca, "cabelo", l * .036, .118, .185, .046, .02, .022); b.rotation.z = l * -.32; } // bigode
  }
  bola(cabeca, "rosado", 0, .165, .2, .03, .026, .03);                       // nariz
  if (tecnico) { // boné virado para a frente e a lupa de relojoeiro levantada na aba
    const copa = new THREE.Mesh(new THREE.SphereGeometry(.2, 9, 4, 0, Math.PI * 2, 0, Math.PI / 2), mat("avental")); copa.position.set(0, .285, -.012); copa.scale.set(1, .72, 1); copa.castShadow = true; cabeca.add(copa);
    const aba = tubo(cabeca, "avental", .125, .13, .014, 0, .305, .15, 9); aba.scale.z = .8; aba.rotation.x = .12;
    const lupa = tubo(cabeca, "oculos", .026, .034, .05, .07, .36, .2, 8); lupa.rotation.x = 1.1;
  }
  // óculos redondos
  const aros = grupo(cabeca, 0, .215, .186);
  for (const l of [-1, 1]) {
    const aro = new THREE.Mesh(new THREE.TorusGeometry(.05, .0065, 5, 14), mat("oculos")); aro.position.x = l * .071; aro.rotation.y = l * .2; aros.add(aro);
    const de = new THREE.Vector3(l * .118, .004, -.012), ate = new THREE.Vector3(l * .188, 0, -.17), h = tubo(aros, "oculos", .005, .005, de.distanceTo(ate), 0, 0, 0, 4); // haste até a orelha
    h.position.copy(de).add(ate).multiplyScalar(.5); h.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), ate.sub(de).normalize());
  }
  const ponte = tubo(aros, "oculos", .006, .006, .05, 0, .025, .006, 4); ponte.rotation.z = Math.PI / 2; ponte.position.y = .006;
  // olhos: aberto (bolinha) e sorrindo ou piscando (arco)
  const abertos = [], arcos = [];
  for (const l of [-1, 1]) {
    abertos.push(bola(cabeca, "olho", l * .069, .212, .172, .0145, .02, .01));
    const a = new THREE.Mesh(new THREE.TorusGeometry(.02, .0048, 4, 8, Math.PI), mat("olho")); a.position.set(l * .069, .204, .178); a.rotation.y = l * .3; cabeca.add(a); arcos.push(a);
  }
  const boca = bola(cabeca, "boca", 0, .084, .172, .024, .001, .012);

  const bracos = [-1, 1].map(l => {
    const ombro = grupo(tronco, l * .165, .55, 0); bola(ombro, "camisa", 0, 0, 0, .066);
    tubo(ombro, "camisa", .06, .05, .23, 0, 0, 0);
    const cotovelo = grupo(ombro, 0, -.23, 0); bola(cotovelo, "camisa", 0, 0, 0, .052);
    tubo(cotovelo, "camisa", .054, .056, .07, 0, 0, 0); tubo(cotovelo, "pele", .038, .031, .15, 0, -.05, 0);
    const mao = grupo(cotovelo, 0, -.21, 0); bola(mao, "pele", 0, -.02, 0, .04, .052, .03); bola(mao, "pele", l * -.036, -.005, .012, .014, .028, .014);
    return { l, ombro, cotovelo, mao };
  });
  return { tronco, cabeca, abertos, arcos, boca, bracos, sobrancelhas: cabeca.children.filter(o => o.name === "sobrancelha") };
}

// Poses. dobra: tronco para a frente; e, d: braço esquerdo e direito dele [ombro para a frente, ombro para o lado, cotovelo, cotovelo para dentro]
const DESCANSO = [.15, .2, 1.3, .8]; // mãos na barriga
const POSES = {
  parado: () => ({ dobra: 0, e: DESCANSO, d: DESCANSO }),
  fala: (t) => ({ dobra: .03 * Math.sin(t * 2), e: [.5, .25 + .08 * Math.sin(t * 2.3), 1.45 + .25 * Math.sin(t * 3.1), .15], d: [.5 + .1 * Math.sin(t * 1.7), .28, 1.5 + .3 * Math.sin(t * 2.6 + 1), .1] }),
  aceno: (t) => ({ dobra: .3 * Math.sin(Math.min(1, t / 1.5) * Math.PI), e: [.15, .1, .25, 0], d: [.15, .1, .25, 0] }), // reverência
  // o que ele faz quando ninguém o chama
  limpa: (t) => ({ dobra: .1, e: [.5, .12, 1.5, .55], d: [.55 + .05 * Math.sin(t * 7), .16 + .05 * Math.cos(t * 7), 1.6, .62] }),   // passa o pano numa câmera
  anota: (t) => ({ dobra: .16, e: [.45, .2, 1.15, .5], d: [.62 + .02 * Math.sin(t * 11), .1, 1.05, .45 + .06 * Math.sin(t * 5)] }), // escreve etiqueta no balcão
  relogio: () => ({ dobra: .02, e: [.75, .1, 1.75, .95], d: DESCANSO }),
  coca: (t) => ({ dobra: 0, e: DESCANSO, d: [1.5, .3, 2.15 + .08 * Math.sin(t * 8), .5] }),                                        // coça a cabeça
  trabalha: (t) => ({ dobra: .3, e: [.45, .16, 1.25, .5], d: [.5, .14 + .03 * Math.sin(t * 3), 1.35 + .05 * Math.sin(t * 6), .55 + .05 * Math.sin(t * 9)] }),
  mostra: () => ({ dobra: .05, e: DESCANSO, d: [1.15, .5, .25, 0] }),
  tchau: (t) => ({ dobra: .04, e: DESCANSO, d: [.25, 1.2, 0, -1.75 + .35 * Math.sin(t * 9)] }),
};
const DURA = { aceno: 1.5, tchau: 2.4, mostra: 1.8 };
const TAREFAS = { limpa: [9, 16], anota: [6, 11], coca: [2, 3], relogio: [2, 3], parado: [5, 10], trabalha: [14, 24] }; // quantos segundos cada uma dura
const OLHA_MAOS = { limpa: .42, anota: .5, relogio: .4, trabalha: .5 };                                           // e quanto a cabeça baixa para as mãos

// giro: para onde o corpo olha (0 = para a porta). cores: as que mudam em relação a COR.
export function criarVendedor({ cena, lugar = LUGAR, giro: frente = 0, cores: trocas = {}, avental = ["カメラ森", "KAMERA MORI"], visual = "dono", tarefas = ["limpa", "anota", "parado", "limpa", "coca", "parado"], ve = VE }) {
  cores = { ...COR, ...trocas };
  const no = new THREE.Group(); no.position.set(lugar.x, 0, lugar.z); no.rotation.y = frente; cena.add(no);
  // caixa invisível para a mira
  const caixa = new THREE.Mesh(new THREE.BoxGeometry(.6, 1.65, .4)); caixa.position.y = .82; caixa.visible = false; no.add(caixa);
  const c = montar(no, avental, visual); no.updateMatrixWorld(true);
  const rosto = new THREE.Vector3(lugar.x, OLHOS, lugar.z), _p = new THREE.Vector3();
  let gestoAtual = null, t0 = 0, relogio = 0, falando = false, letra = "", proximaPiscada = 2, giro = 0, inclina = 0, sorriso = 0, animo = 0;
  const abre = [1, 0], pose = { dobra: 0, e: [...DESCANSO], d: [...DESCANSO] };

  // a câmera e o pano (ou a chave de fenda) que ele tem nas mãos enquanto trabalha
  const naMao = grupo(c.tronco, 0, .3, .33), preto = new THREE.MeshStandardMaterial({ color: 0x1d1d20, roughness: .6, flatShading: true }), prata = new THREE.MeshStandardMaterial({ color: 0xc4c5c6, roughness: .4, metalness: .4, flatShading: true });
  { const p = (g, m, x, y, z) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); naMao.add(o); return o; };
    p(new THREE.BoxGeometry(.15, .062, .045), preto, 0, 0, 0); p(new THREE.BoxGeometry(.15, .022, .042), prata, 0, .042, 0); p(new THREE.BoxGeometry(.05, .03, .04), prata, 0, .064, 0); p(new THREE.CylinderGeometry(.032, .034, .045, 9).rotateX(Math.PI / 2), preto, 0, .004, .043);
    naMao.userData.pano = visual === "tecnico" ? p(new THREE.CylinderGeometry(.006, .009, .13, 6).rotateZ(.9), prata, -.1, .07, .02) : p(new THREE.IcosahedronGeometry(.04, 0).scale(1.2, .5, 1), new THREE.MeshStandardMaterial({ color: 0xf0d98a, roughness: 1, flatShading: true }), -.05, .05, .03); naMao.visible = false; }
  let tarefa = "parado", ateTarefa = 3, vez = 0, olharPara = null, ateOlhar = 0, pressa = false;
  // olha por um tempo para um ponto (um freguês, a porta)
  const olhar = (x, y, z, s = 3) => { olharPara = new THREE.Vector3(x, y, z); ateOlhar = relogio + s; };
  function novaTarefa() { tarefa = pressa && Math.random() < .5 ? "relogio" : tarefas[vez++ % tarefas.length]; const [a, b] = TAREFAS[tarefa]; ateTarefa = relogio + a + Math.random() * (b - a); }

  const gesto = (nome) => { gestoAtual = nome; t0 = relogio; };
  // chamada a cada letra que aparece na conversa ("" = terminou a frase)
  function falar(l) { falando = l !== ""; letra = l.toLowerCase(); }

  function andar(dt, camera) {
    relogio += dt; const vai = (k) => 1 - Math.exp(-dt * k);
    if (gestoAtual && relogio - t0 > DURA[gestoAtual]) gestoAtual = null;
    animo += ((falando ? 1 : 0) - animo) * vai(3);
    _p.copy(camera.position).sub(rosto); const longe = Math.hypot(_p.x, _p.z), chamam = longe < ve || falando || gestoAtual, vendo = olharPara && relogio < ateOlhar; // alguém perto: ele larga o que está fazendo
    if (chamam) { tarefa = "parado"; ateTarefa = Math.max(ateTarefa, relogio + 2.5); } else if (relogio > ateTarefa) novaTarefa();
    naMao.visible = !gestoAtual && animo < .3 && (tarefa === "limpa" || tarefa === "trabalha"); if (naMao.visible) { const p = naMao.userData.pano; p.position.x = -.05 + .035 * Math.sin(relogio * 7); }
    const alvo = gestoAtual ? POSES[gestoAtual](relogio - t0) : POSES[animo > .35 ? "fala" : tarefa](relogio);
    pose.dobra += (alvo.dobra - pose.dobra) * vai(9);
    for (const k of ["e", "d"]) for (let i = 0; i < 4; i++) pose[k][i] += (alvo[k][i] - pose[k][i]) * vai(8);
    const respira = Math.sin(relogio * 1.6);
    c.tronco.rotation.x = pose.dobra + .02; c.tronco.scale.y = 1 + respira * .006; no.position.y = 0;
    for (const b of c.bracos) { // o braço direito dele é o da esquerda de quem olha
      const [f, lado, cot, dentro] = b.l < 0 ? pose.d : pose.e;
      b.ombro.rotation.set(-f, 0, b.l * lado); b.cotovelo.rotation.set(-cot, 0, b.l * -dentro, "ZXY");
    }
    // cabeça acompanha você quando está perto; longe, olha a loja devagar
    if (vendo && !falando && longe > 1.6) _p.copy(olharPara).sub(rosto);
    const perto = longe < ve || vendo, dist = Math.hypot(_p.x, _p.z), lim = THREE.MathUtils.clamp, maos = !perto && OLHA_MAOS[tarefa];
    const y = maos ? tarefa === "relogio" ? .35 : 0 : perto ? lim(THREE.MathUtils.euclideanModulo(Math.atan2(_p.x, _p.z) - frente + Math.PI, Math.PI * 2) - Math.PI, -1, 1) : .5 * Math.sin(relogio * .35), x = maos || (perto ? lim(-Math.atan2(_p.y, dist), -.3, .3) : .1);
    giro += (y - giro) * vai(5); inclina += (x - inclina) * vai(5);
    c.cabeca.rotation.set(inclina - pose.dobra * .3 + animo * .05 * Math.sin(relogio * 4.2), giro, animo * .06 * Math.sin(relogio * 1.9), "YXZ");
    // olhos: pisca, e fecha sorrindo quando você está perto e ele não está falando
    if (relogio > proximaPiscada + .13) proximaPiscada = relogio + 1.8 + Math.random() * 3.5;
    sorriso += ((perto && !falando ? 1 : 0) - sorriso) * vai(2);
    const fechado = relogio > proximaPiscada || sorriso > .8 || gestoAtual === "aceno" || gestoAtual === "tchau";
    for (const o of c.abertos) o.visible = !fechado; for (const o of c.arcos) o.visible = fechado;
    for (const s of c.sobrancelhas) s.position.y = .295 + animo * (.006 + .006 * Math.sin(relogio * 2.7));
    const [l, a] = falando ? BOCA[letra] || [.8, .12] : [1, .12];
    abre[0] += (l - abre[0]) * vai(20); abre[1] += (a - abre[1]) * vai(20);
    c.boca.scale.set(.026 * abre[0], .024 * abre[1], .012);
  }
  return { no, caixa, rosto, andar, falar, gesto, olhar, apressar: (s) => { pressa = s; }, tarefa: () => tarefa, pronto: () => true };
}
