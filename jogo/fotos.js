// Fotos e rolos de filme do jogador: o que fica no save e onde ficam as imagens.
//
// O save (carteira.js) guarda só os dados, em duas listas. As imagens (JPEG) ficam no IndexedDB do navegador, porque
// não caberiam no localStorage. Quem tira fotos é o passeio (passeio.js); quem revela e pendura usa este arquivo.
//
// SAVE.fotos: [{
//   id: "f12", dia, hora: "manha" | "tarde" | "noite", lugar, lugarNome, evento: texto | null,
//   assuntos: ["Pagode", ...]  o que aparece nítido no quadro,  nota: 0 a 100,
//   camera: { id, nome }, lente: "50 mm f/1,8", tipo: "digital" | "filme" | "instantanea", cor: true | false,
//   w, h: tamanho da imagem em pixels, rolo: id do rolo | null,
//   revelada: true | false     falsa = ninguém viu ainda: a tela só mostra a foto depois da revelação
// }]
// SAVE.rolos: [{
//   id: "r3", filme: id em FILMES, nome, formato: "135" | "120", iso, cor, poses, fotos: [ids na ordem em que foram tiradas],
//   estado: "camera"     está dentro da câmera (a compra tem compra.rolo = id)
//         | "usado"      tirado da câmera, espera a revelação
//         | "revelando"  no laboratório ou no tanque; pronto quando SAVE.dia >= diaPronto
//         | "revelado",
//   origem: "passeio" | "junk", camera: { id, nome }, dia: em que foi posto na câmera, diaPronto
// }]
// Foto digital e instantânea não têm rolo e já nascem reveladas.

// Filmes à venda no quiosque da estação. Marcas inventadas.
export const FILMES = {
  cor100: { nome: "Hinode Color 100", iso: 100, cor: true, preco: 900, txt: "Grão fino e cores vivas. Pede sol." },
  cor400: { nome: "Machi Color 400", iso: 400, cor: true, preco: 1100, txt: "Serve para quase tudo, do sol à sombra." },
  pb400: { nome: "Yoru Pan 400", iso: 400, cor: false, preco: 1000, txt: "Preto e branco, com grão bonito." },
  cor1600: { nome: "Neon 1600", iso: 1600, cor: true, preco: 1500, txt: "Para a noite, à mão. Muito grão." },
};
export const POSES = { 135: 24, 120: 12 };
export const PRECO_120 = 1.2;

// ---------- imagens (IndexedDB) ----------
let banco = null;
const naMemoria = new Map(); // se o navegador não deixar gravar (aba anônima, prévia), as fotos duram até fechar a página
function abrir() {
  return banco ||= new Promise((ok) => {
    try {
      const p = indexedDB.open("kameraMori", 1);
      p.onupgradeneeded = () => p.result.createObjectStore("fotos");
      p.onsuccess = () => ok(p.result); p.onerror = p.onblocked = () => ok(null);
    } catch { ok(null); }
  });
}
async function pedir(modo, faz) {
  const b = await abrir(); if (!b) return undefined;
  return new Promise((ok) => {
    try { const t = b.transaction("fotos", modo), r = faz(t.objectStore("fotos")); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => ok(undefined); } catch { ok(undefined); }
  });
}
export async function guardarImagem(id, blob) { naMemoria.set(id, blob); if (await pedir("readwrite", l => l.put(blob, id)) !== undefined) naMemoria.delete(id); }
export async function blobDaFoto(id) { return naMemoria.get(id) || await pedir("readonly", l => l.get(id)) || null; }
// Endereço para pôr num <img> ou numa textura (null se a imagem não existe mais). Fica o mesmo enquanto a página estiver aberta.
const enderecos = new Map();
export async function enderecoDaFoto(id) {
  if (enderecos.has(id)) return enderecos.get(id);
  const b = await blobDaFoto(id); if (!b) return null;
  if (!enderecos.has(id)) enderecos.set(id, URL.createObjectURL(b));
  return enderecos.get(id);
}
export async function apagarImagens(ids = null) {
  if (!ids) { naMemoria.clear(); enderecos.clear(); await pedir("readwrite", l => l.clear()); return; }
  for (const id of ids) { naMemoria.delete(id); if (enderecos.has(id)) { URL.revokeObjectURL(enderecos.get(id)); enderecos.delete(id); } }
  await pedir("readwrite", l => { let r; for (const id of ids) r = l.delete(id); return r; });
}

// ---------- save ----------
const proximo = (lista, letra) => letra + (Math.max(0, ...lista.map(x => +x.id.slice(1) || 0)) + 1);
export const roloDe = (s, id) => (s.rolos || []).find(r => r.id === id) || null;
export const fotoDe = (s, id) => (s.fotos || []).find(f => f.id === id) || null;

// Junta uma foto ao save (e ao rolo dela) e guarda a imagem. Quem chama salva o save.
export function anotarFoto(s, dados, blob) {
  s.fotos ||= [];
  const f = { evento: null, assuntos: [], nota: 0, rolo: null, revelada: true, ...dados, id: proximo(s.fotos, "f") };
  s.fotos.push(f); if (f.rolo) roloDe(s, f.rolo)?.fotos.push(f.id);
  return { foto: f, gravada: guardarImagem(f.id, blob) };
}
export function apagarFoto(s, id) {
  s.fotos = (s.fotos || []).filter(f => f.id !== id);
  for (const r of s.rolos || []) r.fotos = r.fotos.filter(x => x !== id);
  return apagarImagens([id]);
}
// Rolo novo. compra: a câmera do save que recebe o filme (compra.rolo passa a apontar para ele); sem ela, o rolo nasce "usado".
export function novoRolo(s, { filme, formato = "135", origem = "passeio", camera, compra = null, poses }) {
  s.rolos ||= [];
  const { nome, iso, cor } = FILMES[filme];
  const r = { id: proximo(s.rolos, "r"), filme, nome, formato, iso, cor, poses: poses ?? POSES[formato], fotos: [], estado: compra ? "camera" : "usado", origem, camera, dia: s.dia };
  s.rolos.push(r); if (compra) compra.rolo = r.id;
  return r;
}
// Tira o filme da câmera (acabou, ou o jogador quis revelar antes). Rolo sem nenhuma foto some.
export function tirarRolo(s, compra) {
  const r = roloDe(s, compra.rolo); delete compra.rolo; if (!r) return null;
  if (!r.fotos.length) { s.rolos = s.rolos.filter(x => x !== r); return null; }
  r.estado = "usado"; return r;
}
// Marca um rolo e as fotos dele como revelados.
export function revelarRolo(s, rolo) {
  rolo.estado = "revelado"; const dele = new Set(rolo.fotos);
  for (const f of s.fotos || []) if (dele.has(f.id)) f.revelada = true;
}
