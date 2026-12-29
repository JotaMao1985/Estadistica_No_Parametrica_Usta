#!/usr/bin/env python3
"""Genera `index.html`, el portal del curso, desde los capítulos ya construidos.

    python3 "Material html/_plantilla/portal.py"

Título, subtítulo, horas y RA salen del CONFIG de cada capítulo. Un capítulo sin
archivo aparece como pendiente. HTML plano: la raíz no depende de ninguna CDN.
Termina con error si algún enlace no existe.
"""
import html, re, sys
from pathlib import Path
from urllib.parse import quote

RAIZ = Path(__file__).resolve().parents[2]
MAT = RAIZ / "Material html"
UNIDADES = [
    ("Unidad 1 · Fundamentos y remuestreo", 1, 3),
    ("Unidad 2 · Una y dos muestras", 4, 6),
    ("Unidad 3 · Más de dos grupos", 7, 9),
    ("Unidad 4 · Densidades y bondad de ajuste", 10, 11),
    ("Unidad 5 · Regresión no paramétrica y aprendizaje automático", 12, 14),
    ("Unidad 6 · Predicción conforme, informe y defensa", 15, 16),
]
PREGUNTA = {
    1: "¿Qué se pierde al pasar de valores a rangos?",
    2: "¿Podría el azar del reparto producir esta diferencia?",
    3: "¿Cuánto cambiaría esta cifra con otra muestra?",
    4: "Si cada caso se mide dos veces, ¿qué se compara?",
    5: "¿Un grupo tiende a valores mayores que el otro?",
    6: "¿De qué tamaño es la diferencia y qué cuesta usar rangos?",
    7: "Con tres grupos o más, ¿por qué no comparar de a dos?",
    8: "¿Qué hacer cuando los casos vienen en bloques?",
    9: "Si se hacen muchas pruebas, ¿cuántas señalan algo solo por azar?",
    10: "¿Qué forma tienen los datos, sin escogerla de antemano?",
    11: "¿Son compatibles los datos con un modelo?",
    12: "¿Cómo se mide y se dibuja una relación sin suponer una recta?",
    13: "¿Qué cambia si interesan los que pesan poco y no el promedio?",
    14: "¿Gana el modelo más complejo?",
    15: "¿Se puede prometer una cobertura sin suponer una distribución?",
    16: "¿Obtendrá otra persona las mismas cifras dentro de un año?",
}
TITULO = {15: "Predicción conforme", 16: "Informe reproducible y defensa"}
COLAB = "https://colab.research.google.com/github/JotaMao1985/Estadistica_No_Parametrica_Usta/blob/main/"

e, faltan = html.escape, []


def cuaderno(n, lenguaje, nombre):
    """Botón que abre en Colab el cuaderno publicado; el archivo local debe existir."""
    ruta = f"cuadernos/ENP-{n:02d}-{lenguaje}.ipynb"
    if not (RAIZ / ruta).exists():
        faltan.append(ruta)
    return (f'<a class="acc" href="{COLAB}{ruta}" target="_blank" rel="noopener" '
            f'aria-label="Abrir en Colab el cuaderno de {nombre} del capítulo {n}">Colab · {nombre}</a>')


def enlace(ruta, texto, clase="acc", extra=""):
    if not (RAIZ / ruta).exists():
        faltan.append(ruta)
    return f'<a class="{clase}" href="{quote(ruta)}"{extra}>{texto}</a>'


def tarjeta(n):
    arch = sorted(MAT.glob(f"{n:02d}_ENP_*.html"))
    if not arch:
        return (f'<article class="cap pendiente"><div class="cap-top"><span class="numero">{n}</span>'
                f'<h3>{e(TITULO[n])}</h3></div><p>{e(PREGUNTA[n])}</p><p class="acciones">En preparación</p></article>'), 0, 0
    t = arch[0].read_text(encoding="utf8")
    solo = int(re.findall(r"\bautonomas=\{(\d+)\}", t)[-1])
    t = t[t.rindex("const CONFIG = {"):]
    campo = lambda k: re.search(rf"\b{k}:\s*'(.*?)',", t)[1]
    h = int(re.search(r"\bhoras:\s*(\d+)", t)[1])
    a = [enlace(f"Material html/{arch[0].name}", "Estudiar", "acc fuerte", f' aria-label="Estudiar el capítulo {n}"')]
    a.append(enlace(f"Material html/diapositivas/{arch[0].name}", "Diapositivas", extra=f' aria-label="Diapositivas del capítulo {n}"'))
    a.append(enlace(f"talleres/ENP-{n:02d}.qmd", "Taller", extra=f' download aria-label="Descargar el taller {n}"'))
    a += [cuaderno(n, "r", "R"), cuaderno(n, "python", "Python")]
    return (f'<article class="cap"><div class="cap-top"><span class="numero">{n}</span><h3>{e(campo("titulo"))}</h3></div>'
            f'<p class="preg">{e(PREGUNTA[n])}</p><p>{e(campo("subtitulo"))}.</p>'
            f'<p class="meta">{h} h de clase{" y 2 de parcial" if n == 9 else ""} + {solo} h por su cuenta · {e(campo("ra"))}</p><p class="acciones">{"".join(a)}</p></article>'), h, solo


total, propias, cuerpo = 0, 0, []
for nombre, i, j in UNIDADES:
    ts = [tarjeta(n) for n in range(i, j + 1)]
    h = sum(x[1] for x in ts)
    total += h
    propias += sum(x[2] for x in ts)
    cuerpo.append(f'<section><h2>{e(nombre)}</h2><div class="rejilla">{"".join(x[0] for x in ts)}</div></section>')

CSS = """
:root{--primary:#3D008D;--secondary:#BE185D;--navy:#001A4D;--gold:#FDB913;--tenue:#526077}
*{box-sizing:border-box}
body{margin:0;font-family:'Montserrat','Helvetica Neue',Helvetica,Arial,sans-serif;background:#F8FAFC;color:#1E293B;line-height:1.6}
.cont{max-width:1080px;margin:0 auto;padding:0 1.25rem}
header{background:linear-gradient(180deg,#001A4D,#002868);color:#fff;padding:3rem 0}
.inst{font-size:.75rem;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:var(--gold);margin:0 0 .6rem}
h1{font-size:clamp(1.8rem,5vw,2.8rem);font-weight:800;margin:0 0 .6rem;line-height:1.15}
.lead{color:#DBE4FF;margin:0;max-width:64ch}
main.cont{padding-top:2.2rem;padding-bottom:3.5rem}
.guia{background:#fff;border-left:4px solid var(--gold);border-radius:0 12px 12px 0;padding:1.1rem 1.3rem;box-shadow:0 4px 20px rgba(0,0,0,.06);font-size:.94rem}
.guia h2{margin:0 0 .4rem;font-size:1.05rem;color:var(--navy)}.guia ul{margin:0;padding-left:1.1rem}.guia li{margin:.25rem 0}
code{background:#EEF2FF;border-radius:5px;padding:.1rem .35rem;font-size:.85em;overflow-wrap:anywhere}
section h2{font-size:1.25rem;font-weight:800;color:var(--primary);margin:2.4rem 0 .9rem}
.rejilla{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:1rem}
.cap{background:#fff;border-radius:16px;padding:1.2rem 1.3rem;box-shadow:0 4px 20px rgba(0,0,0,.08);display:flex;flex-direction:column;gap:.5rem}
.cap p{margin:0;font-size:.88rem;color:var(--tenue)}.cap .preg{color:#1E293B;font-weight:600;font-size:.94rem}
.cap .meta{font-size:.8rem;font-weight:700}
.cap-top{display:flex;align-items:center;gap:.7rem}
.numero{flex-shrink:0;width:2.2rem;height:2.2rem;border-radius:10px;background:linear-gradient(140deg,#3D008D,#BE185D);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.9rem}
.cap h3{margin:0;font-size:1.02rem;color:var(--navy);line-height:1.3}
.cap .acciones{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:auto;padding-top:.5rem}
.acc{font-size:.82rem;font-weight:700;color:var(--primary);text-decoration:none;border:1px solid #C9B8E6;border-radius:8px;padding:.4rem .7rem}
.acc:hover{background:#F3EEFB}.acc.fuerte{background:var(--primary);color:#fff;border-color:var(--primary)}.acc.fuerte:hover{background:#2C0068}
a:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.pendiente{background:#F1F5F9;box-shadow:none;border:1px dashed #94A3B8}
footer{background:#001A4D;color:#DBE4FF;padding:1.6rem 0;font-size:.85rem}footer p{margin:.2rem 0}footer a{color:#fff}
"""
pagina = f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Material de estudio de Estadística No Paramétrica, Universidad Santo Tomás: capítulos, diapositivas, cuadernos y talleres en R y Python.">
<title>Estadística No Paramétrica · Universidad Santo Tomás</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>{CSS}</style>
</head>
<body>
<header><div class="cont">
<p class="inst">Universidad Santo Tomás</p>
<h1>Estadística No Paramétrica</h1>
<p class="lead">Dieciséis capítulos en R y Python, de los rangos a la predicción conforme. Buena parte de los datos son nacimientos: de Colombia (DANE) y, cuando hace falta el peso exacto, de Estados Unidos (NCHS).</p>
</div></header>
<main class="cont">
<div class="guia"><h2>Cómo usar el material</h2><ul>
<li><strong>Empiece por el capítulo 1 y siga en orden:</strong> cada uno usa lo del anterior. La portada de cada capítulo dice qué leer la primera vez, qué puede esperar y cuánto tiempo toma. Su avance se guarda en este navegador.</li>
<li><strong>No tiene que instalar nada para empezar.</strong> Los botones «Colab» abren los programas del capítulo en el navegador, en R o en Python; piden una cuenta de Google.</li>
<li><strong>Primero solo, luego tutor.</strong> Intente cada ejercicio sin ayuda. Después puede pedirle a un asistente de IA que le explique o le pregunte, y comprobar lo que diga: al final de cada capítulo hay peticiones listas para copiar. En talleres y evaluaciones vale el nivel de uso de IA que diga cada uno; si no está escrito, pregunte antes.</li>
<li><strong>El curso termina con un proyecto en equipo.</strong> Lea {enlace("proyecto/guia.html", "la guía", "")} antes de la semana 8, cuando se entregan la pregunta y los datos. Si no sabe por dónde empezar, {enlace("proyecto/datos.html", "Consiga sus datos", "")} explica dónde buscarlos y cómo saber si los puede usar. {enlace("proyecto/plantilla.zip", "La plantilla de la carpeta", "", " download")} ya compila.</li>
<li><strong>Para los talleres sí se instala.</strong> Se descargan como documentos de Quarto. En R: <code>Rscript entorno/instalar.R</code>. En Python: <code>conda env create -f entorno/environment.yml</code>. Los del 11 al 15 usan una muestra que no es pública: el docente la entrega por el aula.</li>
</ul></div>
{"".join(cuerpo)}
</main>
<footer><div class="cont">
<p>Docente y diseño del material: Javier Mauricio Sierra.</p>
<p>Fuente de los datos de Colombia: Departamento Administrativo Nacional de Estadística: www.dane.gov.co. Origen y condiciones de todos los datos en {enlace("datos/MANIFIESTO.md", "el manifiesto", "")}.</p>
</div></footer>
</body>
</html>
"""
(RAIZ / "index.html").write_text(pagina, encoding="utf8")
print(f"index.html: {len(pagina) // 1000} KB, {total} h de clase y {propias} por su cuenta")
if faltan:
    print("enlaces que no existen:", *faltan, sep="\n  "); sys.exit(1)
