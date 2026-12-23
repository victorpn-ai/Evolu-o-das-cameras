// Sinalização das marcas nas estantes: uma faixa colorida na borda de cada prateleira, com o nome repetido, e uma
// placa pendurada onde a área da marca começa. Tudo sai de uma textura só (atlas) e vira uma malha só.
import * as THREE from "three";
import { OUTRAS } from "./estoque.js";

// [nome em japonês, cor do fundo, cor da letra]
const MARCAS = {
  Canon: ["キヤノン", "#c4161c", "#ffffff"], Nikon: ["ニコン", "#ffd400", "#111111"], Sony: ["ソニー", "#e8641b", "#ffffff"], Fujifilm: ["富士フイルム", "#0b7a4b", "#ffffff"],
  Olympus: ["オリンパス", "#12438f", "#ffffff"], Leica: ["ライカ", "#7d0f16", "#ffffff"], Panasonic: ["パナソニック", "#2f7fd0", "#ffffff"], Pentax: ["ペンタックス", "#1c8f86", "#ffffff"],
  Hasselblad: ["ハッセルブラッド", "#2b2b2b", "#ffffff"], Mamiya: ["マミヤ", "#5b3a8c", "#ffffff"], Minolta: ["ミノルタ", "#4a9ad8", "#0c1c2c"], Contax: ["コンタックス", "#8a6d3b", "#ffffff"],
  Rollei: ["ローライ", "#a8325e", "#ffffff"], Kodak: ["コダック", "#f6b21b", "#a3140f"], Bronica: ["ブロニカ", "#56707f", "#ffffff"], Polaroid: ["ポラロイド", "#e9e6de", "#1d1d1d"],
  URSS: ["ソ連製", "#9a1b12", "#ffd75a"], Ricoh: ["リコー", "#b5122f", "#ffffff"], Yashica: ["ヤシカ", "#6b7f2a", "#ffffff"], Konica: ["コニカ", "#1f63b5", "#ffffff"], Zeiss: ["ツァイス", "#1d3f86", "#ffffff"],
  [OUTRAS]: ["その他", "#6d6a63", "#ffffff"],
};
const ALTO = .026, LADRILHO = ALTO * 16, PLACA = [.2, .05]; // metros: altura da faixa, tamanho de um nome nela, placa da área
const L = 1024, HF = 64, HP = 256; // pixels da textura: largura, altura da faixa e da placa

export function criarSinais(cena, fonte) {
  const faixas = [], placas = [], v = new THREE.Vector3();
  return {
    PLACA,
    // faixa na borda da prateleira, de x0 a x1, centrada na altura y (medidas do armário; base = matriz dele)
    faixa(base, x0, x1, y, z, marca) { faixas.push({ base, x0, x1, y, z, marca }); },
    // placa da área, pendurada com o topo em y
    placa(base, x, y, z, marca) { placas.push({ base, x, y, z, marca }); },
    montar() {
      const nomes = [...new Set([...faixas, ...placas].map(f => f.marca))]; if (!nomes.length) return null;
      const cv = document.createElement("canvas"); cv.width = L; cv.height = nomes.length * (HF + HP); const g = cv.getContext("2d");
      g.textAlign = "center"; g.textBaseline = "middle";
      nomes.forEach((n, i) => {
        const [jp, fundo, cor] = MARCAS[n] || [n, "#444", "#fff"], y = i * (HF + HP);
        g.fillStyle = fundo; g.fillRect(0, y, L, HF + HP); g.fillStyle = cor;
        g.font = `bold ${HF * .74 | 0}px ${fonte}`; g.fillText(jp === n ? n : `${n}  ${jp}`, L / 2, y + HF * .54, L * .7);
        g.font = `bold ${HP * .5 | 0}px ${fonte}`; g.fillText(n, L / 2, y + HF + HP * .36, L * .92);
        g.font = `bold ${HP * .25 | 0}px ${fonte}`; if (jp !== n) g.fillText(jp, L / 2, y + HF + HP * .78, L * .92);
      });
      const pos = [], uv = [], idx = [];
      const quad = (base, x0, x1, y0, y1, z, u0, u1, v0, v1) => {
        const b = pos.length / 3;
        for (const [x, y, uu, vv] of [[x0, y0, u0, v0], [x1, y0, u1, v0], [x1, y1, u1, v1], [x0, y1, u0, v1]]) { v.set(x, y, z).applyMatrix4(base); pos.push(v.x, v.y, v.z); uv.push(uu, 1 - vv / cv.height); }
        idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
      };
      for (const f of faixas) { // o nome fica no meio do ladrilho: quando ele não cabe inteiro, corta-se das pontas
        const y = nomes.indexOf(f.marca) * (HF + HP), n = Math.ceil((f.x1 - f.x0) / LADRILHO), l = (f.x1 - f.x0) / n, u = l / LADRILHO / 2;
        for (let i = 0; i < n; i++) quad(f.base, f.x0 + i * l, f.x0 + (i + 1) * l, f.y - ALTO / 2, f.y + ALTO / 2, f.z, .5 - u, .5 + u, y + HF - 1, y + 1);
      }
      for (const p of placas) { const y = nomes.indexOf(p.marca) * (HF + HP) + HF; quad(p.base, p.x - PLACA[0] / 2, p.x + PLACA[0] / 2, p.y - PLACA[1], p.y, p.z, 0, 1, y + HP - 1, y + 1); }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
      const malha = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tx, roughness: .6, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: .15 }));
      malha.receiveShadow = true; cena.add(malha); return malha;
    },
  };
}
