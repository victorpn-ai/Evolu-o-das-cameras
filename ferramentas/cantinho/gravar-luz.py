# Grava a luz do canto no Blender (Cycles) e devolve o que a versão 3 usa: luz/canto.glb, luz/luz.webp, luz/papel.webp e luz/luz.json.
# Uso: pip install bpy; node exportar.js; python3 gravar-luz.py [amostras] [lado da imagem]
import bpy, bmesh, json, math, os, sys
import time; T0 = time.time(); hora = lambda t: print(f'== {t}: {time.time() - T0:.0f}s', flush=True)
import numpy as np
from mathutils import Vector
from PIL import Image
AQUI = os.path.dirname(os.path.abspath(__file__)); N = int(sys.argv[1]) if len(sys.argv) > 1 else 512; LADO = int(sys.argv[2]) if len(sys.argv) > 2 else 2048
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=f"{AQUI}/luz/_canto-sem-luz.glb")
cena = bpy.context.scene; b = lambda x, y, z: Vector((x, -z, y))  # três eixos do three.js para os do Blender

# ---------- materiais: as mesmas imagens da versão 2 ----------
TEX = {"tatami": ("tatami", None), "parede": ("parede", None), "viga": ("madeira-clara", 0xb98c62), "caixilho": ("madeira-clara", 0xe0b98c), "forro": ("forro", None), "mesa": ("madeira-escura", None), "movel": ("madeira-escura", 0xe0c8b8), "tecido": ("tecido", None)}
linear = lambda h: [((c / 255 + .055) / 1.055) ** 2.4 if c > 10 else c / 3294.6 for c in (h >> 16, h >> 8 & 255, h & 255)] + [1]
for m in bpy.data.materials:
    nome = m.name.split(".")[0]; t = m.node_tree; nos, lig = t.nodes, t.links; p = next((n for n in nos if n.type == "BSDF_PRINCIPLED"), None)
    if nome in TEX:
        arq, cor = TEX[nome]; uv = nos.new("ShaderNodeUVMap"); uv.uv_map = "UVMap"
        c = nos.new("ShaderNodeTexImage"); c.image = bpy.data.images.load(f"{AQUI}/tex/{arq}-cor.webp", check_existing=True); lig.new(uv.outputs[0], c.inputs[0])
        mul = nos.new("ShaderNodeVectorMath"); mul.operation = "MULTIPLY"; mul.inputs[1].default_value = linear(cor)[:3] if cor else (1, 1, 1); lig.new(c.outputs[0], mul.inputs[0]); lig.new(mul.outputs[0], p.inputs["Base Color"])
        # sem o relevo: ele reage na hora, no material da página (versoes.js), e a luz gravada fica lisa
        p.inputs["Roughness"].default_value = .7
    elif nome in ("papel", "abajur"):  # papel deixa a luz passar
        nos.clear(); s = nos.new("ShaderNodeOutputMaterial"); x = nos.new("ShaderNodeMixShader"); d = nos.new("ShaderNodeBsdfDiffuse"); l = nos.new("ShaderNodeBsdfTranslucent")
        d.inputs[0].default_value = l.inputs[0].default_value = (.88, .83, .72, 1); x.inputs[0].default_value = .55
        lig.new(d.outputs[0], x.inputs[1]); lig.new(l.outputs[0], x.inputs[2]); lig.new(x.outputs[0], s.inputs[0])

# ---------- luz: sol, céu pela janela e a lâmpada dentro do papel ----------
def luz(nome, tipo, pos, alvo=None, **k):
    d = bpy.data.lights.new(nome, tipo); o = bpy.data.objects.new(nome, d); cena.collection.objects.link(o); o.location = pos
    for a, v in k.items(): setattr(d, a, v)
    if alvo is not None: o.rotation_euler = (alvo - Vector(pos)).to_track_quat("-Z", "Y").to_euler()
SOL = b(1.55, 2.02, -2.45); luz("sol", "SUN", SOL, Vector((0, 0, 0)), energy=9, color=(1, .62, .3), angle=.012)
luz("ceu", "AREA", b(1.16, 1.5, -.75), b(1.16, 1, 0), shape="RECTANGLE", size=2.4, size_y=1.9, energy=300, color=(.80, .88, 1))
luz("lampada", "POINT", b(.27, .26, .3), energy=3.4, color=(1, .55, .22), shadow_soft_size=.03)
bpy.data.objects["lampada"].location = b(.27, .27, .3)
# o resto do quarto, atrás da câmera: só para a luz bater e voltar
m = bpy.data.materials.new("resto"); m.use_nodes = True; m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (.5, .4, .28, 1)
def face(*p):
    me = bpy.data.meshes.new("resto"); me.from_pydata([b(*q) for q in p], [], [(0, 1, 2, 3)]); me.materials.append(m); bpy.data.objects.new("resto", me); cena.collection.objects.link(bpy.data.objects[-1] if False else next(o for o in bpy.data.objects if o.data == me))
LX, LZ, T, F = 2.7, 3, 2.3, 4.2
face((F, 0, 0), (F, T, 0), (F, T, F), (F, 0, F)); face((0, 0, F), (0, T, F), (F, T, F), (F, 0, F)); face((0, 0, LZ), (0, T, LZ), (0, T, F), (0, 0, F)); face((LX, 0, 0), (LX, T, 0), (F, T, 0), (F, 0, 0))
for y in (0, T): face((LX, y, 0), (F, y, 0), (F, y, F), (LX, y, F)); face((0, y, LZ), (LX, y, LZ), (LX, y, F), (0, y, F))

# ---------- segundo mapa de coordenadas ----------
base = lambda o: o.data.materials[0].name.split(".")[0] if o.type == "MESH" and o.data.materials else ""
ALVO = {"tatami", "parede", "viga", "caixilho", "forro", "mesa", "movel", "tecido", "ceramica", "barro", "cha", "ferro", "latao", "moldura", "branco", "heri", "livro1", "livro2", "livro3", "filme", "foto1", "foto2", "foto3"}
do_canto = lambda o: not any(p.name.startswith("movel") and p.type == "EMPTY" for p in pais(o))
def pais(o):
    while o.parent: o = o.parent; yield o
moveis = [o for o in bpy.data.objects if o.type == "MESH" and not do_canto(o)]
def juntar(lista, nome):
    bpy.ops.object.select_all(action="DESELECT")
    for o in lista: o.select_set(True)
    bpy.context.view_layer.objects.active = lista[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = nome; bpy.ops.object.parent_clear(type="CLEAR_KEEP_TRANSFORM"); bpy.ops.object.transform_apply(); return o
canto = juntar([o for o in bpy.data.objects if o not in moveis and base(o) in ALVO], "canto"); papel = juntar([o for o in bpy.data.objects if o not in moveis and base(o) in ("papel", "abajur")], "papel")
PESO = {"tatami": 1.5, "mesa": 1.7, "tecido": 1.5, "forro": .5, "viga": .8, "caixilho": .8, "movel": 1.1, "barro": 2, "ceramica": 2, "filme": 2, "foto1": 1.5, "foto2": 2, "foto3": 2}
def desdobrar(o, margem):
    o.data.uv_layers[0].name = "UVMap"; o.data.uv_layers.new(name="Luz"); o.data.uv_layers.active = o.data.uv_layers["Luz"]
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.remove_doubles(threshold=1e-5); bpy.ops.uv.smart_project(angle_limit=math.radians(80), island_margin=0); bpy.ops.uv.select_all(action="SELECT"); bpy.ops.uv.average_islands_scale()
    bm = bmesh.from_edit_mesh(o.data); uv = bm.loops.layers.uv["Luz"]
    for f in bm.faces:
        k = PESO.get(o.material_slots[f.material_index].name.split(".")[0], 1)
        for l in f.loops: l[uv].uv *= k
    bmesh.update_edit_mesh(o.data); bpy.ops.uv.pack_islands(rotate=True, rotate_method="CARDINAL", shape_method="AABB", scale=True, margin_method="FRACTION", margin=margem); bpy.ops.object.mode_set(mode="OBJECT")
desdobrar(canto, 4 / LADO); desdobrar(papel, 4 / 512)

hora('coordenadas prontas')
# ---------- gravar ----------
cena.render.engine = "CYCLES"; cena.cycles.device = "CPU"; cena.cycles.samples = N; cena.cycles.use_adaptive_sampling = False; cena.cycles.max_bounces = 8; cena.cycles.diffuse_bounces = 6; cena.cycles.caustics_reflective = cena.cycles.caustics_refractive = False; cena.cycles.sample_clamp_indirect = 3
def gravar(o, lado, tipo, **k):
    im = bpy.data.images.new(o.name, lado, lado, float_buffer=True, alpha=True); im.colorspace_settings.name = "Linear Rec.709"
    for s in o.material_slots:
        n = s.material.node_tree.nodes.new("ShaderNodeTexImage"); n.image = im; s.material.node_tree.nodes.active = n
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.bake(type=tipo, margin=0, use_clear=True, **k); a = np.empty(lado * lado * 4, "f4"); im.pixels.foreach_get(a); return a.reshape(lado, lado, 4)[::-1, :, :3]
L = gravar(canto, LADO, "DIFFUSE", pass_filter={"DIRECT", "INDIRECT"}); P = gravar(papel, 512, "COMBINED")
hora('luz gravada')
np.savez("/tmp/luz.npz", L=L, P=P)
print("luz", np.percentile(L, [5, 50, 95, 99.7]), "papel", np.percentile(P, [5, 50, 99.7]))

# ---------- salvar a geometria, uma malha por material, com as duas coordenadas ----------
bpy.ops.object.select_all(action="DESELECT")
for o in (canto, papel):
    bpy.context.view_layer.objects.active = o; o.select_set(True); o.data.uv_layers.active = o.data.uv_layers["UVMap"]; o.data.uv_layers["UVMap"].active_render = True
    bpy.ops.object.mode_set(mode="EDIT"); bpy.ops.mesh.select_all(action="SELECT"); bpy.ops.mesh.separate(type="MATERIAL"); bpy.ops.object.mode_set(mode="OBJECT"); sel = list(bpy.context.selected_objects)
    for s in sel: s.name = s.data.name = base(s)
sel = [o for o in bpy.data.objects if o.type == "MESH" and o not in moveis and (base(o) in ALVO or base(o) in ("papel", "abajur"))]
simples = {}
for o in sel:
    o.select_set(True); n = base(o); simples.setdefault(n, bpy.data.materials.new("x")); o.data.materials.clear(); o.data.materials.append(simples[n])
bpy.ops.export_scene.gltf(filepath=f"{AQUI}/luz/canto.glb", use_selection=True, export_materials="PLACEHOLDER", export_yup=True, export_apply=True, export_animations=False)
