// O ano do jogo e o que acontece em cada dia: estações, tempo, eventos grandes e o acontecimento do dia.
//
// Um ano tem 40 dias (10 por estação) e o dia 1 do jogo é o primeiro da primavera. Cada dia do jogo vale 9 dias do ano de
// verdade a partir de 25 de fevereiro, e assim as datas caem no lugar certo: cerejeiras no fim de março, fogos no fim de
// julho, Tori no Ichi no começo de novembro e Ano-Novo em 1º de janeiro. Tudo sai de SAVE.dia; a neve depende também do ano.
import { gerador } from "../estoque.js";

export const ANO = 40;
export const ESTACOES = [["Primavera", "春"], ["Verão", "夏"], ["Outono", "秋"], ["Inverno", "冬"]];
export const HORAS = {
  manha: { nome: "Manhã", hora: "9:00", txt: "luz clara, sombras curtas" },
  tarde: { nome: "Fim de tarde", hora: "16:30", txt: "sol baixo e dourado" },
  noite: { nome: "Noite", hora: "20:00", txt: "pouca luz: tripé ou ISO alto" },
};
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

export const doAno = (dia) => (dia - 1) % ANO + 1;
export const anoDe = (dia) => Math.floor((dia - 1) / ANO);
export const estacao = (dia) => Math.floor((doAno(dia) - 1) / 10);
export function dataDe(dia) {
  const d = new Date(Date.UTC(2027, 1, 25)); d.setUTCDate(d.getUTCDate() + Math.round((doAno(dia) - 1) * 365 / ANO));
  return { d: d.getUTCDate(), m: d.getUTCMonth() + 1, txt: `${d.getUTCDate()} ${MESES[d.getUTCMonth()]}` };
}
const diaDaNeve = (dia) => 37 + (gerador(977 + anoDe(dia) * 31)() * 4 | 0);

// Eventos grandes. dias: do ano do jogo; lugares: onde mudam o cenário; hora: só acontece nela (null = o dia todo).
export const EVENTOS = {
  sakura: { nome: "Cerejeiras em flor", jp: "桜", dias: [4, 6], lugares: ["parque", "santuario"], hora: null, txt: "Dura três dias. As pétalas já estão caindo." },
  chuvas: { nome: "Estação das chuvas", jp: "梅雨", dias: [11, 13], lugares: ["shibuya", "parque", "santuario", "rio", "mar"], hora: null, txt: "Guarda-chuvas por toda parte e o neon dobrado no asfalto molhado." },
  fogos: { nome: "Fogos no rio", jp: "花火", dias: [18, 18], lugares: ["rio"], hora: "noite", txt: "Uma noite só. Leve tripé ou uma lente clara." },
  momiji: { nome: "Folhas vermelhas", jp: "紅葉", dias: [27, 30], lugares: ["parque", "santuario"], hora: null, txt: "Os bordos ficam vermelhos por quatro dias." },
  tori: { nome: "Feira Tori no Ichi", jp: "酉の市", dias: [29, 29], lugares: ["santuario"], hora: "noite", txt: "Paredes de lanternas e barracas até tarde." },
  luzes: { nome: "Luzes de inverno", jp: "イルミネーション", dias: [32, 34], lugares: ["shibuya"], hora: "noite", txt: "As árvores da avenida ficam azuis." },
  anonovo: { nome: "Ano-Novo no santuário", jp: "初詣", dias: [35, 35], lugares: ["santuario"], hora: "manha", txt: "A primeira visita do ano, com gente de quimono." },
  neve: { nome: "Neve", jp: "雪", dias: null, lugares: ["parque", "santuario", "shibuya", "rio", "mar"], hora: null, txt: "Derrete até amanhã." },
};
for (const [id, e] of Object.entries(EVENTOS)) e.id = id;
const noDia = (e, dia) => { const [a, b] = e.dias || [diaDaNeve(dia), diaDaNeve(dia)], n = doAno(dia); return n >= a && n <= b; };
// Fora da estação das chuvas também chove: mais ou menos um dia em cada seis sem evento, e nunca nos três primeiros do jogo.
const choveSolto = (dia) => dia > 3 && gerador(7463 + dia * 29)() < .17;
export const eventosDe = (dia) => Object.values(EVENTOS).filter(e => noDia(e, dia));
// Os próximos eventos, para o quadro da estação. A neve só é anunciada na véspera.
export function proximos(dia, quantos = 3) {
  const l = [];
  for (let d = dia + 1; d <= dia + ANO && l.length < quantos; d++) for (const e of eventosDe(d)) if (!l.some(x => x.e === e) && !noDia(e, d - 1) && (e.id !== "neve" || d === dia + 1)) l.push({ e, em: d - dia });
  return l;
}

// Acontecimentos: um por dia, em um lugar e uma hora, e não voltam antes de alguns dias. estacoes: quando podem acontecer.
export const ACONTECIMENTOS = {
  gato: { nome: "Gato no banco", lugar: "parque", hora: "manha", txt: "Um gato malhado dormindo no banco à beira do fosso." },
  garca: { nome: "Garça no lago", lugar: "parque", hora: "tarde", txt: "Uma garça-branca parada na água rasa do fosso." },
  carpas: { nome: "Koinobori", lugar: "parque", hora: "manha", estacoes: [0], txt: "Carpas de pano ao vento, sobre o fosso." },
  vagalumes: { nome: "Vaga-lumes", lugar: "parque", hora: "noite", estacoes: [1], txt: "Centenas de luzinhas verdes sobre o fosso." },
  noiva: { nome: "Casamento tradicional", lugar: "santuario", hora: "tarde", txt: "Noiva de branco sob um guarda-sol vermelho." },
  raposa: { nome: "Raposa no santuário", lugar: "santuario", hora: "manha", txt: "Uma raposa de verdade ao pé do grande portão." },
  musico: { nome: "Músico de rua", lugar: "shibuya", hora: "noite", txt: "Um violonista na esquina, com a caixa aberta." },
  classico: { nome: "Carro clássico vermelho", lugar: "shibuya", hora: "tarde", txt: "Um cupê dos anos 70 parado no cruzamento." },
  yakatabune: { nome: "Barcos com lanternas", lugar: "rio", hora: "noite", txt: "Os yakatabune saem para jantar no rio." },
  dirigivel: { nome: "Dirigível sobre o rio", lugar: "rio", hora: "manha", txt: "Passa devagar sobre a outra margem." },
  tremantigo: { nome: "Trem antigo", lugar: "mar", hora: "tarde", txt: "O trem de 1931 volta aos trilhos por um dia." },
  // só em dia de chuva (chuva: true); o sorteio destes é outro
  bangasa: { nome: "Guarda-chuva vermelho", lugar: "shibuya", hora: "noite", chuva: true, txt: "Uma mulher de quimono parada na esquina, com um guarda-chuva de papel vermelho." },
  arcoiris: { nome: "Arco-íris no rio", lugar: "rio", hora: "tarde", chuva: true, txt: "O sol aparece por baixo das nuvens com a chuva ainda caindo." },
  lua: { nome: "Lua cheia no mar", lugar: "mar", hora: "noite", txt: "Nasce enorme, com um caminho de luz na água." },
};
for (const [id, a] of Object.entries(ACONTECIMENTOS)) a.id = id;
// Sorteados em ordem desde o dia 1, sem repetir nenhum dos 5 anteriores. Neve não combina com quase nenhum: nesse dia não há.
// Em dia de chuva valem só os dela, em rodízio: guarda-chuva, arco-íris e um dia sem nada.
const sorteados = [null];
export function acontecimentoDe(dia) {
  for (let d = sorteados.length; d <= dia; d++) {
    if (eventosDe(d).some(e => e.id === "chuvas" || e.id === "neve")) { sorteados.push(null); continue; }
    const recentes = sorteados.slice(-5), l = Object.values(ACONTECIMENTOS).filter(a => !a.chuva && (!a.estacoes || a.estacoes.includes(estacao(d))) && !recentes.includes(a));
    sorteados.push(l[gerador(5081 + d * 101)() * l.length | 0]);
  }
  if (tempoDe(dia) === "chuva") { let n = -1; for (let d = 1; d <= dia; d++) n += tempoDe(d) === "chuva"; return [ACONTECIMENTOS.bangasa, ACONTECIMENTOS.arcoiris, null][n % 3]; }
  return sorteados[dia] || null;
}

// O tempo do dia: "sol", "nuvens", "chuva" ou "neve".
export function tempoDe(dia) {
  const e = eventosDe(dia).map(x => x.id);
  if (e.includes("neve")) return "neve"; if (e.includes("chuvas")) return "chuva"; if (e.length) return "sol"; if (choveSolto(dia)) return "chuva";
  return gerador(3301 + dia * 17)() < .28 ? "nuvens" : "sol";
}

// Lugares de verdade, cada um com a estação mais próxima dele. jp: o lugar; estacao e trem: a estação e a linha; num: o código dela;
// min: viagem desde Shibuya, aproximada e com as baldeações.
export const LUGARES = {
  parque: { nome: "Parque de Hirosaki", jp: "弘前公園", estacao: "中央弘前", trem: "Chūō-Hirosaki, linha Ōwani", linha: "KW", num: "01", cor: "#c8322b", min: 300, txt: "O castelo de 1810 sobre o fosso, a ponte vermelha e, ao longe, o monte Iwaki. Na primavera as pétalas cobrem a água." },
  santuario: { nome: "Santuário Arakurayama", jp: "新倉山浅間", estacao: "下吉田", trem: "Shimoyoshida, linha Fujikyūkō", linha: "FJ", num: "14", cor: "#1d5fa8", min: 150, txt: "A escadaria, o mirante e o pagode Chureito com o Monte Fuji atrás, em dia limpo." },
  shibuya: { nome: "Cruzamento de Shibuya", jp: "渋谷", estacao: "渋谷", trem: "Shibuya, linha Yamanote, saída Hachikō", linha: "JY", num: "20", cor: "#80c241", min: 2, txt: "Multidão, telões, neon e a estátua do Hachikō. À noite pede ISO alto ou tripé." },
  rio: { nome: "Rio Sumida", jp: "隅田川", estacao: "蔵前", trem: "Kuramae, linha Asakusa", linha: "A", num: "17", cor: "#e85298", min: 30, txt: "A ponte Umayabashi, de três arcos, os barcos e a Tokyo Skytree. Bom para exposição longa." },
  mar: { nome: "Passagem de Kamakura", jp: "鎌倉高校前", estacao: "鎌倉高校前", trem: "Kamakurakōkō-mae, linha Enoden", linha: "EN", num: "08", cor: "#00865b", min: 80, txt: "O trem Enoden passa entre a ladeira e o mar. Acompanhe com a câmera para borrar o fundo." },
};
export const duracao = (min) => min < 60 ? `${min} min` : `${min / 60 | 0} h${min % 60 ? ` ${min % 60}` : ""}`;
for (const [id, l] of Object.entries(LUGARES)) l.id = id;
// As duas estações do dia a dia, no mesmo painel. Ficam fora de LUGARES porque não são passeio: não têm hora, encomenda nem conquista.
export const CASA = { id: "casa", nome: "Sua casa", jp: "浅草", linha: "G", num: "19", cor: "#ff9500", min: 34, txt: "O seu apartamento em Asakusa, com vista para o Senso-ji. Linha Ginza, direto de Shibuya." };
export const LOJA = { id: "loja", nome: "Kamera Mori", jp: "渋谷", linha: "G", num: "01", cor: "#ff9500", min: 34, txt: "A loja do Mori-san e a oficina do Tanaka-san, na saída 8b." };
// O templo perto de casa, onde se reza (templo3d.js e oracao.js). Também não é passeio: dá para ir a qualquer hora. A pé de casa; de trem, da loja.
export const TEMPLO = { id: "templo", nome: "Sensō-ji", jp: "浅草寺", linha: "G", num: "19", cor: "#b8291d", min: 39, aPe: 5, txt: "O templo mais antigo de Tóquio, a poucos minutos da sua casa em Asakusa. Dá para jogar uma moeda, rezar e tirar um papel da sorte." };
// O que há num lugar, num dia e numa hora: o que o cenário precisa saber para se montar.
export function situacao(dia, lugar, hora) {
  const eventos = eventosDe(dia).filter(e => e.lugares.includes(lugar) && (!e.hora || e.hora === hora));
  const a = acontecimentoDe(dia), acontecimento = a && a.lugar === lugar && a.hora === hora ? a : null;
  return { dia, lugar, hora, estacao: estacao(dia), tempo: tempoDe(dia), eventos: eventos.map(e => e.id), acontecimento: acontecimento?.id || null,
    // o nome que vai na foto: o acontecimento do dia ou, sem ele, o evento
    titulo: acontecimento?.nome || eventos[0]?.nome || null };
}
