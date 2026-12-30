---
modulo: ../../15_ENP_Prediccion_conforme.html
salida: ../15_ENP_Prediccion_conforme.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 225
---

<!--
  Capítulo 15 · Predicción conforme. Los 225 minutos que la portada marca «en clase»:
  secciones 1 (25 min), 2 (50), 3 (35), 4 (55), 5 (40) y 6 (20); quedan 15 para preguntas.
  Fuera: lo plegado (las librerías, los cuantiles, la simulación de hospitales, clasificación,
  jackknife+ y conformalInference) y el cuestionario.

  El arco:
  · La pregunta: pediatría quiere un rango de peso para cada nacimiento y la palabra
    «garantizado» al lado. ¿Qué se puede firmar?
  · Lo que hace falta: distinguir un caso de la media (1), el puesto (2), la conforme dividida (3),
    lo que no promete por grupo (4), qué la rompe (5) y cómo se escribe (6).
  · La respuesta: ŷ ± q, con al menos 90 %, en promedio y con casos intercambiables.
-->

## Pediatría pide un rango de peso que diga «garantizado». ¿Qué se puede firmar? {.gancho etiqueta="La pregunta de hoy"}

El modelo es el GAM del capítulo 13. En el capítulo 14, el percentil 10 no se pudo firmar.

???
Pedir a cada persona que escriba la frase que firmaría y guardarla: el cierre vuelve a ella. No corregir todavía. Transición: con qué datos se cuenta.

## Tres muestras de Estados Unidos, con tres papeles {.arriba fuente="National Center for Health Statistics (2025)"}

| Parte | Casos | Para qué |
|---|---:|---|
| Entrena | 2 000 | Ajustar el modelo |
| Calibra | 2 000 | Medir cuánto se equivoca |
| Prueba | 2 000 | Comprobar el resultado |

- Nacimientos de 2024; no son datos de Colombia
- El modelo usa las semanas al parto: no sirve en la semana 20
- «Prueba» ya se usó en los capítulos 13 y 14

???
La regla que sostiene todo: el modelo se ajusta y se elige sin mirar «calibra». El archivo se entrega por el aula y no se publica. Transición: la primera duda, por qué no basta la media.

# Un caso no es la media {seccion=sec1}

> Si el peso medio a las 39 semanas se conoce muy bien, ¿por qué no basta para hablar de este bebé?

## Una familia no pregunta por el promedio de miles {.arriba columnas=1:1}

### Intervalo de confianza
- Habla de la **media**
- Se estrecha al llegar más datos

|||

### Intervalo de predicción
- Habla de **un caso** por ver
- No se encoge a cero: los bebés difieren

> Cobertura: proporción de veces que el intervalo contiene lo que después se observa.

???
Caso conductor: una niña que nacerá en la semana 39. El registro da la media con error de pocos gramos, pero no es lo que se preguntó. Transición: la receta clásica.

## Cien veces más datos encogen un intervalo y no el otro {.arriba fuente="Datos ilustrativos: media 3 300 g, desviación 400 g, 90 %"}

| Nacimientos | Para la media | Para una niña más |
|---:|---|---|
| 100 | 3 234 a 3 366 g (±66) | 2 639 a 3 961 g (±661) |
| 10 000 | 3 293 a 3 307 g (±7) | 2 642 a 3 958 g (±658) |

A la familia le interesa la última columna.

???
La media es 3 300 ± 1,645 × 400/√n; un caso, 3 300 ± 1,645 × 400 × √(1 + 1/n). Hacer la cuenta con n = 100 en el tablero. Transición: la receta.

## La receta clásica suma la variación del caso nuevo

$$\bar y \pm t_{n-1}\, s\sqrt{1+1/n}$$

- El 1 dentro de la raíz: la variación del caso nuevo
- El \(1/n\): la duda sobre la media
- Con un modelo: \(\hat y \pm 1{,}645\,s\) para un 90 %
- Las dos recetas **ponen** la forma de la campana

???
Señalar cuál término desaparece al crecer n y cuál no. Transición: predigan qué pasa con millones de datos.

## De 2 000 a 2 millones de nacimientos, ¿qué le pasa a cada intervalo? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
El de la media se estrecha. El de un caso sigue ancho: la diferencia entre un bebé y otro sigue ahí.
:::

???
Un minuto de votación a mano alzada. Transición: ¿y si la forma no es una campana?

## Con tiempos de espera asimétricos, todos los fallos caen arriba {fuente="R, 20 000 repeticiones, semilla 2027"}

Exponencial de media 1; intervalo normal.

| Muestra y nivel | Cubre | Queda abajo | Queda arriba |
|---|---:|---:|---:|
| 20 casos, 90 % | 91,7 % | 0,0 % | 8,3 % |
| 200 casos, 90 % | 92,8 % | 0,0 % | 7,2 % |
| 20 casos, 99 % | 96,6 % | 0,0 % | 3,4 % |
| 200 casos, 99 % | 97,1 % | 0,0 % | 2,9 % |

???
Python da lo mismo salvo centésimas; los errores de simulación son de 0,04 puntos o menos. Al 90 % el total no delata nada. Al 99 % deja fuera cerca de tres veces lo anunciado. Con datos normales la misma receta sí cumple. Transición: el programa.

## El experimento en código: se conoce la verdad y se cuenta lo que queda fuera

```r Intervalo normal con datos exponenciales {resaltar=3-4}
y <- matrix(rexp(20000 * n), 20000)
m <- rowMeans(y); s <- sqrt(rowSums((y - m)^2) / (n - 1))
h <- qt(1 - (1 - co) / 2, n - 1) * s * sqrt(1 + 1 / n)
bajo <- pexp(m - h); sobre <- pexp(m + h, lower.tail = FALSE)
cub <- 1 - bajo - sobre
#> n=200 99%: cubre 97.12 | bajo 0.00 sobre 2.88
#> conforme 99%: k=199 cubre 99.00
```

???
Recortado: el bucle sobre n y el nivel está en la sección 1. La última línea es el método de hoy en el mismo mundo: cubre 99,00 sin saber que es exponencial. Arregla la cobertura total, no el reparto, porque su intervalo es simétrico. Transición: con los nacimientos.

## Con los nacimientos, el intervalo normal no falla: cubre 91,0 % {.dato cifra="91,0 %" fuente="Prueba, 2 000 casos; R"}

La ventaja de hoy no será una cifra mejor, sino una cobertura que se deduce de un supuesto más débil.

???
Decirlo de entrada evita vender el método. Transición: de dónde sale ese supuesto más débil.

# El puesto del caso nuevo {seccion=sec2}

> Con cuatro errores anotados y uno por llegar, ¿se puede decir algo exacto?

## Nueve errores anotados y un bebé que nace mañana {.arriba fuente="Datos ilustrativos"}

Errores absolutos, en gramos, ya ordenados:

**60 · 110 · 150 · 210 · 260 · 330 · 400 · 520 · 700**

- No se sabe qué distribución tienen
- Con nueve no hay cómo averiguarlo

> ¿Qué se puede decir, de forma exacta, sobre el error que falta?

???
Dejar la pregunta abierta y recoger apuestas. Transición: dos definiciones.

## Un puntaje dice qué tan mal predijo el modelo

::: definicion [Puntaje]
Aquí, el error absoluto |observado − predicho|. Los de los casos apartados son los de **calibración**.
:::

::: definicion [Intercambiables]
Los casos se pueden barajar sin que cambie su distribución conjunta: nada hace que el nuevo ocupe un lugar distinto.
:::

???
Es la idea del capítulo 2: todos los repartos igual de probables. Como el modelo se fijó sin mirar estos casos, se les aplica la misma regla: si los casos son intercambiables, sus puntajes también. Transición: antes de demostrar, enumerar.

## Nueve errores dejan diez huecos: el nuevo cae en uno {.arriba fuente="Datos ilustrativos"}

**1** · 60 · **2** · 110 · **3** · 150 · **4** · 210 · **5** · 260 · **6** · 330 · **7** · 400 · **8** · 520 · **9** · 700 · **10**

- Diez tarjetas: los nueve errores y el que falta
- «El de mañana» es solo el que quedó de último
- Si son intercambiables, cualquiera de las diez pudo ser la suya
- Cada puesto: probabilidad 1/10, con 10 = n + 1

???
Hacerlo con diez papeles en una bolsa. Se supone que no hay empates. Transición: elegir el umbral.

## Con q = 520 g, el octavo error, ¿qué probabilidad hay de cubrir al nuevo? {.pregunta etiqueta="Predecir" fuente="Datos ilustrativos"}

::: respuesta
Cubre si cae en los huecos 1 a 8: 8 de 10, 80 %.
:::

???
Cubierto: su peso queda entre la predicción menos 520 g y la predicción más 520 g. Transición: los otros umbrales.

## El umbral se escoge contando huecos {fuente="Datos ilustrativos"}

| Umbral q | Huecos que cubre | Probabilidad |
|---|---|---:|
| 7.º, 400 g | 1 a 7 | 70 % |
| 8.º, 520 g | 1 a 8 | 80 % |
| 9.º, 700 g | 1 a 9 | 90 % |
| Para 95 % haría falta un 10.º | no existe | sin límites |

> Se cuenta sobre diez. Para 75 %, 0,75 × 9 = 6,75 señala el 7.º, que solo cubre 7 de 10.

???
La probabilidad vale antes de ver los números, no para un q ya calculado: eso es la sección 5. Transición: comprobarlo con cinco.

## Puntajes 7, 12, 25, 30 y 41: si el nuevo es el 41 y k = 4, ¿queda cubierto? {.pregunta etiqueta="R1 · Traza" fuente="Datos ilustrativos"}

Los otros cuatro calibran; el umbral *q* es el que ocupa el puesto *k*.

::: respuesta
No. Los otros son 7, 12, 25 y 30: q = 30 y 41 lo supera.
:::

???
Pedir que completen los otros cuatro casos en el cuaderno. Transición: el programa los recorre.

## Cada puntaje hace una vez de caso nuevo {fuente="Datos ilustrativos"}

```r Las cinco posibilidades, igual de probables {resaltar=5-6}
puntajes <- c(7, 12, 25, 30, 41)
for (alfa in c(0.2, 0.4)) {
  k <- ceiling(5 * (1 - alfa))
  cubre <- 0
  for (i in 1:5) { q <- sort(puntajes[-i])[k]
    cubre <- cubre + (puntajes[i] <= q) }
  cat(k, cubre, "\n")
}
#> alfa 0.2: k = 4, cubre 4 de 5
#> alfa 0.4: k = 3, cubre 3 de 5
```

???
Recortado: el programa completo imprime cada caso; la salida resume. Python da lo mismo. Transición: no importa cuánto valgan los números.

## Con k = 4 se cubren 4 de 5; con k = 3, 3 de 5 {fuente="Datos ilustrativos"}

| Caso nuevo | q con k = 4 | ¿Cubre? | q con k = 3 | ¿Cubre? |
|---:|---:|---|---:|---|
| 7 | 41 | sí | 30 | sí |
| 12 | 41 | sí | 30 | sí |
| 25 | 41 | sí | 30 | sí |
| 30 | 41 | sí | 25 | no |
| 41 | 30 | no | 25 | no |

???
Es la salida completa del programa anterior. Cada fila es igual de probable. Transición: qué hay que mirar para saber quién falla.

## Solo falla el que queda por encima del puesto elegido {.idea}

No importa cuánto valgan los puntajes: solo importa su orden.

???
Es la frase que sostiene la demostración. Transición: ahora con cualquier n.

## El nuevo ocupa cualquiera de los n + 1 puestos con igual probabilidad

::: revelar
$$P(\text{puesto del nuevo}=j)=\frac{1}{n+1}$$
:::

::: revelar
$$s_{\text{nuevo}}\le s_{(k)} \iff \text{puesto del nuevo}\le k$$
:::

::: revelar
$$P\big(s_{\text{nuevo}}\le s_{(k)}\big)=\frac{k}{n+1}$$
:::

???
\(s_{(k)}\) es el k-ésimo menor de calibración; aquí s es un puntaje, no la desviación estándar. Se supone que no hay empates. La probabilidad es del procedimiento, antes de saber qué muestra y qué caso tocan. Transición: fijar el nivel.

## El puesto es el menor entero que no baja de (n + 1)(1 − α) {fuente="Lei et al. (2018), p. 10"}

$$\frac{k}{n+1}\ge 1-\alpha \iff k\ge (n+1)(1-\alpha)$$

::: revelar
$$k=\lceil (n+1)(1-\alpha)\rceil \qquad q=s_{(k)} \qquad \hat y \pm q$$
:::

> α es la proporción de fallos que se tolera; para 90 %, α = 0,10.

???
Los corchetes redondean hacia arriba. El intervalo contiene todos los pesos cuyo puntaje no pasa de q. Transición: qué no se pidió.

## Ni normalidad ni buen modelo: la garantía pide casos intercambiables {fuente="Romano et al. (2019), pp. 2 y 4"}

- Con casos intercambiables, cubre al menos 1 − α, en promedio
- Un modelo malo da errores grandes y un *q* grande
- Cubre igual y sirve menos
- La utilidad la deciden el puntaje y el modelo

???
El teorema se enunció con casos independientes y de la misma distribución (Lei y otros) y basta la intercambiabilidad (Romano y otros). Transición: otra traza.

## Puntajes 4, 9, 15, 22, 31 y 50, con α = 0,35: ¿k? ¿q si el nuevo es 31? {.pregunta etiqueta="R1 · Traza" fuente="Datos ilustrativos"}

::: respuesta
k = ⌈6 × 0,65⌉ = ⌈3,9⌉ = 4. Sin el 31 quedan 4, 9, 15, 22 y 50: q = 22, y el 31 queda fuera.
:::

???
Que completen los seis casos: q vale 31 para los cuatro primeros y 22 para 31 y 50; quedan cubiertos cuatro de seis. Transición: ¿y si el puesto no existe?

## Con pocos casos, el puesto puede no existir {fuente="Foygel Barber et al. (2021), p. 6"}

Si *k* > *n*, el umbral es infinito y el intervalo es toda la recta.

| Nivel | Con un caso menos | Mínimo |
|---|---|---|
| 80 % | n = 3: puesto 4 de 3 | n = 4 |
| 90 % | n = 8: puesto 9 de 8 | n = 9 |
| 95 % | n = 18: puesto 19 de 18 | n = 19 |

???
Es la respuesta honrada: con tan pocos casos no se puede prometer ese nivel con un rango finito. La condición equivale a n ≥ (1 − α)/α. Transición: qué pasa si hay puntajes repetidos.

## Con empates cubre al menos 1 − α en promedio, quizá mucho más {fuente="Romano et al. (2019), p. 6"}

- Vale con casos intercambiables
- En el extremo, todos los puntajes iguales, se cubre el 100 %
- Sin empates hay además un techo

$$\text{cobertura}\le 1-\alpha+\frac{1}{n+1}$$

???
Con 2 000 puntajes el techo está a menos de una décima del nivel. Transición: ejercicio con n pequeño.

## Con 29 puntajes sin empates: ¿qué puesto para 95 %? ¿Y para 99 %? {.pregunta etiqueta="R7 · Interpretar"}

::: respuesta
95 %: k = ⌈28,5⌉ = 29, el mayor; con casos intercambiables cubre en promedio 29/30 = 96,7 %, al menos lo pedido. 99 %: k = 30 no existe; el intervalo es infinito.
:::

???
Preguntar cuántos casos harían falta para 99 %: al menos 99. Transición: de la cuenta al modelo.

# Conforme dividida {seccion=sec3}

> ¿Qué intervalo le corresponde a cada bebé con el modelo que ya se tiene?

## El servicio no quiere cambiar de modelo {.arriba}

- El GAM del capítulo 13 ya se entiende y se discutió
- Quiere ponerle a cada predicción un rango que acierte 9 de cada 10 veces
- Dispone de 2 000 nacimientos que el modelo nunca vio

???
Recordar que el GAM ya se discutió con un médico. Transición: que ordenen ellos el procedimiento.

## Ordene: ¿qué va primero? {.pregunta etiqueta="R5 · Secuencia"}

- A. Sumar y restar el umbral a la predicción
- B. Ajustar el modelo con los casos de ajuste
- C. Tomar el puntaje del puesto ⌈(n + 1)(1 − α)⌉
- D. Separar al azar ajuste y calibración
- E. Calcular el error absoluto en calibración

::: respuesta
D, B, E, C, A.
:::

???
Un minuto en parejas. Transición: el diagrama.

## La conforme dividida ajusta el modelo una sola vez {fuente="Lei et al. (2018), p. 10"}

::: flujo {.paso}
1. **Separar** — ajuste y calibración, al azar
2. **Ajustar** — solo con «entrena»
3. **Puntuar** — error absoluto en «calibra»
4. **Ordenar** — y tomar el puesto k
5. **Entregar** — predicción ± q
:::

???
«Dividida» porque aparta unos casos para calibrar. Vale con cualquier modelo. Transición: los mismos pasos, dibujados.

## El umbral es uno de los errores de calibración, ya ordenados {fuente="Datos ilustrativos: dieciocho casos inventados, nivel 80 %"}

![](../recursos/cap15/anim-conforme.svg){alto=455}

???
Seis clics: separar, ajustar la recta solo con los círculos, medir el error de cada rombo, ordenar los errores, tomar el puesto ⌈(9 + 1) × 0,8⌉ = 8 y formar el intervalo. Antes del quinto clic, preguntar qué puesto toca. Los segmentos no cambian de tamaño al ordenarse. Transición: en código.

## A mano son cinco líneas

```r El GAM con intervalo del 90 % {resaltar=2-4}
m <- gam(f, data = e, method = "REML")   # solo «entrena»
r <- abs(k$peso - predict(m, k))         # solo «calibra»
i <- ceiling((length(r) + 1) * 9 / 10)
q <- sort(r)[i]
dentro <- abs(p$peso - predict(m, p)) <= q
#> n = 2000, puesto 1801, q = 671.6 g
#> en «prueba» cubre 1822 de 2000 (91.1 %), ancho 1343 g
```

???
`f` es la fórmula del GAM del capítulo 13. Recortado: la carga de datos está en la sección 3. Ejecutarlo en vivo. Transición: con librería.

## La librería repite la misma cuenta

```r Con probably, sobre un workflow de tidymodels {resaltar=2}
conforme <- int_conformal_split(wf, k)
iv <- predict(conforme, p, level = 0.9)   # por defecto, 0,95
#> probably: semiancho 671.6 g, cubre 91.1 %
```

```python Con MAPIE, sobre el GAM de statsmodels
mapie = SplitConformalRegressor(Modelo(), confidence_level=0.9,
                                prefit=True).conformalize(k, k.peso)
punto, iv = mapie.predict_interval(p)
#> MAPIE: semiancho 665.2 g, cubre 91.0 %
```

???
`wf` es el mismo GAM metido en un workflow; `Modelo` es una envoltura con forma de scikit-learn. Los niveles por defecto son 0,95 en probably y 0,9 en MAPIE: decirlos siempre. Transición: comparar las cifras.

## R y Python difieren en el modelo, no en el método

| Cifra, nivel 90 % | R | Python |
|---|---:|---:|
| Puesto entre 2 000 | 1 801 | 1 801 |
| Umbral q | 671,6 g | 665,2 g |
| Cubiertos de 2 000 en «prueba» | 1 822 | 1 819 |
| Cobertura | 91,1 % | 91,0 % |
| Ancho 2q | 1 343 g | 1 330 g |

???
mgcv y statsmodels usan bases de curvas distintas y fijan el suavizado de otra forma. Se comprobó pasando las predicciones de mgcv por los pasos de Python: 671,6 g y 91,1 %. El intervalo de Clopper-Pearson para 1 822 de 2 000 va de 89,8 a 92,3 % y habla de este umbral. Transición: de dónde sale ese umbral.

## 1 800 errores quedan por debajo de q y 199 por encima {.plena fuente="NCHS 2024; R, GAM; calibra, 2 000 casos en casillas de 50 g"}

![Errores absolutos en calibra y puesto 1 801](../recursos/cap15/fig-puntajes.json){alto=430}

???
Es el paso de ordenar, ahora con 2 000 casos: q es el error que ocupa el puesto 1 801. En rosa, las casillas que quedan enteras por encima. La forma no es normal y no hizo falta que lo fuera. Transición: la cifra que hay que interpretar.

## Todos reciben el mismo ancho, cerca de 1,3 kg {.dato cifra="± 672 g" fuente="R, GAM; calibra, 2 000 casos"}

Mucho para una familia. Es el ancho con el que este modelo cubre al menos 90 %, en promedio y con casos intercambiables.

???
No es una afirmación sobre un bebé. Transición: auditar un programa.

## Este programa corre. ¿Dónde está el error? {.pregunta etiqueta="R3 · Encontrar el error"}

```r Lo que entregó un asistente
m <- gam(f, data = e, method = "REML")
r <- k$peso - predict(m, k)
i <- ceiling((length(r) + 1) * 9 / 10)
q <- sort(r)[i]
cat("Intervalo del 90 %: predicción ±", round(q), "g\n")
```

::: respuesta
Falta el valor absoluto: puntaje mal construido. Sale q de unos 520 g y ±q cubre 82,5 % en R (82,7 % en Python).
:::

???
Un peso muy por debajo de lo predicho cuenta como un puntaje pequeño. Transición: cuándo sí va el signo.

## Con signo se obtiene un límite de un solo lado

- Puntaje: predicho − observado, con su signo
- Al 90 %: \(\hat y - 505\) g en R y \(\hat y - 500\) g en Python
- En «prueba» pesan al menos eso 91,0 % y 90,7 %

> El signo está bien puesto cuando la pregunta tiene un solo lado.

???
Útil si solo preocupa un peso bajo. Transición: el promedio esconde algo.

# Marginal y condicional {seccion=sec4}

> Si acierta 90 de cada 100 veces, ¿acierta 90 de cada 100 en los prematuros?

## A una neonatóloga no le sirve que los bebés a término compensen {.gancho etiqueta="El problema"}

Ella solo ve prematuros.

???
Preguntar qué le prometerían. Guardar las respuestas. Transición: dos promesas.

## Un 90 % en total puede ser un 40 % en un grupo {.arriba fuente="Datos ilustrativos"}

| Grupo | Nacimientos | Aciertos | Cobertura |
|---|---:|---:|---:|
| A término | 90 | 86 | 95,6 % |
| Prematuros | 10 | 4 | 40,0 % |
| Todos | 100 | 90 | 90,0 % |

???
Como los prematuros son pocos, casi no mueven el promedio. Preguntar qué le prometerían a una madre de prematuro. Transición: las dos palabras.

## La conforme garantiza la cobertura marginal, no la condicional {columnas=1:1 fuente="Angelopoulos y Bates (2023), p. 13"}

### Marginal
- Promedia sobre calibraciones y casos nuevos
- Con casos intercambiables: al menos 1 − α, en promedio

|||

### Condicional
- Para casos con características dadas
- Por ejemplo, un prematuro
- No la garantiza

???
Volver a la definición en voz alta. Transición: un mundo donde se conoce la verdad.

## Tres grupos con el mismo centro y distinta dispersión: ¿cuánto cubre el tercero? {.pregunta etiqueta="R2 · Predecir" fuente="Simulación"}

80 % con desviación 1, 15 % con 2 y 5 % con 3. El modelo predice el centro verdadero y se pide 90 %.

::: respuesta
Un solo q: cerca de 51 %. En ese grupo falla una de cada dos veces.
:::

???
Ningún modelo podría predecir mejor. Transición: el programa.

## El programa calibra 4 000 veces con un umbral común y uno por grupo

```r Lo esencial de la simulación {resaltar=4,7-8}
g <- sample(3, n, replace = TRUE, prob = peso)
r <- abs(rnorm(n, 0, de[g]))
q <- sort(r)[ceiling((n + 1) * 9 / 10)]
uno[i, ] <- 2 * pnorm(q / de) - 1
for (j in 1:3) {
  rj <- sort(r[g == j])
  k <- ceiling((length(rj) + 1) * 9 / 10)
  por[i, j] <- if (k <= length(rj)) 2 * pnorm(rj[k] / de[j]) - 1 else 1
}
```

???
n es 1 000 y peso, de y las matrices se definen en la sección 4. La cobertura de cada calibración se calcula exactamente con la normal. Transición: resultados.

## Con un solo umbral el total es exacto y el grupo 3 cubre la mitad {fuente="Simulación, Python, 4 000 calibraciones"}

| Grupo | Casos | Un solo q | q por grupo |
|---|---:|---:|---:|
| 1 (desv. 1) | 80 % | 96,2 % | 90,1 % |
| 2 (desv. 2) | 15 % | 70,1 % | 90,3 % |
| 3 (desv. 3) | 5 % | 51,1 % | 90,9 % |
| Todos | 100 % | 90,0 % | 90,2 % |

???
En R las cifras coinciden salvo una décima (90,0 en el grupo 1 con q por grupo y 90,12 en total). El modelo no tiene la culpa: el fallo está en usar el mismo ancho con dispersión distinta. Transición: cuánto se esconde.

## El grupo disperso cubre 65,8 % y el total sigue en 90 % {.plena fuente="Cálculo exacto; 15 % de casos dispersos, razón de desviaciones 2"}

![Cobertura con un solo q y con q por grupo](../recursos/cap15/fig-grupos.json){alto=420}

???
Preguntar antes de abrir el laboratorio: con razón 3, ¿en cuál falla más el grupo disperso, si pesa 5 % o 20 %? Cubre 44,6 % con 5 % y 57,1 % con 20 %. Con razón 1 el problema desaparece. Transición: ¿no se puede pedir cobertura para cada persona?

## Sin supuestos, la cobertura en cada punto exige intervalos infinitos {fuente="Foygel Barber et al. (2021), p. 7"}

::: warn [Resultado negativo]
Si un método garantiza cobertura condicional sea cual sea la distribución, su intervalo tiene en promedio longitud infinita en casi todos los valores de una variable continua.
:::

- No prohíbe garantías para grupos definidos de antemano
- Ni buenos resultados cuando se suponen cosas

???
No depende del tamaño de muestra ni del modelo. Transición: un cliente que promete demasiado.

## «90 % garantizado para cada edad e IMC exactos, con 1 kg». ¿Qué se responde? {.pregunta etiqueta="R8 · Criterio"}

Sin suponer nada sobre los datos.

::: respuesta
La garantía y el ancho finito no pueden darse a la vez. Ni más calibración ni un modelo más flexible lo arreglan.
:::

???
Transición: el primer remedio posible.

## Remedio 1: un umbral por grupo, fijado antes de mirar {fuente="Angelopoulos y Bates (2023), p. 17"}

- La garantía vale dentro de cada grupo: al menos 1 − α, en promedio, con casos intercambiables
- Cada umbral sale de menos casos
- En la simulación, el grupo 3 tiene unos 50 casos
- En 9 de cada 10 calibraciones cubre entre 83,7 y 96,6 %

???
El grupo no se escoge mirando dónde falló. Transición: en los nacimientos.

## En los nacimientos, el fallo por semanas casi no se ve {.plena fuente="R; prueba, 2 000 casos; un solo umbral"}

![Cobertura por semanas](../recursos/cap15/fig-semanas.json){alto=420}

???
La cobertura va de 88,6 a 91,9 % en R. Con 33 semanas o menos hay 35 casos: el intervalo va de 73,3 a 96,8 %, así que tampoco se descarta un fallo. No agrandarlo. La dispersión de los errores del GAM resultó parecida entre grupos, a diferencia del mundo simulado. Transición: calibrar aparte.

## El umbral por grupo se calcula con los casos de ese grupo

```r Prematuros y término, por separado {resaltar=2}
puesto <- function(z) sort(z)[ceiling((length(z) + 1) * 9 / 10)]
qg <- puesto(r[(k$semanas < 37) == cal])
#> q de prematuros (n = 167): 756.2 g | en prematuros cubre 92.3 %
#> q de término (n = 1833): 661.4 g | en término cubre 90.9 %
```

???
`cal` toma TRUE y FALSE. En Python: 758,7 g (93,5 %) y 660,2 g (90,8 %). Los prematuros ganan una garantía que un solo umbral no daba, aunque su cobertura observada ya era cercana al 90 %. Transición: ¿y un intervalo que cambie de ancho?

## Si la dispersión cambia poco a poco, ¿dónde se cortan los grupos? {.gancho etiqueta="La pregunta"}

Un solo q queda ancho donde los pesos varían poco y corto donde varían mucho.

???
La regresión cuantil ya cambia de ancho, pero sin garantía. Transición: medir su error de otra manera.

## El puntaje dice cuánto se sale el peso del intervalo {.arriba fuente="Datos ilustrativos: intervalo de 2 800 a 3 900 g"}

| Peso observado | Dónde queda | Puntaje |
|---:|---|---:|
| 3 000 g | dentro, a 200 g del borde | −200 |
| 2 600 g | 200 g por debajo | 200 |
| 4 050 g | 150 g por encima | 150 |

???
Los puntajes se ordenan y se toma el puesto k: ese es Q. Con Q = 150 el intervalo queda de 2 650 a 4 050. Transición: la fórmula.

## Remedio 2: conformar una regresión cuantil {fuente="Romano et al. (2019), pp. 5-6"}

$$E_i=\max\{\hat q_{0{,}05}(x_i)-y_i,\; y_i-\hat q_{0{,}95}(x_i)\}$$

- \(E_i\) es negativo si el peso queda dentro
- \(Q\) se toma en el mismo puesto
- Intervalo: \([\hat q_{0{,}05}-Q,\; \hat q_{0{,}95}+Q]\)

???
CQR, regresión cuantil conformada. Parte de los percentiles 5 y 95 del capítulo 13, que ya cambian de ancho. Transición: antes de ver Q, predigan su signo.

## Los percentiles 5 y 95 ya cubrían 91,3 % en «prueba». ¿Signo de Q? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Negativo: Q = −6,3 g. El intervalo se encoge.
:::

???
Lo que agrega conformar aquí es la garantía (al menos 90 %, en promedio, con casos intercambiables), no una cifra mejor. Transición: el código.

## Q sale de «calibra» y se aplica a los dos extremos

```r Regresión cuantil conformada {resaltar=2-3}
bajo <- rq(f, tau = 0.05, data = e); alto <- rq(f, tau = 0.95, data = e)
E <- pmax(predict(bajo, k) - k$peso, k$peso - predict(alto, k))
Q <- sort(E)[ceiling((length(E) + 1) * 9 / 10)]
a <- predict(bajo, p) - Q; b <- predict(alto, p) + Q
#> Q = -6.3 g
```

???
`f` usa la base de semanas del capítulo 13. En Python Q también es −6,3 g. MAPIE por defecto corrige cada extremo por separado, con α/2 en cada uno; para la versión del artículo, symmetric_correction=True. Transición: los dos intervalos, semana a semana.

## Un solo q da siempre 1 343 g; la cuantil conformada cambia con la semana {.plena fuente="NCHS 2024; un mismo perfil de madre e hija, semanas 33 a 41; R"}

![Intervalos del 90 % y ancho de cada uno por semana](../recursos/cap15/fig-anchos.json){alto=470}

???
Perfil: niña, madre de 30 años con IMC de 26,4, sin tabaco ni hipertensión, con hijos previos. El ancho va de 1 123 g en la semana 33 a 1 411 g en la 36. No se dibujan las semanas 30 a 32 ni la 42 porque «entrena» tiene cinco casos o menos en cada una. Transición: ¿y cubre lo prometido?

## El ancho se adapta, pero en 33 semanas o menos cubre 71,4 % {fuente="R y Python; prueba"}

| Intervalo | Cubre | Ancho medio | 33 semanas o menos |
|---|---:|---:|---:|
| Sin conformar | 91,3 % | 1 367,2 g | 25 de 35 |
| Conformado | 91,0 % | 1 354,6 g | 25 de 35 |

> Que el ancho se adapte no asegura cobertura en un grupo.

???
Ahí el intervalo es el más angosto en promedio, unos 820 g (643 g de la 24 a la 32 y 1 196 g en la 33), y el intervalo de confianza de la cobertura va de 53,7 a 85,4 %. «Entrena» tiene solo 38 casos así; no se averiguó por qué quedó corto. Con MAPIE y corrección asimétrica: 91,0 % y 1 355,4 g. Transición: repaso por encargos.

## Por defecto, predicción ± q; lo demás, por una razón dicha antes {.arriba}

| Situación | Qué se usa |
|---|---|
| Por defecto | Conforme dividida, error absoluto |
| La dispersión cambia mucho en «entrena» | Regresión cuantil conformada |
| Hay que prometer dentro de un grupo | Un q por grupo (al 90 %, 9 casos o más) |

???
Se decide antes de mirar «calibra» y «prueba». Con estos nacimientos se entrega ± 672 g: la cuantil conformada no ganó. Transición: repaso.

## Empareje cada problema con su respuesta. Sobra una {.pregunta etiqueta="R6 · Emparejar"}

1. Errores mucho mayores en un grupo conocido
2. Ancho que cambie con una variable continua
3. El puesto supera al número de casos
4. «Calibra» se usó para ajustar

*Calibrar con casos no vistos · Umbral por grupo · Más casos o intervalo infinito · Informar solo el total · Conformar una regresión cuantil*

::: respuesta
1 umbral por grupo · 2 regresión cuantil · 3 más casos · 4 casos no vistos. Sobra «solo el total».
:::

???
Dos minutos en parejas. Transición: qué puede romper todo esto.

# Qué rompe la garantía {seccion=sec5}

> ¿En qué condiciones deja de ser cierto el 90 %?

## Un hospital colombiano usa el umbral calculado en Estados Unidos {.gancho etiqueta="El problema"}

Leyó que el método «no necesita supuestos».

???
Sí hay un supuesto: que los casos de calibración y el caso nuevo sean intercambiables. Tres situaciones comunes pueden romperlo. Transición: la primera.

## Tres situaciones comunes pueden romper la intercambiabilidad

::: flujo {.paso}
1. **Ajuste** — calibrar con los casos con que se ajustó
2. **Población** — aplicar el umbral a otro tipo de casos
3. **Racimos** — casos de un mismo hospital o madre
:::

???
La tercera es para la casa. Transición: la primera.

## Calibrar con los datos de ajuste: ¿cubrirá más o menos? {.pregunta etiqueta="R2 · Predecir"}

Un bosque de 500 árboles, hojas de 5 o más.

::: respuesta
Menos. El modelo flexible queda más cerca de lo que vio: su umbral sale corto.
:::

???
Los errores de ajuste no son intercambiables con el error de un caso nuevo. Transición: las cifras.

## El intervalo «del 90 %» cubre 79,5 % si se calibra con «entrena» {fuente="Prueba, 2 000 casos"}

| Calibrado con | R: q y cobertura | Python: q y cobertura |
|---|---|---|
| «entrena» | 512 g · 79,5 % | 559 g · 84,2 % |
| «calibra» | 704 g · 91,8 % | 699 g · 91,8 % |

???
Las librerías no hacen el mismo bosque: ranger cuenta las filas repetidas de la remuestra para el mínimo por hoja y scikit-learn no. Repitiéndolas a mano, scikit-learn da 78,8 % y 91,6 %. Con el GAM, menos flexible, calibrar con «entrena» habría dado 91,4 % en vez de 91,1 %: el daño depende del modelo, la garantía se pierde en los dos casos. Transición: auditar.

## ¿Qué línea filtra información? {.pregunta etiqueta="R3 · Encontrar el error"}

```r Lo que entregó un asistente
m <- ranger(peso ~ semanas + edad_madre + imc + sexo + fuma +
              hipertension + primero, e, mtry = 7, min.bucket = 5)
r <- abs(e$peso - predict(m, e)$predictions)
q <- sort(r)[ceiling((length(r) + 1) * 9 / 10)]
```

::: respuesta
La de `r`: los puntajes salen de los casos con que se ajustó. Deben salir de «calibra».
:::

???
Tipo de error: fuga de información. Transición: segunda situación, otra población.

## Calibrar a término y aplicar a prematuros cubrió 90,5 %: no estaba asegurado {fuente="R; 152 de 168 prematuros de «prueba»"}

- Aquí no se rompió, aunque nada lo aseguraba
- En el mundo simulado, calibrar solo con el grupo 1 cubre 41,7 % del grupo 3

$$2\,\Phi(1{,}645/3)-1=0{,}417$$

???
Φ es la probabilidad acumulada de la normal. Para Colombia no hay forma de comprobarlo con estos datos. Transición: ¿se puede corregir un cambio de población?

## Hay una corrección para un cambio particular, con supuestos fuertes {fuente="Angelopoulos y Bates (2023), pp. 20-21"}

::: tarjetas {columnas=3}
### Cambia
La distribución de las variables.

### Se sabe
Cuánto cambia.

### No cambia
La relación entre las variables y el peso.
:::

???
Es la conforme ponderada; aquí solo se nombra. Transición: usted tiene una sola calibración.

## Dos equipos calibran con 100 casos: uno cubre 86 % y otro 93 %. ¿Alguien erró? {.pregunta etiqueta="R2 · Predecir"}

Misma población, muchísimos casos nuevos.

::: respuesta
No. Cabe en la variación: con 100 casos, 9 de cada 10 calibraciones quedan entre 84,8 y 94,5 %.
:::

???
La garantía es un promedio. Transición: de dónde salen esas cifras.

## La promesa es un promedio; con pocos casos, una calibración varía mucho {.plena fuente="Beta(k, n + 1 − k), sin empates; casos independientes"}

![Cobertura de una calibración según su tamaño, al 90 %](../recursos/cap15/fig-beta.json){alto=420}

???
La barra es el rango de nueve de cada diez calibraciones. Laboratorio R9 de la sección 5 para mover nivel y n en vivo. Transición: esas barras tienen fórmula.

## La cobertura de una calibración sigue una distribución Beta {fuente="Angelopoulos y Bates (2023), p. 14"}

$$\text{Beta}(n+1-l,\; l), \qquad l=\lfloor (n+1)\alpha \rfloor$$

- Casos independientes, de la misma distribución y sin empates
- El primer parámetro es el mismo puesto *k*
- Los corchetes redondean hacia abajo

???
Es la distribución sobre las muestras de calibración posibles. Transición: comprobarla.

## La simulación coincide con la Beta

```r 20 000 calibraciones frente a la teoría {resaltar=3}
l <- (n + 1) %/% 10; k <- n + 1 - l
cub <- pexp(replicate(20000, sort(rexp(n), partial = k)[k]))
qbeta(c(.05, .95), k, l); pbeta(.88, k, l)
#> n=100:  media 90.10, 5-95% 84.8 a 94.5; bajo 0,88: 22.6%
#> n=2000: media 90.01, 5-95% 88.9 a 91.1; bajo 0,88: 0.2%
```

???
Python da las mismas cifras redondeadas (90,09 en el promedio con n = 100). Transición: la frase de la sección.

## Con 100 casos, más de una de cada cinco calibraciones deja menos de 88 % {.dato cifra="22,6 %" fuente="Beta(91, 10), probabilidad de quedar bajo 0,88"}

Con 2 000 casos la proporción es 0,2 %.

???
Consecuencia práctica: reportar el tamaño de la calibración. Transición: un grupo con 44 casos.

## La neonatóloga pide su propio umbral con 44 casos. ¿Qué puede prometer? {.pregunta etiqueta="R8 · Criterio"}

«Calibra» tiene 44 nacimientos de 33 semanas o menos.

::: respuesta
k = ⌈45 × 0,90⌉ = 41. En promedio, al menos 90 % para casos intercambiables de 33 semanas o menos. Su calibración concreta queda, en 9 de cada 10 veces, entre 83 y 97 %.
:::

???
No puede prometerlo para una semana exacta, para un bebé concreto ni para su unidad si sus pacientes difieren. Los casos en racimos (hospitales) son para la casa: importa cuántos hospitales hay, no solo cuántos partos. Transición: escribirlo.

# Redactar la promesa {seccion=sec6}

> ¿Cómo se escribe la garantía para que nadie entienda más de lo que dice?

## «Hay 90 % de probabilidad de que este bebé pese entre tanto y tanto» {.gancho etiqueta="La tentación"}

???
Preguntar qué está mal antes de seguir. El método no promete sobre un bebé concreto. Transición: qué sí promete.

## La promesa es del procedimiento, antes de ver el caso {.idea}

Con casos intercambiables, contiene el peso en al menos 90 % de las veces, en promedio.

???
Con un intervalo ya calculado y un bebé delante, el peso estará dentro o fuera. Transición: clasificar frases.

## ¿Cuáles frases se sostienen? {.pregunta etiqueta="R8 · Criterio"}

1. «Con casos intercambiables, acierta en promedio al menos 9 de cada 10»
2. «Entre los prematuros también acierta 9 de cada 10»
3. «El modelo es bueno porque cubre 90 %»
4. «Funciona en cualquier hospital»

::: respuesta
Solo la 1. La 2 exige calibrar el grupo aparte; la 3 confunde cobertura con utilidad; la 4 ignora la intercambiabilidad.
:::

???
Tres minutos en parejas. Transición: dos informes.

## Cada frase rechazada tiene una razón distinta {.arriba}

| Frase | ¿Se sostiene? | Por qué |
|---|---|---|
| «Con casos intercambiables, acierta en promedio al menos 9 de cada 10» | Sí | Es la cobertura marginal |
| «Entre los prematuros también» | No | Solo si se calibró ese grupo aparte |
| «El modelo es bueno porque cubre» | No | Un modelo malo también cubre, más ancho |
| «Funciona en cualquier hospital» | No | Exige casos intercambiables |
| «Este bebé tiene 90 % de probabilidad» | No | Habla de un caso concreto |

???
Dejarla a la vista mientras se discute. Transición: dos informes del mismo resultado.

## ¿Qué informe dice lo que los datos permiten? {.pregunta etiqueta="R4 · Comparación" fuente="R; prueba; anchos de 1 343 y 1 336 g"}

**A.** «El conforme es superior: cubre 91,1 % frente a 91,0 % del normal».

**B.** «Cubren casi igual. La garantía del conforme no exige normalidad».

::: respuesta
El B. La diferencia es de 2 casos en 2 000; lo que distingue a los métodos es el supuesto.
:::

???
Transición: el párrafo del protocolo.

## Un párrafo que se puede firmar {.arriba}

> «Para cada nacimiento se entrega la predicción del modelo más y menos 672 g. Se calibró con 2 000 nacimientos de Estados Unidos de 2024, de 24 a 42 semanas, que el modelo no había visto. Con casos intercambiables con esos, el procedimiento contiene el peso real en al menos 90 % de las veces, en promedio; en otros 2 000 cubrió 91,1 %. No garantiza esa proporción para un grupo en particular ni se ha comprobado en Colombia. Requiere conocer las semanas al parto».

???
Señalar las seis piezas: regla del intervalo, calibración, nivel como promedio, condición, comprobación y lo que no se garantiza. Transición: el suyo.

## Escriba en cuatro frases qué puede prometer este servicio {.pregunta etiqueta="R7 · Interpretar" fuente="Datos ilustrativos"}

Calibra con 500 pacientes propios el tiempo de estancia que predice su modelo, al 80 %.

::: respuesta
Debe traer: la regla del intervalo; que los 500 no se usaron para ajustar; al menos 80 %, en promedio y con casos intercambiables; y lo que no garantiza.
:::

???
Cinco minutos; leer dos en voz alta y auditarlos con el grupo. Transición: volver a la pregunta del comienzo.

## Lo que se llevan hoy {.cierre}

- Se firma: predicción ± 672 g, que cubre al menos 90 %, en promedio y con casos intercambiables
- El puesto ⌈(n + 1)(1 − α)⌉ sale de que el caso nuevo puede ocupar cualquier lugar
- No vale para cada persona ni para cada grupo sin calibrarlo aparte
- El modelo decide qué tan útil es; métodos más simples también cubrieron cerca de 90 %

???
Volver a las frases que escribieron al comienzo y corregirlas entre todos. Tarea: el taller 15, el cuestionario y lo marcado «Para la casa».
