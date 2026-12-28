#!/usr/bin/env python3
"""Tablas agregadas de los capítulos 7, 8 y 9, desde el microdato privado del DANE.

Escribe solo conteos. Las muestras se sortean de las TABLAS, no de los registros.
En las tablas por departamento quedan fuera los que tienen alguna casilla con menos de 100 nacidos.
Uso: python3 datos/preparar_unidad_3.py
"""
import csv
import random
from collections import Counter
from pathlib import Path

AQUI = Path(__file__).resolve().parent
ORIGEN = AQUI / "privado" / "dane" / "BD-EEVV-Nacimientos-2024.csv"
REG = {"1": "contributivo", "2": "subsidiado", "5": "no asegurado"}
EDU = {**dict.fromkeys(("13", "01", "02"), "1 primaria o menos"), "03": "2 secundaria",
       **dict.fromkeys(("04", "05", "06"), "3 media"), **dict.fromkeys(("07", "08"), "4 técnica o tecnológica"),
       **dict.fromkeys(("09", "10", "11", "12"), "5 profesional o más")}
DEP = {"05": "Antioquia", "08": "Atlántico", "11": "Bogotá", "13": "Bolívar", "15": "Boyacá", "17": "Caldas", "18": "Caquetá",
       "19": "Cauca", "20": "Cesar", "23": "Córdoba", "25": "Cundinamarca", "27": "Chocó", "41": "Huila", "44": "La Guajira",
       "47": "Magdalena", "50": "Meta", "52": "Nariño", "54": "Norte de Santander", "63": "Quindío", "66": "Risaralda",
       "68": "Santander", "70": "Sucre", "73": "Tolima", "76": "Valle del Cauca", "81": "Arauca", "85": "Casanare",
       "86": "Putumayo", "88": "San Andrés", "91": "Amazonas", "94": "Guainía", "95": "Guaviare", "97": "Vaupés", "99": "Vichada"}
cons_reg, apgar_reg, cons_edu, parto, control, cons_dep = (Counter() for _ in range(6))

with ORIGEN.open(encoding="latin-1", newline="") as f:
    for r in csv.DictReader(f):
        g, e = REG.get(r["SEG_SOCIAL"]), EDU.get(r["NIV_EDUM"].zfill(2))
        d = DEP.get(r["CODPTORE"].zfill(2)) if r["CODPRES"] == "170" else None
        n, a = int(r["NUMCONSUL"]), int(r["APGAR1"])
        n = None if n == 99 else n
        if g and n is not None: cons_reg[g, n] += 1
        if g and a != 99: apgar_reg[g, a] += 1
        if e and n is not None: cons_edu[e, min(n, 15)] += 1
        if d and g and r["TIPO_PARTO"] in ("1", "2"): parto[d, g, r["TIPO_PARTO"] == "2"] += 1
        if d and e and n is not None: control[d, e, n >= 8] += 1
        if d and n is not None: cons_dep[d, min(n, 12)] += 1


def escribir(nombre, cab, filas):
    with (AQUI / nombre).open("w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\n"); w.writerow(cab); w.writerows(filas)


def sortear(conteo, k, semilla=2027):
    clave = sorted(conteo)
    return Counter(random.Random(semilla).sample(clave, counts=[conteo[c] for c in clave], k=k))


def de(conteo, g): return Counter({c[1]: n for c, n in conteo.items() if c[0] == g})
def filas(c): return [[*k, c[k]] for k in sorted(c)]
# Una semilla por grupo: con la misma, los sorteos quedarían ligados y no serían muestras independientes.
def muestra(c, grupos, k): return [[g, v, m] for i, g in enumerate(grupos) for v, m in sorted(sortear(de(c, g), k, 2027 + i).items())]


escribir("consultas_regimen3_2024.csv", ["regimen", "consultas", "casos"], filas(cons_reg))
escribir("apgar_regimen3_2024.csv", ["regimen", "apgar1", "casos"], filas(apgar_reg))
escribir("consultas_educacion_2024.csv", ["educacion", "consultas", "casos"], filas(cons_edu))
escribir("muestra_consultas_regimen3.csv", ["regimen", "consultas", "casos"], muestra(cons_reg, REG.values(), 40))
escribir("muestra_consultas_educacion.csv", ["educacion", "consultas", "casos"], muestra(cons_edu, sorted(set(EDU.values())), 25))

for nombre, tabla, niveles, cab in (
        ("cesareas_departamento_regimen_2024.csv", parto, list(REG.values()), ["departamento", "regimen", "nacidos", "cesareas"]),
        ("controles_departamento_educacion_2024.csv", control, sorted(set(EDU.values())), ["departamento", "educacion", "nacidos", "ocho_o_mas"])):
    fil, fuera = [], []
    for d in sorted(DEP.values()):
        t = [(v, tabla[d, v, False] + tabla[d, v, True], tabla[d, v, True]) for v in niveles]
        (fuera.append(d) if min(x[1] for x in t) < 100 else fil.extend([d, *x] for x in t))
    escribir(nombre, cab, fil); print(nombre, len(fil) // len(niveles), "departamentos; fuera:", ", ".join(fuera))

total = Counter()
for (d, _), c in cons_dep.items(): total[d] += c
grandes = sorted(d for d in total if total[d] >= 3000)
print("consultas:", len(grandes), "departamentos; fuera:", sorted(set(total) - set(grandes)))
escribir("consultas_departamento_2024.csv", ["departamento", "consultas", "casos"], filas(Counter({k: v for k, v in cons_dep.items() if k[0] in grandes})))
escribir("muestra_consultas_departamento.csv", ["departamento", "consultas", "casos"],
         muestra(cons_dep, grandes, 40))
