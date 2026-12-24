// O perfil de cada câmera na hora de fotografar: tamanho do filme ou sensor, visor, foco, velocidades, ISO e a lente.
// Sai da ficha do site (dados/cameras.json) e, quando a ficha não diz, do que era típico da categoria e da época.
import { serve, lenteFixa } from "./achados.js";

const num = (s) => parseFloat(String(s).replace(",", "."));
const DIAG35 = 43.27;
export const TEMPOS = [30, 15, 8, 4, 2, 1, 1 / 2, 1 / 4, 1 / 8, 1 / 15, 1 / 30, 1 / 60, 1 / 125, 1 / 250, 1 / 500, 1 / 1000, 1 / 2000, 1 / 4000, 1 / 8000];
const ABERTURAS = [1, 1.2, 1.4, 1.8, 2, 2.8, 3.5, 4, 5.6, 8, 11, 16, 22, 32, 45];
export const txtTempo = (t) => t >= 1 ? `${t} s` : `1/${Math.round(1 / t)}`;
export const txtAbertura = (n) => "f/" + (n < 10 ? (Math.round(n * 10) / 10).toString().replace(".", ",") : Math.round(n));

// ---------- filme ou sensor, em mm ----------
function quadro(c) {
  const s = (c.s || "").replace(/(\d)\.(\d)/g, "$1,$2"); let m, w = 36, h = 24;
  if (/Instax|instantâneo/i.test(s) || c.t === "Instantânea") return /SX-70|i-Type|Polaroid/i.test(s + c.n) ? [79, 79] : [62, 46];
  if (m = s.match(/(\d+(?:,\d+)?)\s*×\s*(\d+(?:,\d+)?)\s*mm/)) { const a = num(m[1]), b = num(m[2]); return /meio-quadro/.test(s) ? [18, 24] : [Math.max(a, b), Math.min(a, b)]; }
  if (m = s.match(/6×(\d(?:,\d)?)/)) return { "4,5": [56, 41.5], 6: [56, 56], 7: [69, 56], 9: [84, 56] }[m[1]] || [56, 41.5];
  if (/APS-C|DX/.test(s)) [w, h] = c.b === "Canon" ? [22.3, 14.9] : [23.5, 15.6];
  else if (/APS-H/.test(s)) [w, h] = [28.7, 19.1]; else if (/4\/3/.test(s)) [w, h] = [17.3, 13]; else if (/1\/1,7″/.test(s)) [w, h] = [7.6, 5.7]; else if (/1\/1,8″/.test(s)) [w, h] = [7.2, 5.3];
  else if (/1\/2/.test(s)) [w, h] = [6.17, 4.55]; else if (/2\/3″/.test(s)) [w, h] = [8.8, 6.6]; else if (/1,5″/.test(s)) [w, h] = [18.7, 14]; else if (/1″/.test(s)) [w, h] = [13.2, 8.8]; else if (/Filme APS/.test(s)) [w, h] = [30.2, 16.7];
  else if (/médio formato/.test(s)) [w, h] = [43.8, 32.9];
  return [w, h];
}

// ---------- lentes ----------
const lente = (o) => {
  const L = { nome: "", fmin: 50, fmax: 50, a0: 2.8, a1: null, abMin: 22, minFoco: .5, vinheta: .3, is: 0, defeitos: [], lamelas: 7, ...o }; L.a1 ??= L.a0; L.abMin = Math.max(L.abMin, L.a0);
  L.abMax = (f) => L.fmax > L.fmin * 1.01 ? L.a0 * Math.pow(L.a1 / L.a0, Math.log(f / L.fmin) / Math.log(L.fmax / L.fmin)) : L.a0;
  return L;
};
// "Zoom 28–140mm f/2.8–4.5 (equiv.)", "Lente fixa 35mm f/2.8", "Lente bifocal 38/80 mm f/3.7–7.3", "Zoom até 115 mm"
function embutida(c, crop, digital) {
  const m = c.m || "", ab = m.match(/f\/(\d+(?:[.,]\d+)?)(?:\s*[–-]\s*(\d+(?:[.,]\d+)?))?/), z = m.match(/(\d+(?:[.,]\d+)?)\s*[–/-]\s*(\d+(?:[.,]\d+)?)\s*mm/), ate = m.match(/até\s*(\d+)/), um = m.match(/(\d+(?:[.,]\d+)?)\s*mm/);
  let a = z ? num(z[1]) : ate ? 38 : um ? num(um[1]) : /Caixa/.test(c.t) ? DIAG35 / crop : 38, b = z ? num(z[2]) : ate ? num(ate[1]) : /Zoom/.test(m) ? 70 : a;
  const equiv = (/equiv/.test(m) && !/\(equiv\.? \d/.test(m)) || (digital && crop > 1.7); if (equiv) { a /= crop; b /= crop; }
  const a0 = ab ? num(ab[1]) : /Caixa/.test(c.t) ? 11 : b > a ? 4.5 : 2.8, a1 = ab?.[2] ? num(ab[2]) : ab ? a0 : a0 * Math.sqrt(b / a);
  const mm = (v) => Math.round(v * crop);
  return lente({ nome: b > a ? `${mm(a)}–${mm(b)} mm ${txtAbertura(a0)}` : `${Math.round(equiv ? mm(a) : a)} mm ${txtAbertura(a0)}`, fmin: a, fmax: b, a0, a1, abMin: crop > 4 ? 8 : crop > 2 ? 11 : 16, minFoco: crop > 2.5 ? .1 : c.t === "Instantânea" ? .6 : .45, is: digital && c.y >= 2008 && b > a ? 2 : 0 });
}
function doCatalogo(l, compra) {
  const is = String(l.estabilizacao || "").match(/(\d)/);
  return lente({ nome: l.nome, fmin: +l.focal_min, fmax: +l.focal_max, a0: +l.ab_max, a1: +l.ab_max_tele || +l.ab_max, abMin: +l.ab_min || 22, minFoco: +l.dist_min_foco_m || .5, lamelas: +l.lamelas || 7, vinheta: .15 + .12 * (l.carater?.vinheta_aberta || 2), is: is ? Math.min(4, +is[1]) : 0, manual: !/motor|autom|AF|USM|STM/i.test(`${l.foco} ${l.motor}`) || /manual/i.test(l.foco || ""), defeitos: compra?.defeitos || [] });
}
// As suas lentes que servem nesta câmera. A do kit entra sempre: o Mori-san empresta.
export function lentesPara(ficha, compras, LENTES) {
  if (!ficha || lenteFixa(ficha) || /^(Instantânea|Caixa)/.test(ficha.t)) return [];
  const l = []; for (const c of compras) { if (c.tipo !== "lente" || c.conserto) continue; const f = LENTES[c.id], s = f && serve(f, ficha); if (s && s.k !== "nao") l.push({ compra: c, ficha: f, serve: s }); }
  return l;
}

// ---------- câmera ----------
// Quem tem flash embutido entre as de lente trocável, pela ficha de cada fabricante. DSLR amadora costuma ter; as listas são as exceções.
const COM_FLASH = new Set("e5 e500 e3000n nf65 nf401 nf601 nf50 nf60 nf80 nd600 nd700 nd750 nd800 nd810 m3 m5 m6 m50 r10 r50 nj1 nj5 nz50 nz50ii pq em10 nex7 a6000 a6100 a6300 a6400 pg1 gh1 gh2 gh3 gh4 gx7 g100 xe1 xt30 xt30ii xt50 xs10 xs20".split(" "));
const SEM_FLASH = new Set("nd500 k3iii a99 leicaq leicaq2 leicaq3 gr3 rx1rii zv1 zv1ii lx100 lx100ii gfx100rf".split(" "));
// Perfil pronto para fotografar. compra: a peça do save; ficha: do catálogo; daLente: um item de lentesPara (null = lente do kit).
export function perfilDe(compra, ficha, daLente = null) {
  const c = ficha, t = c.t || "", y = c.y || 1970, inst = t === "Instantânea", digital = /CMOS|CCD|Sensor/i.test(c.s || "") && !inst, filme = !digital && !inst;
  const [w, h] = quadro(c), crop = DIAG35 / Math.hypot(w, h), fixa = lenteFixa(c) || inst || /Caixa/.test(t), medio = /médio formato/.test(c.s || "") || /médio/.test(t);
  const L = !fixa ? daLente ? doCatalogo(daLente.ficha, daLente.compra) : lente({ nome: `${Math.round(50 / crop / 5) * 5 || 50} mm f/2 emprestada`, fmin: Math.round(50 / crop / 5) * 5 || 50, fmax: Math.round(50 / crop / 5) * 5 || 50, a0: medio ? 2.8 : 2, minFoco: medio ? .8 : .45, manual: false }) : embutida(c, crop, digital);
  const def = new Set([...(compra?.defeitos || []), ...L.defeitos]), compacta = /^Compacta/.test(t), caixa = /Caixa/.test(t), slr = /SLR/.test(t) && !/TLR|SLT/.test(t), telem = /[Tt]elemétrica/.test(t);
  const afCamera = digital ? !/telemétrica/.test(t) : /AF/.test(t) && !/médio formato/.test(t) || /AF/.test(t) || inst && y > 1990;
  const visor = /TLR/.test(t) ? "tlr" : slr ? "slr" : compacta && digital ? "tela" : digital && !/telemétrica/.test(t) ? "evf" : telem ? "telemetro" : "janela";
  const soAuto = inst || caixa || (compacta && filme && y >= 1976) || (compacta && digital && c.tr === "E");
  const fotometro = digital || inst || caixa ? !caixa : y >= 1965 && !(medio && y < 1985);
  const auto = soAuto || digital || (filme && (y >= 1976 || /AE|AF/.test(t)) && !(medio && y < 1985));
  const max = caixa ? 1 / 60 : digital ? compacta ? y < 2010 ? 1 / 1000 : 1 / 2000 : c.tr === "P" || y > 2012 ? 1 / 8000 : 1 / 4000 : compacta || telem && y < 1956 || medio || inst ? 1 / 500 : y < 1978 ? 1 / 1000 : y < 1990 ? 1 / 2000 : 1 / 8000;
  let isoMax = 0; if (digital) { isoMax = y <= 2003 ? 400 : y <= 2008 ? 1600 : y <= 2013 ? 6400 : y <= 2019 ? 12800 : 25600; if (crop >= 2.5) isoMax = Math.min(isoMax, y <= 2013 ? 1600 : 6400); }
  const isos = []; for (let i = 100; i <= isoMax; i *= 2) isos.push(i);
  const forma = /^DSLR/.test(t) ? "foto-espelho" : slr ? "disparo-espelho" : compacta ? "foto-compacta" : /Mirrorless/.test(t) ? "foto-cortina" : "disparo-central";
  const flash = !SEM_FLASH.has(c.id) && (COM_FLASH.has(c.id) || compacta && (y >= 1978 || digital) || inst || digital && !medio && c.tr !== "P" && crop > 1.4 && /DSLR/.test(t));
  return {
    id: c.id, nome: compra?.nome || (c.n.startsWith(c.b || "\0") ? c.n : `${c.b || ""} ${c.n}`.trim()), ano: y, tipoNome: t, compra, ficha: c, lente: L, daLente,
    tipo: inst ? "instantanea" : digital ? "digital" : "filme", w, h, crop, formato: medio ? "120" : "135", poses: inst ? 10 : medio ? 12 : /meio-quadro/.test(c.s) ? 48 : 24,
    visor, som: forma, isos, ccd: /CCD/.test(c.s || ""), mp: num((c.s || "").match(/([\d,]+)\s*MP/)?.[1] || 12),
    af: afCamera && !L.manual && !def.has("af"), focoFixo: caixa || inst && y > 1990 ? 1 : 0, zona: visor === "janela" && !afCamera,
    auto: auto && !(def.has("fotometro") && !digital) || soAuto, soAuto, fotometro: fotometro && !def.has("fotometro"), manual: !soAuto,
    tempos: TEMPOS.filter(x => x >= max * .99 && x <= (caixa ? 1 / 50 : compacta && filme || inst ? 2 : digital ? 30 : y < 1955 ? 1 : filme ? 8 : 30)), aberturas: () => [],
    flash, carimbo: filme && compacta && y >= 1985 && y <= 2008, defeitos: def, morta: def.has("obturador") || def.has("liga"),
    // o tempo mais curto em que a cortina abre inteira; obturador central sincroniza em qualquer um
    sinc: slr || /DSLR|Mirrorless|SLT/.test(t) || telem && !compacta ? digital ? 1 / 250 : y < 1980 ? 1 / 60 : 1 / 125 : 0, sapata: !inst && !caixa && y >= 1950 && !(compacta && flash),
  };
}
// O flash avulso do quiosque: serve nas câmeras com sapata. gn: número-guia em metros, com ISO 100.
export const FLASH = { nome: "Flash Hikari 28", preco: 3800, gn: 28 };
export function comFlash(p, flash) {
  if (!p) return p; const avulso = !!flash && p.sapata, embutido = p.flash; if (!avulso && !embutido) return p;
  const caixa = /Caixa/.test(p.tipoNome); return { ...p, flash: true, flashAvulso: avulso, gn: avulso ? FLASH.gn : caixa ? 10 : p.crop > 2 ? 9 : 12, recarga: avulso ? 2.4 : caixa ? 5 : 3.4, dosa: !caixa }; // dosa: mede a própria luz e não estoura quem está perto
}
// Até onde o flash alcança, em metros
export const alcanceDoFlash = (p, n, iso) => p.gn * Math.sqrt(iso / 100) / n;
export function aberturasEm(p, f) { const a = p.lente.abMax(f); return [a, ...ABERTURAS.filter(x => x > a * 1.08 && x <= p.lente.abMin * 1.01)]; }

// A descartável do quiosque, para quem ainda não tem câmera.
export const DESCARTAVEL = { preco: 1000, poses: 27, ficha: { id: "descartavel", n: "Descartável Matsuri 27", b: "", y: 1995, t: "Caixa", m: "Lente fixa 32mm f/10", s: "Filme 35mm", tr: "E" } };
export function perfilDescartavel(compra) {
  const p = perfilDe(compra, DESCARTAVEL.ficha); return { ...p, nome: DESCARTAVEL.ficha.n, poses: DESCARTAVEL.poses, flash: true, tempos: [1 / 125], som: "foto-compacta", lente: lente({ nome: "32 mm f/10", fmin: 32, fmax: 32, a0: 10, abMin: 10, minFoco: 1, vinheta: .8 }) };
}

// ---------- exposição ----------
export const evCamera = (n, t, iso) => Math.log2(n * n / t) - Math.log2(iso / 100);
const perto = (lista, v) => lista.reduce((a, b) => Math.abs(Math.log2(b / v)) < Math.abs(Math.log2(a / v)) ? b : a);
// Escolhe o que a câmera escolheria. ev: o que o fotômetro leu. fixo: { n, t, iso } que o jogador já escolheu (null = automático).
export function expor(p, focal, ev, fixo, { flash = false, tripe = false } = {}) {
  const ab = aberturasEm(p, focal), feq = focal * p.crop, ts = flash && p.sinc ? p.tempos.filter(x => x >= p.sinc * .99) : p.tempos, lento = ts[0], rapido = ts[ts.length - 1];
  let iso = fixo.iso || 100, n, t; const tDe = (n) => n * n / Math.pow(2, ev + Math.log2(iso / 100)), mao = tripe ? lento : 1 / Math.max(30, feq) * Math.pow(2, p.lente.is);
  const isoLivre = p.tipo === "digital" && !fixo.isoManual; if (isoLivre) iso = p.isos[0];
  const escolhe = () => { if (fixo.n) { n = fixo.n; t = fixo.t || tDe(n); return; } if (fixo.t) { t = fixo.t; const q = Math.sqrt(t * Math.pow(2, ev + Math.log2(iso / 100))); n = Math.min(ab[ab.length - 1], Math.max(ab[0], q)); return; } n = Math.min(ab[ab.length - 1], Math.max(ab[0], p.crop > 2.5 ? ab[0] : 5.6)); t = tDe(n); if (t > mao) { n = Math.max(ab[0], n * Math.sqrt(mao / t)); t = tDe(n); } if (t < rapido) { n = Math.min(ab[ab.length - 1], n * Math.sqrt(rapido / t)); t = tDe(n); } };
  escolhe(); if (isoLivre) for (const i of flash ? p.isos.filter(x => x <= 400) : p.isos) { iso = i; escolhe(); if (t <= mao * 1.05 && (!fixo.t || evCamera(n, t, iso) <= ev + .3)) break; }
  if (flash && !fixo.t && !tripe) t = Math.min(t, 1 / 60); // no tripé o tempo fica longo, e o fundo aparece
  t = perto(ts, Math.min(lento, Math.max(rapido, t))); return { n: fixo.n || perto(ab, n), t, iso };
}
