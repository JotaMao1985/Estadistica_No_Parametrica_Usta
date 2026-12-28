#!/usr/bin/env python3
"""Tablas agregadas del capítulo 5, a partir del microdato privado del DANE.

Escribe en datos/ solo conteos; el microdato no sale de datos/privado/.
Uso: python3 datos/preparar_cap05.py
"""
import csv
import random
from collections import Counter
from pathlib import Path

AQUI = Path(__file__).resolve().parent
ORIGEN = AQUI / "privado" / "dane" / "BD-EEVV-Nacimientos-2024.csv"
SEMILLA, N = 2027, 150

gest, parto, faltan = Counter(), Counter(), Counter()
with ORIGEN.open(encoding="latin-1", newline="") as f:
    for r in csv.DictReader(f):
        a, sem, tp = r["APGAR1"], r["T_GES_AGRU_CIE"], r["TIPO_PARTO"]
        g = {"3": "pretermino", "4": "termino"}.get(sem)
        p = {"1": "espontaneo", "2": "cesarea"}.get(tp)
        comparable = sem == "4" and r["MUL_PARTO"] == "1" and r["SIT_PARTO"] == "1"
        if a == "99":
            if g: faltan["gestacion", g] += 1
            if p and comparable: faltan["parto", p] += 1
            continue
        if g: gest[g, int(a)] += 1
        if p and comparable: parto[p, int(a)] += 1


def escribir(nombre, columna, conteo, grupos):
    with (AQUI / nombre).open("w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\n")
        w.writerow([columna, "apgar1", "casos"])
        for g in grupos:
            for a in range(1, 11):
                w.writerow([g, a, conteo[g, a]])


escribir("apgar_gestacion_2024.csv", "gestacion", gest, ["pretermino", "termino"])
escribir("apgar_parto_2024.csv", "parto", parto, ["espontaneo", "cesarea"])

# La muestra se sortea de la TABLA, no de los registros: no lleva a ninguna persona.
rng, muestra = random.Random(SEMILLA), Counter()
for g in ("pretermino", "termino"):
    for a in rng.sample(range(1, 11), counts=[gest[g, a] for a in range(1, 11)], k=N):
        muestra[g, a] += 1
escribir("muestra_apgar_gestacion.csv", "gestacion", muestra, ["pretermino", "termino"])
print("sin Apgar:", dict(faltan))
