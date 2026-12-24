// As mãos de quem joga, em primeira pessoa: juntas na oração, batendo palma no santuário e segurando o tubo e o papel da sorte.
// O modelo é uma mão só (modelos/rua/mao.glb, a esquerda); a direita é o espelho dela. Ficam presas à câmera e só existem enquanto a tela está aberta.
import * as THREE from "three";
import { abrir } from "./carros3d.js";

// [distância do meio, altura, à frente, abertura dos dedos]; as duas mãos são simétricas
const POSES = { fora: [.13, -.62, -.4, .2], juntas: [.0125, -.1, -.46, -.055], prontas: [.115, -.13, -.46, .16], tubo: [.078, -.15, -.5, .02], papel: [.085, -.19, -.46, .2], barra: [.05, -.13, -.46, .25] };
const suave = (k) => k * k * (3 - 2 * k);

export function criarMaos(cena, camera) {
  const raiz = new THREE.Group(), lados = [new THREE.Group(), new THREE.Group()], manga = new THREE.MeshStandardMaterial({ color: 0x2b3448, roughness: .95 }), punho = new THREE.MeshStandardMaterial({ color: 0x1f2636, roughness: .95 });
  let viva = true, agora = POSES.fora.slice(), de = agora, ate = agora, t0 = 0, dura = 1, treme = 0; const dentro = !camera.parent; if (dentro) cena.add(camera); camera.add(raiz); raiz.visible = false; raiz.add(...lados); lados[1].scale.x = -1;
  const Y = new THREE.Vector3(0, 1, 0), a = new THREE.Vector3(0, .062, 0), b = new THREE.Vector3(-.17, -.24, .16), eixo = b.clone().sub(a), giro = new THREE.Quaternion().setFromUnitVectors(Y, eixo.clone().normalize().negate());
  for (const g of lados) { const m = new THREE.Mesh(new THREE.CylinderGeometry(.041, .064, eixo.length(), 18), manga), p = new THREE.Mesh(new THREE.CylinderGeometry(.0395, .043, .04, 18), punho); m.quaternion.copy(giro); p.quaternion.copy(giro); m.position.copy(a).add(b).multiplyScalar(.5); p.position.copy(a).addScaledVector(eixo.clone().normalize(), .004); g.add(m, p); }
  const pronto = abrir("mao").then(o => { if (!o || !viva) return; for (const g of lados) { const m = o.clone(); m.traverse(q => { if (q.isMesh) { q.userData.glb = true; q.frustumCulled = false; } }); m.rotation.y = -Math.PI / 2; g.add(m); } });
  function quadro() {
    if (!viva) return; const t = performance.now(), k = suave(Math.min(1, (t - t0) / dura)); agora = de.map((v, i) => v + (ate[i] - v) * k); const [x, y, z, abre] = agora, ar = Math.sin(t / 1100) * .003, s = treme ? Math.sin(t / 21) * treme : 0; treme *= .9; if (treme < .0004) treme = 0;
    raiz.position.set(0, y + ar + s, z); raiz.visible = y > -.56; lados[0].position.x = -x; lados[1].position.x = x; for (const g of lados) { const l = g === lados[0] ? 1 : -1; g.rotation.set(-.12, 0, l * abre); } requestAnimationFrame(quadro);
  }
  quadro();
  const obj = {
    raiz, pronto, pose(nome, ms = 420) { de = agora; ate = POSES[nome]; t0 = performance.now(); dura = ms; return new Promise(ok => setTimeout(ok, ms)); },
    // uma palma: abre um pouco, fecha depressa e volta a abrir. aoBater é chamado um instante antes do toque, porque a gravação tem um respiro no começo
    async palma(aoBater) { await obj.pose("prontas", 130); const vai = obj.pose("juntas", 120); setTimeout(aoBater, 65); await vai; treme = .004; await new Promise(ok => setTimeout(ok, 90)); await obj.pose("prontas", 260); },
    sacudir() { treme = .035; },
    fechar() { if (!viva) return; viva = false; camera.remove(raiz); if (dentro) cena.remove(camera); raiz.traverse(o => { if (o.isMesh && !o.userData.glb) o.geometry.dispose(); }); manga.dispose(); punho.dispose(); },
  };
  return obj;
}
