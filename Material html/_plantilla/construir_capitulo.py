#!/usr/bin/env python3
"""Arma un capítulo desde sus fuentes, registra sus citas y estampa sus referencias.

    python3 "Material html/_plantilla/construir_capitulo.py" 04

Las fuentes viven en `Vault/Construcción/capNN/`:
  a.jsx, b.jsx, c.jsx   CONFIG y programas; secciones; cierre y `curriculum` (en ese orden)
  ficha.json            {"archivo", "titulo", "pie", "referencias": [CSL], "citas": [[sección, tema,
                        clave, loc, ancla, extracto, medio], ...]}
El vault es privado; de aquí sale solo el HTML, `referencias.json` y `afirmaciones/NN.yaml`.
"""
import fcntl, json, re, subprocess, sys
from datetime import date
from pathlib import Path

AQUI = Path(__file__).resolve().parent
MAT, RAIZ = AQUI.parent, AQUI.parent.parent
sys.path.insert(0, str(AQUI))
import fuentes  # noqa: E402

nn = sys.argv[1].zfill(2)
origen = RAIZ / "Vault" / "Construcción" / f"cap{nn}"
ficha = json.loads((origen / "ficha.json").read_text(encoding="utf8"))
destino = MAT / ficha["archivo"]

base = (AQUI / "np-base.html").read_text(encoding="utf8")
i = base.rindex("        /* ====", 0, base.index("           CONFIGURACIÓN DEL CAPÍTULO"))
j = base.index("];", base.index("const curriculum = [")) + 3
html = base[:i] + "".join((origen / f"{x}.jsx").read_text(encoding="utf8") for x in "abc") + base[j:]
html = re.sub(r"\n?\s*<!-- === NP-REFS INICIO.*?NP-REFS FIN === -->", "", html, flags=re.S)
html = re.sub(r"<title>.*?</title>", lambda _: f"<title>{nn} · {ficha['titulo']} | Estadística No Paramétrica</title>", html, count=1)
html, n = re.subn(r'<a className="underline" href="00_ENP_Anterior.html">.*?Cap\. 02 →</a>', lambda _: ficha["pie"], html)
assert n == 1, "no se encontró el pie de la plantilla"

fallas = 0
q = lambda s: json.dumps(s, ensure_ascii=False)
cuenta, vivas = {}, set()
notas = RAIZ / "Vault" / "Afirmaciones"
# Lo que ya se sabía de cada cita (cuándo se leyó, quién la verificó) no se pisa al reconstruir.
campo = lambda t, k: (re.search(rf"^{k}: *(.*)$", t, re.M) or ["", ""])[1]
previas = {}
for f in sorted(notas.glob(f"c{nn}-s*-a*.md")):
    t = f.read_text(encoding="utf8")
    llave = (campo(t, "clave"), campo(t, "loc"), t.split("## Extracto de la fuente\n> ", 1)[-1].split("\n\n## Juicio", 1)[0])
    previas[llave] = {k: campo(t, k) for k in ("leido_fecha", "creado", "verificador")}
for sec, tema, clave, loc, ancla, extracto, medio in ficha["citas"]:
    antes = previas.get((clave, q(loc), extracto), {})
    cuenta[sec] = cuenta.get(sec, 0) + 1
    ident = f"c{nn}-s{sec}-a{cuenta[sec]:02d}"
    if ancla not in html:
        print(f"ANCLA NO ESTÁ  {ident}  «{ancla}»"); fallas += 1
    ruta = notas / (re.sub(r'[\\/:*?"<>|]+', " -", f"{ident} {tema}") + ".md")
    vivas.add(ruta.name)
    ruta.write_text(f"""---
tipo: afirmacion
id: {ident}
capitulo: {int(nn)}
seccion: {q(str(sec))}
tema: {q(tema)}
clase: citada
estado: verificada
ancla: {q(ancla)}
fuente:
clave: {clave}
loc: {q(loc)}
leido_fecha: {antes.get('leido_fecha') or date.today()}
leido_medio: {q(medio)}
leido_por: Claude
verificador: {antes.get('verificador') or 'pendiente del docente'}
accion: ninguna
creado: {antes.get('creado') or date.today()}
tags: ["afirmacion"]
---
# {tema}

## Texto en el material
> …{ancla}…

## Extracto de la fuente
> {extracto}

## Juicio
El pasaje respalda la frase, sin agregarle nada.
""", encoding="utf8")
for vieja in notas.glob(f"c{nn}-s*-a*.md"):          # solo las que genera este guion
    if vieja.name not in vivas: vieja.unlink()

# referencias.json es común: se une bajo cerrojo, y una clave no puede tener dos versiones.
comun = MAT / "_fuentes" / "referencias.json"
with open(MAT / "_fuentes" / ".cerrojo", "w") as c:
    fcntl.flock(c, fcntl.LOCK_EX)
    todas = {r["id"]: r for r in json.loads(comun.read_text(encoding="utf8"))}
    for r in ficha["referencias"]:
        if r["id"] in todas and todas[r["id"]] != r:
            sys.exit(f"ERROR  «{r['id']}» ya existe con otros datos en referencias.json; use la que está")
        todas[r["id"]] = r
    comun.write_text(fuentes.serializar_referencias([todas[k] for k in sorted(todas)]), encoding="utf8")

destino.write_text(html, encoding="utf8")
for guion, arg in (("registrar_afirmaciones.py", nn), ("estampar_referencias.py", ficha["archivo"])):
    r = subprocess.run([sys.executable, str(AQUI / guion), arg], capture_output=True, text=True, cwd=RAIZ)
    if r.returncode: print(r.stdout, r.stderr); fallas += 1
bak = destino.with_suffix(".html.bak")
if bak.exists(): bak.unlink()
print(f"{ficha['archivo']}: {destino.stat().st_size // 1024} KB, {len(ficha['citas'])} afirmaciones, {fallas} fallas")
sys.exit(bool(fallas))
