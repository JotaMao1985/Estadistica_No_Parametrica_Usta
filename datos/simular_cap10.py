#!/usr/bin/env python3
"""Los 300 nacimientos SIMULADOS del capítulo 10. Semilla 2027. Desde la raíz del curso.

El peso se sortea de los conteos publicados (peso_eeuu_2024.csv). La semana se sortea después,
con probabilidad proporcional a los nacidos de cada casilla (semana, sexo, tabaco) por una normal
de dos mitades que respeta los percentiles 10, 50 y 90 de esa casilla (peso_semanas_eeuu_2024.csv).
Ninguna fila corresponde a una persona: solo se usan tablas resumidas.
"""
from pathlib import Path

import numpy as np
import pandas as pd
from scipy.stats import norm

D = Path(__file__).resolve().parent
rng = np.random.default_rng(2027)
reg = pd.read_csv(D / "peso_eeuu_2024.csv")
peso = np.sort(rng.choice(reg.peso.to_numpy(), 300, p=(reg.casos / reg.casos.sum()).to_numpy()))
t = pd.read_csv(D / "peso_semanas_eeuu_2024.csv")
z = norm.ppf(0.9)
abajo, arriba = (t.p50 - t.p10).to_numpy() / z, (t.p90 - t.p50).to_numpy() / z
semanas = []
for g in peso:
    de = np.where(g < t.p50, abajo, arriba)
    # cada mitad con la mitad de la probabilidad
    w = t.casos.to_numpy() * norm.pdf((g - t.p50.to_numpy()) / de) / de
    semanas.append(int(t.semanas.to_numpy()[rng.choice(len(t), p=w / w.sum())]))
pd.DataFrame({"semanas": semanas, "peso": peso}).to_csv(D / "simulados_cap10.csv", index=False)
