#!/usr/bin/env python3
"""Genera `proyecto/guia.html` y `proyecto/datos.html` desde sus `.md` y `proyecto/plantilla.zip` desde `plantilla/`.

    python3 "Material html/_plantilla/proyecto.py"
"""
import re, subprocess, zipfile
from pathlib import Path

P = Path(__file__).resolve().parents[2] / "proyecto"
QUARTO = "/Applications/RStudio.app/Contents/Resources/app/quarto/bin/quarto"
CSS = """:root{--p:#3D008D;--n:#001A4D}*{box-sizing:border-box}
body{margin:0;font-family:'Montserrat','Helvetica Neue',Helvetica,Arial,sans-serif;background:#F8FAFC;color:#1E293B;line-height:1.65}
header{background:linear-gradient(180deg,#001A4D,#002868);color:#fff;padding:2.2rem 1.25rem}
header div,main{max-width:860px;margin:0 auto}header p{margin:0;font-size:.85rem}header a{color:#FDB913}
h1{font-size:clamp(1.6rem,5vw,2.3rem);line-height:1.2;margin:.4rem 0 0}main{padding:1.5rem 1.25rem 3rem}
h2{color:var(--p);font-size:1.25rem;margin:2rem 0 .6rem}a{color:var(--p)}
.tabla{overflow-x:auto}table{border-collapse:collapse;width:100%;font-size:.9rem;background:#fff;margin:1rem 0}
th{background:var(--n);color:#fff;text-align:left}th,td{padding:.55rem .7rem;border:1px solid #E2E8F0;vertical-align:top}
code{background:#EEF2FF;border-radius:5px;padding:.1rem .35rem;font-size:.85em;overflow-wrap:anywhere}
th code{color:var(--n)}pre{background:#0F172A;color:#E2E8F0;padding:.9rem 1rem;border-radius:10px;overflow-x:auto;font-size:.85rem;line-height:1.5}
pre code{background:none;color:inherit;padding:0;font-size:1em;overflow-wrap:normal}h3{font-size:1.05rem;margin:1.5rem 0 .4rem}
.task-list{list-style:none;padding-left:.2rem}.task-list input{margin-right:.5rem}
@media print{pre{white-space:pre-wrap}header{color:#000;background:none}}"""
CAPITULO_16 = '<a href="../Material%20html/16_ENP_Informe_reproducible_y_defensa.html">Capítulo 16</a>'
PAGINAS = {"guia": ("Proyecto y defensa", f'<a href="datos.html">Consiga sus datos</a> · {CAPITULO_16}'),
           "datos": ("Consiga sus datos", f'<a href="guia.html">Guía del proyecto</a> · {CAPITULO_16}')}
for nombre, (titulo, enlaces) in PAGINAS.items():
    cuerpo = subprocess.run([QUARTO, "pandoc", "-f", "markdown", "-t", "html", "--no-highlight", str(P / f"{nombre}.md")],
                            check=True, capture_output=True, text=True).stdout
    cuerpo = re.sub(r"<colgroup>.*?</colgroup>", "", cuerpo, flags=re.S)
    cuerpo = cuerpo.replace("<table", '<div class="tabla" tabindex="0"><table').replace("</table>", "</table></div>")
    cuerpo = cuerpo.replace("<pre", '<pre tabindex="0"')
    (P / f"{nombre}.html").write_text(f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{titulo} · Estadística No Paramétrica</title><style>{CSS}</style></head>
<body><header><div><p><a href="../index.html">Portal del curso</a> · {enlaces}</p>
<h1>{titulo}</h1></div></header><main>
{cuerpo}</main></body></html>
""", encoding="utf8")
with zipfile.ZipFile(P / "plantilla.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted((P / "plantilla").rglob("*")):
        if f.is_file() and f.name != ".DS_Store" and f.suffix != ".html" and "privado" not in f.parts:
            z.writestr(zipfile.ZipInfo(str(Path("proyecto") / f.relative_to(P / "plantilla")), (2027, 1, 1, 0, 0, 0)), f.read_bytes(), zipfile.ZIP_DEFLATED)
    print("guia.html, datos.html y plantilla.zip con", len(z.namelist()), "archivos")
