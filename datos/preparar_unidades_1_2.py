#!/usr/bin/env python3
"""Tablas agregadas de los capítulos 1, 2, 3, 4 y 6, desde el microdato privado del DANE.

Escribe solo conteos. Las muestras se sortean de las TABLAS, no de los registros.
Uso: python3 datos/preparar_unidades_1_2.py
"""
import csv
import random
from collections import Counter
from pathlib import Path

AQUI = Path(__file__).resolve().parent
ORIGEN = AQUI / "privado" / "dane" / "BD-EEVV-Nacimientos-2024.csv"
REG = {"1": "contributivo", "2": "subsidiado"}
sexo, consultas, apgar, padre, parto = (Counter() for _ in range(5))

with ORIGEN.open(encoding="latin-1", newline="") as f:
    for r in csv.DictReader(f):
        g, s = REG.get(r["SEG_SOCIAL"]), r["SEXO"]
        if s in "12": sexo[{"1": "masculino", "2": "femenino"}[s]] += 1
        a1, a5 = int(r["APGAR1"]), int(r["APGAR2"])
        if a1 != 99 and a5 != 99: apgar[a1, a5] += 1
        if not g: continue
        if r["NUMCONSUL"] != "99": consultas[g, int(r["NUMCONSUL"])] += 1
        # Las edades extremas se agrupan: son pocos casos.
        e = int(r["EDAD_PADRE"])
        if e != 999: padre[g, min(max(e, 15), 65)] += 1
        p = {"1": "espontaneo", "2": "cesarea"}.get(r["TIPO_PARTO"])
        if p: parto[g, p] += 1


def escribir(nombre, cab, filas):
    with (AQUI / nombre).open("w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\n"); w.writerow(cab); w.writerows(filas)


def sortear(conteo, k, semilla):
    clave = sorted(conteo)
    return Counter(random.Random(semilla).sample(clave, counts=[conteo[c] for c in clave], k=k))


# Una semilla por grupo: con la misma, los sorteos de los dos grupos quedarían ligados y no serían
# muestras independientes. El subsidiado usa 2027 y el contributivo, 2028.
SEM = {"subsidiado": 2027, "contributivo": 2028}


def de(conteo, g): return Counter({c[1]: n for c, n in conteo.items() if c[0] == g})


filas = lambda c: [[*k, c[k]] if isinstance(k, tuple) else [k, c[k]] for k in sorted(c)]
escribir("sexo_2024.csv", ["sexo", "casos"], filas(sexo))
escribir("consultas_regimen_2024.csv", ["regimen", "consultas", "casos"], filas(consultas))
escribir("apgar_1_5_2024.csv", ["apgar1", "apgar5", "casos"], filas(apgar))
escribir("edad_padre_regimen_2024.csv", ["regimen", "edad", "casos"], filas(padre))
escribir("parto_regimen_2024.csv", ["regimen", "parto", "casos"], filas(parto))
escribir("muestra_apgar_1_5.csv", ["apgar1", "apgar5", "casos"], filas(sortear(apgar, 100, 2027)))
# Pocos casos a propósito: aquí Fisher y ji-cuadrado no dan lo mismo.
escribir("muestra_parto_regimen.csv", ["regimen", "parto", "casos"],
         [[g, v, c] for g in REG.values() for v, c in sorted(sortear(de(parto, g), 25, SEM[g]).items())])
for nombre, tabla, col, n in (("muestra_consultas_regimen.csv", consultas, "consultas", 60),
                              ("muestra_edad_padre_regimen.csv", padre, "edad", 60)):
    escribir(nombre, ["regimen", col, "casos"],
             [[g, v, c] for g in REG.values() for v, c in sorted(sortear(de(tabla, g), n, SEM[g]).items())])
