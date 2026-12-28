#!/usr/bin/env python3
"""Tablas y muestras de los capítulos 10 a 15, desde el archivo público de natalidad 2024 de NCHS (EE. UU.).

Base: residentes, parto de un solo bebé y todas las variables conocidas.
Uso: python3 datos/preparar_unidades_4_5.py   (lee 2,2 GB dentro del zip: tarda minutos)
"""
import zipfile
from pathlib import Path

import numpy as np
import pandas as pd

AQUI = Path(__file__).resolve().parent
COL = {"restatus": "res", "dplural": "plu", "dbwt": "peso", "oegest_comb": "semanas", "mager": "edad_madre", "sex": "sexo",
       "cig_rec": "fuma", "bmi": "imc", "rf_ghype": "hipertension", "priorlive": "previos"}
with zipfile.ZipFile(AQUI / "privado" / "natality2024us.zip").open("natality2024us.csv") as f:
    d = pd.concat(k[list(COL)] for k in pd.read_csv(f, usecols=list(COL), chunksize=300_000)).rename(columns=COL)
print("registros:", len(d))
d = d[(d.res != 4) & (d.plu == 1)]; print("residentes, un solo bebé:", len(d))
peso = d[d.peso.between(500, 6000)]
print("con peso entre 500 y 6000 g:", len(peso), "| sin dato:", int((d.peso == 9999).sum()),
      "| fuera:", int(((d.peso < 500) | ((d.peso > 6000) & (d.peso != 9999))).sum()))
t = peso.peso.astype(int).value_counts().sort_index()
t.rename_axis("peso").reset_index(name="casos").to_csv(AQUI / "peso_eeuu_2024.csv", index=False)

b = d[d.peso.between(500, 6000) & d.semanas.between(24, 42) & d.sexo.isin(["M", "F"]) & d.fuma.isin(["Y", "N"])
      & d.imc.between(13, 69.9) & d.hipertension.isin(["Y", "N"]) & (d.previos < 99)].copy()
print("base de modelado:", len(b))
b["sexo"] = b.sexo.map({"M": "niño", "F": "niña"}); b["fuma"] = b.fuma.map({"Y": "sí", "N": "no"})
b["hipertension"] = b.hipertension.map({"Y": "sí", "N": "no"}); b["primero"] = np.where(b.previos == 0, "sí", "no")
b["imc"] = b.imc.round(1)
for c in ("peso", "semanas", "edad_madre"): b[c] = b[c].astype(int)

g = b.groupby(["semanas", "sexo", "fuma"]).peso
r = pd.DataFrame({"casos": g.size(), "media": g.mean().round(1), "p10": g.quantile(.1).round(0), "p50": g.quantile(.5).round(0), "p90": g.quantile(.9).round(0)})
r[r.casos >= 100].reset_index().to_csv(AQUI / "peso_semanas_eeuu_2024.csv", index=False)

# Un solo sorteo sin reemplazo, partido después: las partes no comparten registros.
s = b.sample(n=6500, random_state=2027)[["peso", "semanas", "edad_madre", "sexo", "fuma", "imc", "hipertension", "primero"]]
s.insert(0, "parte", np.repeat(["densidad", "ajuste", "entrena", "prueba", "calibra"], [300, 200, 2000, 2000, 2000]))
s.to_csv(AQUI / "muestra_nacimientos_eeuu.csv", index=False)
print(s.groupby("parte").agg(n=("peso", "size"), media=("peso", "mean"), de=("peso", "std"), pret=("semanas", lambda x: (x < 37).mean()), fuma=("fuma", lambda x: (x == "sí").mean())))
