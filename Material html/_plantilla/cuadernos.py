#!/usr/bin/env python3
"""
Genera los cuadernos `.ipynb` de un capítulo, uno en R y otro en Python, para
abrirlos en Google Colab o en Jupyter sin instalar nada.

El código no se escribe aquí: sale de los `CodeTabs` del capítulo publicado, en
el orden en que aparecen, así que cuaderno y capítulo no pueden contradecirse.
Lo propio del cuaderno está en `Vault/Construcción/capNN/cuaderno.json`:

    {"control": {"bloque": "COD_X", "que": "qué cifra se compara"},
     "paquetes": {"python": ["scipy==1.18.1"], "r": ["boot"]},
     "retos": {"COD_X": "Cambie … y diga antes qué espera."},
     "omitir": ["COD_Y"]}

`omitir` es opcional: bloques que no son un programa (un `.qmd`, órdenes de git).
El cuaderno no los trae y dice en qué sección del capítulo leerlos.

`control` nombra un bloque sin azar: si su salida coincide con la del capítulo,
el entorno sirve. Los demás pueden diferir en cifras simuladas si las versiones
no son las mismas, y el cuaderno lo dice.

Uso:
    python3 _plantilla/cuadernos.py 03             # genera los dos
    python3 _plantilla/cuadernos.py 03 --probar    # y los ejecuta de principio a fin

Los programas que leen un agregado público lo descargan del repositorio. Los que
leen la muestra privada (`PRIVADOS`) no se ejecutan en el cuaderno: se muestran,
con la indicación de correrlos en el computador. Esa muestra no se sube a la red.

La prueba corre todas las celdas en un solo proceso, en orden, y compara cada
salida con la que declara el capítulo. Devuelve 1 si algo falla.
"""

import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import ejecutar_salidas as es

AQUI = Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
DESTINO = RAIZ / "cuadernos"
SITIO = "https://jotamao1985.github.io/Estadistica_No_Parametrica_Usta/Material%20html/"
CRUDO = "https://raw.githubusercontent.com/JotaMao1985/Estadistica_No_Parametrica_Usta/main/"
PRIVADOS = ("datos/muestra_nacimientos_eeuu.csv", "datos/privado/")
DATO = re.compile(r"datos/[\w./-]+")
NOMBRE = {"r": "R", "python": "Python"}
KERNEL = {"r": {"display_name": "R", "language": "R", "name": "ir"},
          "python": {"display_name": "Python 3", "language": "python", "name": "python3"}}

PIEZA = re.compile(
    r"const\s+(?P<comp>Seccion\w+|\w+Section)\s*=\s*\("
    r"|<CodeTabs\s+titulo=\"(?P<titulo>[^\"]*)\"\s+bloques=\{(?P<bloque>\w+)\}(?P<resto>.*?)/>", re.S)
LECCION = re.compile(r"title:\s*'([^']*)'[^\n]*component:\s*(\w+)")


def leer_capitulo(ruta):
    """(título, [(lección, título del bloque, nombre, nota)], {(nombre, lenguaje): código})."""
    texto = es.cuerpo(ruta.read_text(encoding="utf-8"))
    titulo = re.search(r"titulo:\s*'([^']*)'", texto).group(1)
    lecciones = {comp: t for t, comp in LECCION.findall(texto)}
    bloques, actual = [], None
    for m in PIEZA.finditer(texto):
        if m["comp"]:
            actual = lecciones.get(m["comp"], actual)
            continue
        nota = re.search(r'nota="([^"]*)"', m["resto"])
        bloques.append((actual, m["titulo"], m["bloque"], nota.group(1) if nota else ""))
    # El código escrito dentro de un ejercicio hereda el nombre de la última
    # constante: vale el primero, que es el de la constante misma.
    codigo = {}
    for n, l, c in es.bloques_de(texto):
        codigo.setdefault((n, l), c)
    return titulo, bloques, codigo


def celda(n, tipo, texto):
    c = {"cell_type": tipo, "id": f"celda-{n:02d}", "metadata": {}, "source": texto.splitlines(keepends=True)}
    if tipo == "code":
        c.update(execution_count=None, outputs=[])
    return c


def privado(codigo):
    return any(p in codigo for p in PRIVADOS)


def traer(lenguaje, archivos):
    """Descarga los agregados públicos que usan los programas del cuaderno."""
    lista = ", ".join(f'"{a}"' for a in archivos)
    if lenguaje == "r":
        return ("dir.create(\"datos\", showWarnings = FALSE)\n"
                f"for (f in c({lista})) {{\n"
                f"  if (!file.exists(f)) download.file(paste0(\"{CRUDO}\", f), f, quiet = TRUE)\n"
                "}")
    return ("from pathlib import Path\nfrom urllib.request import urlretrieve\n\n"
            "Path(\"datos\").mkdir(exist_ok=True)\n"
            f"for f in [{lista}]:\n"
            "    if not Path(f).exists():\n"
            f"        urlretrieve(\"{CRUDO}\" + f, f)")


def preparar(lenguaje, paquetes):
    if lenguaje == "r":
        lista = ", ".join(f'"{p}"' for p in paquetes)
        return (f"paquetes <- c({lista})\n"
                "faltan <- paquetes[!vapply(paquetes, requireNamespace, logical(1), quietly = TRUE)]\n"
                "if (length(faltan)) install.packages(faltan)\n"
                "cat(R.version.string, \"\\n\")\n"
                "for (p in paquetes) cat(p, as.character(packageVersion(p)), \"\\n\")")
    lista = ", ".join(f'"{p}"' for p in paquetes)
    return ("import subprocess, sys\n"
            "from importlib.metadata import version\n\n"
            f"for paquete in [{lista}]:\n"
            "    nombre, pedida = paquete.split(\"==\")\n"
            "    if version(nombre) != pedida:\n"
            "        r = subprocess.run([sys.executable, \"-m\", \"pip\", \"install\", \"-q\", paquete])\n"
            "        if r.returncode:\n"
            "            print(f\"No se pudo instalar {paquete}: se sigue con la versión que hay.\")\n"
            "    print(nombre, version(nombre))\n"
            "print(\"Python\", sys.version.split()[0])")


def armar(num, archivo, lenguaje, cfg, capitulo):
    """(cuaderno, [(nombre, código, salida esperada)])."""
    titulo, bloques, codigo = capitulo
    celdas, corridas = [], []

    def md(t):
        celdas.append(celda(len(celdas), "markdown", t))

    def programa(nombre):
        ej, sale = es.separar(codigo[(nombre, lenguaje)], es.PREFIJO_SALIDA[lenguaje])
        celdas.append(celda(len(celdas), "code", ej.strip("\n")))
        corridas.append((nombre, ej, sale))
        return "\n".join(sale)

    def plegado(resumen, salida):
        return f"<details><summary>{resumen}</summary>\n\n```text\n{salida}\n```\n\n</details>"

    # Un bloque que el capítulo muestra pero que solo existe en el otro lenguaje no va.
    fuera = cfg.get("omitir", [])
    utiles = [b for b in bloques if (b[2], lenguaje) in codigo and b[2] not in fuera]
    solo_alla = [f"«{b[1]}» ({b[0]})" for b in bloques if b[2] in fuera]
    corren = [codigo[(b[2], lenguaje)] for b in utiles if not privado(codigo[(b[2], lenguaje)])]
    archivos = sorted({a for c in corren for a in DATO.findall(c)})
    faltan = len(utiles) - len(corren)
    md(f"# Capítulo {num} · {titulo}\n\n"
       f"**Estadística No Paramétrica · Universidad Santo Tomás · Cuaderno en {NOMBRE[lenguaje]}**\n\n"
       f"Trae los programas del [capítulo {int(num)}]({SITIO}{archivo}), listos para ejecutar y modificar. "
       "Las explicaciones están allá.\n\n"
       "**Cómo usarlo**\n\n"
       "1. En Colab, guarde su copia: *Archivo → Guardar una copia en Drive*.\n"
       "2. Ejecute las celdas en orden, con Mayús + Intro.\n"
       "3. Antes de cada una, escriba qué espera ver. Después compare con la salida del capítulo, que está plegada debajo.\n"
       "4. Resuelva los retos sin ayuda. Si usa un asistente después, compruebe lo que diga ejecutándolo aquí.\n\n"
       "No cargue datos personales en un servicio externo."
       + (f"\n\n**{faltan} de los {len(utiles)} programas usan la muestra del curso**, que no está en internet y no se "
          "sube a este servicio. Aquí se muestran para leerlos; se ejecutan en su computador, con el archivo que "
          "entrega el docente en la carpeta `datos/`." if faltan else "")
       + (f"\n\n**Solo en el capítulo**, porque no se ejecutan en un cuaderno: {'; '.join(solo_alla)}." if solo_alla else ""))
    md("## Preparar el cuaderno\n\nInstala lo que falte y muestra las versiones.")
    celdas.append(celda(len(celdas), "code", preparar(lenguaje, cfg["paquetes"][lenguaje])))
    if archivos:
        md("Los datos de este cuaderno son conteos publicados con el curso. La celda siguiente los descarga.")
        celdas.append(celda(len(celdas), "code", traer(lenguaje, archivos)))
    md(f"### Cifra de control\n\nEste programa no usa azar. {cfg['control']['que']} "
       "Si obtiene lo mismo, su cuaderno está listo.")
    md(plegado("Lo que debe salir", programa(cfg["control"]["bloque"])))
    md("**Sobre las demás cifras.** Donde hay sorteo, sus números pueden diferir un poco de los del capítulo "
       "si la versión del programa es otra. Lo que debe conservarse es la conclusión.")

    seccion = None
    for leccion, tit, nombre, nota in utiles:
        if leccion != seccion:
            md(f"## {leccion}")
            seccion = leccion
        if nombre == cfg["control"]["bloque"]:
            md(f"### {tit}\n\nEs el programa de la cifra de control: ya lo ejecutó arriba.")
        elif privado(codigo[(nombre, lenguaje)]):
            ej, sale = es.separar(codigo[(nombre, lenguaje)], es.PREFIJO_SALIDA[lenguaje])
            md(f"### {tit} · en su computador\n\n{nota}\n\nUsa la muestra del curso: cópielo y ejecútelo en su computador.\n\n"
               f"```{lenguaje}\n{ej.strip()}\n```\n\n" + plegado("Salida del capítulo", "\n".join(sale)))
        else:
            md(f"### {tit}\n\n{nota}\n\n**¿Qué espera ver?** Escríbalo antes de ejecutar.")
            md(plegado("Salida del capítulo", programa(nombre)))
        if nombre in cfg.get("retos", {}):
            md(f"**Reto.** {cfg['retos'][nombre]}")
            if privado(codigo[(nombre, lenguaje)]):
                continue
            celdas.append(celda(len(celdas), "code", "# Escriba aquí su versión\n"))
    nb = {"cells": celdas, "metadata": {"kernelspec": KERNEL[lenguaje],
                                        "language_info": {"name": KERNEL[lenguaje]["language"]}},
          "nbformat": 4, "nbformat_minor": 5}
    return nb, corridas


def probar(nb, corridas, lenguaje):
    """Corre todas las celdas de código en un solo proceso, como el estudiante."""
    marca = "@@celda@@"
    dice = {"python": f'print("{marca}")', "r": f'cat("{marca}\\n")'}[lenguaje]
    partes = ["".join(c["source"]) for c in nb["cells"] if c["cell_type"] == "code"]
    orden, sufijo = es.EJECUTABLES[lenguaje]
    with tempfile.TemporaryDirectory() as tmp:
        f = Path(tmp) / f"cuaderno{sufijo}"
        f.write_text(f"\n{dice}\n".join(partes) + "\n", encoding="utf-8")
        p = subprocess.run(orden() + [str(f)], capture_output=True, text=True, cwd=RAIZ, timeout=600)
    if p.returncode:
        return ["se detuvo: " + (p.stderr.strip().splitlines() or ["sin mensaje"])[-1]]
    trozos = [[l.rstrip() for l in t.strip("\n").splitlines()] for t in p.stdout.split(marca)]
    mudas = ("# Escriba aquí", "from pathlib", "dir.create")      # retos y descarga: no se comparan
    trozos = [t for t, c in zip(trozos, partes) if not c.startswith(mudas)][1:]
    if len(trozos) != len(corridas):
        return [f"se esperaban {len(corridas)} salidas y hubo {len(trozos)}"]
    return [f"{n}: la salida no coincide con la del capítulo"
            for (n, _, sale), t in zip(corridas, trozos) if [s.rstrip() for s in sale] != t]


def main():
    nums = [a for a in sys.argv[1:] if not a.startswith("--")]
    if not nums:
        print(__doc__)
        return 1
    DESTINO.mkdir(exist_ok=True)
    fallas = 0
    for num in nums:
        ruta = next((AQUI.parent).glob(f"{num}_ENP_*.html"))
        cfg = json.loads((RAIZ / "Vault/Construcción" / f"cap{num}" / "cuaderno.json").read_text(encoding="utf-8"))
        capitulo = leer_capitulo(ruta)
        nombres = {b[2] for b in capitulo[1]}
        ajenos = [n for n in [cfg["control"]["bloque"], *cfg.get("retos", {}), *cfg.get("omitir", [])] if n not in nombres]
        if any(privado(capitulo[2].get((cfg["control"]["bloque"], l), "")) for l in NOMBRE):
            print(f"✗ {num}: el bloque de control lee la muestra privada")
            fallas += 1
            continue
        if ajenos:
            print(f"✗ {num}: cuaderno.json nombra bloques que el capítulo no muestra: {', '.join(ajenos)}")
            fallas += 1
            continue
        for lenguaje in ("r", "python"):
            nb, corridas = armar(num, ruta.name, lenguaje, cfg, capitulo)
            sale = DESTINO / f"ENP-{num}-{lenguaje}.ipynb"
            sale.write_text(json.dumps(nb, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
            malas = probar(nb, corridas, lenguaje) if "--probar" in sys.argv else []
            fallas += len(malas)
            estado = "✗" if malas else "✓"
            print(f"{estado} {sale.name}: {len(corridas)} programas" +
                  (" ejecutados en orden" if "--probar" in sys.argv else "") +
                  "".join(f"\n    {m}" for m in malas))
    return 1 if fallas else 0


if __name__ == "__main__":
    sys.exit(main())
