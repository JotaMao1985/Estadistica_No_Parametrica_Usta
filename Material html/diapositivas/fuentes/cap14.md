---
modulo: ../../14_ENP_Aprendizaje_automatico.html
salida: ../14_ENP_Aprendizaje_automatico.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 165
---

<!--
  Capítulo 14 · Aprendizaje automático no paramétrico. Los 165 minutos que la portada marca «en clase»:
  secciones 1 (20 min), 2 (45), 3 (25), 4 (35), 5 (15) y 6 (25). Nivel de exposición.
  Fuera: lo plegado (dimensión, opciones y valores por omisión de los paquetes, ideas bayesianas),
  la respuesta a la coordinadora y el cuestionario.

  El arco:
  · La pregunta: la coordinadora prenatal tiene un modelo aditivo. Si lo cambia por un bosque o un
    boosting, ¿cuántos gramos gana y qué pierde?
  · Lo que hace falta: vecinos (1), árboles y bosques (2), boosting (3), comparar sin fugas (4),
    el percentil 10 (5) y leer lo que usa el modelo (6).
  · La respuesta: aquí no gana gramos y pierde las curvas que se pueden discutir.
-->

## Le proponen cambiar su modelo por «inteligencia artificial». ¿Cuántos gramos gana? {.gancho etiqueta="La pregunta de hoy"}

La coordinadora de control prenatal ya tiene un modelo aditivo del peso al nacer.

???
Pedir una apuesta en gramos y anotarla en el tablero: el cierre vuelve. Preguntar también qué cree el grupo que se pierde. Transición: con qué datos.

## Dos muestras de Estados Unidos, con dos papeles {.arriba fuente="NCHS, Natality public use file, 2024; DANE, EEVV 2024, variable PESO_NAC"}

- **Entrena**, 2 000 nacimientos: con ellos se ajusta y se decide todo
- **Prueba**, otros 2 000: solo para medir al final
- Siete variables: semanas, edad de la madre, IMC, sexo, fuma, hipertensión y primer hijo
- No son datos de Colombia: el DANE publica el peso en ocho intervalos

???
Decirlo una vez. La muestra se entrega por el aula y no se publica. Para estudiar, primero solo y después con tutor; en el taller vale lo que diga el taller. Transición: el método más simple.

# Vecinos más cercanos {seccion=sec1}

> ¿Qué quiere decir que dos embarazos se parecen?

## Predecir es promediar los casos parecidos

::: definicion [k vecinos más cercanos]
Para predecir un caso nuevo se buscan los \(k\) casos de ajuste más cercanos y se promedia su respuesta.
:::

- Es un promedio local, como el del capítulo 12
- La ventana no tiene ancho fijo, sino número fijo de casos
- La cercanía suele ser la distancia euclidiana

???
Recordar el promedio local del capítulo 12. Transición: cinco embarazos.

## Caso nuevo: 39 semanas e IMC 30. ¿Quiénes son sus dos vecinos? {.pregunta etiqueta="R2 · Predecir" fuente="Datos ilustrativos"}

| Caso | Semanas | IMC | Peso (g) |
|---|---:|---:|---:|
| A | 39 | 38 | 3 600 |
| B | 36 | 30 | 2 700 |
| C | 40 | 33 | 3 500 |
| D | 38 | 24 | 3 100 |
| E | 39 | 35 | 3 400 |

::: respuesta
Con las cifras tal cual, B (distancia 3) y C (3,16): predicción 3 100 g. B nació tres semanas antes.
:::

???
Un minuto para que voten. Casi siempre alguien objeta a B: es la puerta a la escala. Transición: cambiar la unidad de medida.

## Estandarizar cambia los vecinos y la predicción: de 3 100 a 3 450 g {columnas=1:1 fuente="Datos ilustrativos; desviaciones 2 semanas y 7 puntos de IMC"}

### Con las cifras tal cual
- El IMC varía en más unidades que las semanas
- Manda en la distancia
- Vecinos B y C

|||

### Con cada diferencia dividida por su desviación
- C queda a 0,66 y E a 0,71
- Una semana y un punto de IMC ya no valen lo mismo
- Vecinos C y E

???
Calcular en el tablero la distancia de C: raíz de 0,5² más 0,43². La media se cancela al restar dos casos. Transición: hacerlo en código.

## En código, la única diferencia es dividir por la desviación

```r Vecinos con y sin estandarizar {resaltar=6}
semanas <- c(39, 36, 40, 38, 39)        # casos A a E, datos ilustrativos
imc     <- c(38, 30, 33, 24, 35)
ds <- semanas - 39; di <- imc - 30   # caso nuevo: semana 39, IMC 30
crudas <- sqrt(ds^2 + di^2)
# desviaciones estándar: 2 semanas y 7 puntos
tipicas <- sqrt((ds / 2)^2 + (di / 7)^2)
#> crudas : 8.00 3.00 3.16 6.08 5.00 | vecinos B C | predicción 3100 g
#> tipicas : 1.14 1.50 0.66 0.99 0.71 | vecinos C E | predicción 3450 g
```

???
Recortado: el bucle que elige los dos menores está en la sección 1. Transición: otro caso, ahora ustedes.

## Caso nuevo de 37 semanas e IMC 24: complete las distancias {.pregunta etiqueta="R1 · Traza" fuente="Datos ilustrativos"}

| Caso | Semanas estand. | IMC estand. | Distancia |
|---|---:|---:|---:|
| A | 1,00 | 2,00 | ¿? |
| B | 0,50 | 0,86 | ¿? |
| C | 1,50 | 1,29 | ¿? |
| D | 0,50 | 0,00 | ¿? |
| E | 1,00 | 1,57 | ¿? |

::: respuesta
A 2,24 · B 0,99 · C 1,98 · D 0,50 · E 1,86. Cada una es la hipotenusa de las dos columnas.
:::

???
Dos minutos. Preguntar quiénes son los vecinos: D y B. Transición: ¿por qué dos y no cinco?

## Seis nacimientos: ¿qué k, 1 o 5? {.pregunta etiqueta="R2 · Predecir" fuente="Datos ilustrativos; una variable, las semanas"}

| Caso | A | B | C | D | E | F |
|---|---:|---:|---:|---:|---:|---:|
| Semanas | 35 | 36 | 38 | 39 | 40 | 41 |
| Peso (kg) | 2,2 | 2,6 | 3,1 | 3,3 | 3,4 | 3,6 |

::: respuesta
Predecir cada caso sin él: con 1 vecino la RECM es 0,27 kg y con los 5 restantes, 0,58. Si cada caso fuera su propio vecino daría 0.
:::

???
Calcular en el tablero dos predicciones: A toma el peso de B y B el de A. Empate: el que está antes. Estos seis casos vuelven en árbol, bosque y boosting. Transición: eso tiene nombre.

## Validación cruzada: cada caso se predice sin haberlo visto {fuente="Wasserman (2006), p. 69"}

::: flujo {.paso}
1. **Partir** — la muestra de ajuste en 10 pliegues
2. **Ajustar** — sin un pliegue, escala incluida
3. **Predecir** — ese pliegue
4. **Juntar** — los errores de los diez
:::

$$\text{RECM}=\sqrt{\tfrac1n\sum_i (y_i-\hat y_i)^2}$$

???
Se divide por n y no por n − 1: no se estima una varianza. Con k = 1 se copia el ruido; con k = n se predice la media. Pliegues por orden del archivo para que R y Python usen los mismos. Transición: la escala.

## La escala se calcula sin el pliegue que se va a predecir

```r Dentro de la función de vecinos {resaltar=2-3}
if (escalar) {                             # media y desviación SOLO de a
  m <- colMeans(a); s <- apply(a, 2, sd)
  a <- scale(a, m, s); b <- scale(b, m, s)
}
d2 <- round(colSums((t(a) - x)^2), 10)   # empates: orden del archivo
cumsum(ya[order(d2)])[ks] / ks
```

???
`a` son los pliegues de ajuste y `b` el que se predice, que hace de caso nuevo. El programa completo, con el ciclo de pliegues, está en la sección 1. Transición: la curva que sale.

## La validación escoge k = 20; los mismos datos escogen k = 1 {.plena fuente="NCHS 2024; entrena, 2 000 casos"}

![Error según el número de vecinos](../recursos/cap14/fig-cv.json){alto=430}

???
Antes de leerla, preguntar dónde estará el mínimo de cada curva. Entre 10 y 30 es casi plana: 442,7 g en 20; 456,9 sin estandarizar; 70,2 con los mismos datos. El laboratorio R9 de la sección 1 permite moverla en vivo. Transición: una comprobación.

## Las semanas se registran ahora en días y no se estandariza. ¿Qué pasa? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Las semanas pasan a decidir casi toda la cercanía: una semana vale 7 unidades y su cuadrado, 49.
:::

???
Cierra la sección: la escala es una decisión del analista. Transición: en una sala de partos nadie calcula distancias.

# Del árbol al bosque {seccion=sec2}

> ¿Se puede predecir con una lista de preguntas de sí o no?

## Una sola pregunta: ¿cuánto baja el error? {fuente="Datos ilustrativos, los seis nacimientos"}

- Sin preguntar: a todos, la media 3,033 kg. Suma de cuadrados de los residuos (**SCR**): 1,413
- «¿Nació antes de la semana 37?»
- Izquierda, 2,2 y 2,6: media 2,4 y SCR 0,08
- Derecha, 3,1 a 3,6: media 3,35 y SCR 0,13
- En total 0,21: un 85 % menos

???
Hacer las dos SCR en el tablero con el grupo. Residuo: lo observado menos lo predicho. Transición: ¿por qué en 37 y no en otra semana?

## El árbol escoge el corte que más baja la SCR {fuente="Wasserman (2006), p. 108; datos ilustrativos"}

| Corte | Media izquierda | Media derecha | SCR | Baja |
|---:|---:|---:|---:|---:|
| 35,5 | 2,20 | 3,20 | 0,580 | 0,833 |
| **37** | **2,40** | **3,35** | **0,210** | **1,203** |
| 38,5 | 2,63 | 3,43 | 0,453 | 0,960 |
| 39,5 | 2,80 | 3,50 | 0,760 | 0,653 |
| 40,5 | 2,92 | 3,60 | 1,028 | 0,385 |

???
Definir hoja y profundidad: máximo de preguntas hasta una hoja. El árbol repite la búsqueda dentro de cada grupo: a la derecha, un corte en 39,5 bajaría 0,13 a 0,04. Transición: hacer un corte.

## Otros pesos, mismo método: ¿dónde corta? {.pregunta etiqueta="R1 · Traza" fuente="Datos ilustrativos"}

Semanas 35, 36, 38, 39, 40 y 41; pesos 2,0; 2,2; 2,4; 3,4; 3,5 y 3,7 kg. Compare los cortes 37; 38,5 y 39,5.

::: respuesta
SCR 1,03; 0,13 y 1,18. Corta en 38,5, con medias 2,20 y 3,53.
:::

???
Tres grupos, un corte por grupo. El mejor corte cambió con otros pesos. Transición: varios cortes seguidos, con dos variables.

## Un árbol parte el plano en rectángulos y predice una media en cada uno {.plena fuente="NCHS 2024; entrena, 2 000 casos. Árbol de tres niveles; peso medio en kg"}

![Peso medio de cada hoja según semanas e IMC](../recursos/cap14/fig-zonas.json){alto=440}

???
Cuanto más gruesa la línea blanca, antes se hizo el corte. El primero, en 36,5 semanas, aparta a los prematuros. El IMC solo entra en los nacidos a término: una variable puede contar en una zona y no en otra. Preguntar cuánto cambia la predicción de 36 a 37 semanas y cuánto de 39 a 42. Transición: ¿cuánto se deja crecer?

## La profundidad se escoge por validación cruzada: aquí, 5 {fuente="Wasserman (2006), p. 108; NCHS 2024, entrena"}

- Un árbol muy profundo memoriza; uno muy corto resume de más
- Se puede crecer grande y **podar** con un castigo por hoja
- Aquí: profundidades de 1 a 8, con hojas de 20 casos o más
- El árbol elegido tiene 22 hojas y empieza por las semanas

???
La poda se menciona; no se desarrolla. Transición: el árbol es inestable.

## Tres remuestras, tres árboles distintos {fuente="Datos ilustrativos; remuestras escritas a mano (bootstrap, capítulo 3)"}

| Remuestra | Quedan fuera | Corte | A 38 semanas | A 40 semanas |
|---|---|---:|---:|---:|
| A B C D F F | E | 37 | 3,400 | 3,4 |
| B C C D F F | A, E | 38,5 | 2,933 | 3,5 |
| A B C C E F | D | 37 | 3,300 | 3,3 |
| **Promedio** | | | **3,211** | **3,4** |

???
Un árbol es inestable: basta cambiar unos casos para que corte en otra semana. El bosque no escoge ninguno. Transición: verlo.

## El promedio de los tres árboles es una escalera más fina {.plena fuente="Datos ilustrativos"}

![Tres árboles y su promedio](../recursos/cap14/fig-bosque.json){alto=420}

???
Línea gruesa: el promedio. Tiene tres escalones; cada árbol, dos. Transición: ¿por qué habría de errar menos?

## Promediar gana tanto como los árboles difieran {fuente="Identidad de Probabilidad; datos ilustrativos, el bebé de 38 semanas pesa 3,1 kg"}

- Los tres árboles yerran +0,30; −0,17 y +0,20 kg
- Promedio de los errores al cuadrado: 0,053
- Error del promedio, al cuadrado: 0,012
- La diferencia, 0,040, es la varianza de los tres errores

???
Media de los cuadrados = cuadrado de la media + varianza. Árboles idénticos no ganan nada. No dice que el bosque gane a cualquier árbol. Transición: cómo se hacen distintos.

## Un bosque introduce azar dos veces

::: flujo {.paso}
1. **Remuestrear** — 2 000 casos con reemplazo
2. **Cortar** — eligiendo solo entre *mtry* variables al azar
3. **Repetir** — cientos de árboles
4. **Promediar** — sus predicciones
:::

Los casos que un árbol no vio, **fuera de la bolsa**, miden el error sin apartar datos.

???
Sin el sorteo de variables, las semanas encabezarían casi todos los árboles. El caso E no salió en dos remuestras: fuera de la bolsa predice (3,4 + 3,5)/2 = 3,45. Con muchos árboles cada caso queda fuera en cerca del 37 %. Transición: con los nacimientos.

## Un árbol y un bosque en R

```r Con los 2 000 de entrena {resaltar=6-7}
f <- peso ~ semanas + edad_madre + imc +
  sexo + fuma + hipertension + primero
arbol <- rpart(f, data = e, control = rpart.control(maxdepth = 5,
                 minbucket = 20, minsplit = 40, cp = 0, xval = 0))
#> Árbol: hojas 22 | primer corte en semanas
bosque <- ranger(f, data = e, num.trees = 500, mtry = 7, min.bucket = 20,
                 seed = 2027, num.threads = 2)
#> Bosque: 76 hojas por árbol, RECM fuera de la bolsa 424 g
```

???
mtry 7 y hojas de 20 salieron de la validación cruzada entre 15 combinaciones (tabla en la sección 2): con mtry 7 no hay sorteo, solo remuestras. Aquí no convino sortear. Python da 48 hojas porque cuenta una vez los casos repetidos; 423 g. Transición: otra forma de juntar árboles.

# Boosting {seccion=sec3}

> ¿Y si cada árbol nuevo se dedica a lo que los anteriores no explicaron?

## Cada ronda ajusta un árbol de un corte a lo que falta {fuente="Datos ilustrativos, los seis nacimientos; se suma la mitad de cada árbol"}

| | A | B | C | D | E | F |
|---|---:|---:|---:|---:|---:|---:|
| Peso | 2,2 | 2,6 | 3,1 | 3,3 | 3,4 | 3,6 |
| Residuo 1 (media 3,033) | −0,833 | −0,433 | 0,067 | 0,267 | 0,367 | 0,567 |
| Árbol 1, corte 37 | −0,633 | −0,633 | 0,317 | 0,317 | 0,317 | 0,317 |
| Ajuste 1 | 2,717 | 2,717 | 3,192 | 3,192 | 3,192 | 3,192 |
| Residuo 2 | −0,517 | −0,117 | −0,092 | 0,108 | 0,208 | 0,408 |
| Árbol 2, corte 38,5 | −0,242 | −0,242 | −0,242 | 0,242 | 0,242 | 0,242 |

???
La SCR pasa de 1,41 a 0,51 y a 0,25. El árbol se ajusta a los residuos, no a los pesos. Un árbol de un corte es un tocón. Transición: la regla.

## La regla: sumar solo una fracción de cada árbol {fuente="Capítulo 14, sección 3"}

$$F_m(x)=F_{m-1}(x)+\nu\times\text{árbol}_m(x),\qquad F_0=\bar y$$

- \(\nu\): **tasa de aprendizaje**
- Con \(\nu=1\), la primera ronda es el árbol entero (SCR 0,210)
- Con \(\nu\) pequeña se avanza de a poco y se necesitan más rondas

???
Preguntar qué pasa con las mismas rondas y una tasa menor: queda más lejos de los datos de ajuste. Transición: el código.

## Tres rondas en pocas líneas

```r Boosting de tocones a mano {resaltar=2,8}
for (ronda in 1:3) {
  res <- peso - ajuste
  cortes <- c(35.5, 37, 38.5, 39.5, 40.5)
  corte <- cortes[which.min(sapply(cortes, function(k)
    scr(res[semanas < k]) + scr(res[semanas > k])))]
  hoja <- ifelse(semanas < corte, mean(res[semanas < corte]),
                 mean(res[semanas > corte]))
  ajuste <- ajuste + 0.5 * hoja               # tasa de aprendizaje 0,5
}
```

???
Las dos líneas resaltadas son el método: residuo y fracción del árbol. `ajuste` empieza en la media. El bloque completo está en la sección 3. Transición: predigan un caso.

## ¿Cuánto predice para 39 semanas después de tres rondas? {.pregunta etiqueta="R7 · Interpretar" fuente="Datos ilustrativos"}

La tercera ronda corta en 35,5, con hoja derecha 0,079.

::: respuesta
3,033 + 0,5 × 0,317 + 0,5 × 0,242 + 0,5 × 0,079 = 3,352 kg. Se observó 3,3 kg.
:::

???
El programa de tres rondas está en la sección 3. Transición: ¿más rondas siempre ayudan?

## Con árboles de tres niveles, más rondas empeoran el error {fuente="R, xgboost, tasa 0,3; validación cruzada en entrena"}

| Profundidad | 30 rondas | 100 rondas | 300 rondas |
|---:|---:|---:|---:|
| 1 (tocones) | 414 g | 411 g | 412 g |
| 3 | 419 g | 431 g | 452 g |

> Sobreajuste: ajusta tanto los datos de ajuste que predice peor los nuevos.

???
Entre 36 combinaciones, ambos lenguajes escogieron tasa 0,3, profundidad 1 y 100 rondas: R 411 g y Python 414 g; son implementaciones distintas y el capítulo no aisló qué opción lo explica. Transición: qué es una suma de tocones.

## Un boosting de tocones es un modelo aditivo en escalones {.idea fuente="Wasserman (2006), p. 103"}

Cada tocón mira una sola variable: no hay interacciones, como en el GAM del capítulo 13.

???
Que la validación prefiera tocones sugiere que aquí no hay interacciones que valga la pena perseguir con estos datos. Transición: ya hay seis candidatos.

# Comparar sin fugas {seccion=sec4}

> ¿Qué diferencia entre dos modelos es más que la suerte de los casos que tocaron?

## Entrenar, validar y probar son tres papeles {fuente="R; vecinos, RECM en gramos"}

| Vecinos | Mismos datos | Validación cruzada | Prueba |
|---|---:|---:|---:|
| k = 1 | 70,2 | 588,3 | 567,5 |
| k = 20 | 419,2 | 442,7 | 423,6 |

- Entrenamiento ajusta; validación escoge; prueba mide una sola vez

???
Preguntar cuál cifra creerían. La primera premia copiar. La segunda sirve para escoger, pero la del ganador sale optimista. Solo la prueba, si no escogió nada, vale como error en casos nuevos. Transición: el orden de trabajo.

## El orden que evita la fuga

::: flujo {.paso}
1. **Apartar** — los casos de evaluación
2. **Repartir** — los de ajuste en pliegues
3. **Escoger** — los ajustes por validación cruzada
4. **Reajustar** — con todos los de ajuste
5. **Medir** — una vez, con intervalos
:::

::: warn [«Prueba» no está intacta]
El capítulo 13 ya comparó percentiles en esos 2 000 casos.
:::

???
Es el R5 del material: se puede pedir el orden antes de revelar. «Calibra» queda para el capítulo 15. Transición: un programa que rompe el orden.

## Este programa corre. ¿Dónde está la fuga? {.pregunta etiqueta="R3 · Encontrar el error"}

```r Escoger la profundidad de un árbol
e <- d[d$parte == "entrena", ]; p <- d[d$parte == "prueba", ]
errores <- sapply(1:8, function(h)
  sqrt(mean((p$peso - predict(ajusta(h), p))^2)))
mejor <- which.min(errores)
cat("Profundidad", mejor, "- error en nacimientos nuevos:",
    round(errores[mejor]), "g\n")
```

::: respuesta
La profundidad se escoge mirando «prueba» y el error del ganador se informa como de casos nuevos. Sale 4 con 409 g; la validación escoge 5, con 411 g.
:::

???
Aquí la diferencia es chica; con cientos de configuraciones y menos casos puede no serlo. Transición: con la prueba limpia, ¿cómo se compara?

## Todos predicen los mismos casos; se remuestrean casos {fuente="Capítulo 14, sección 4"}

::: definicion [Bootstrap pareado]
Se sortean casos con reemplazo y en cada remuestra se calculan las dos medidas sobre los mismos casos; el intervalo es el de su diferencia.
:::

- Recoge la suerte de los casos de prueba
- No recoge cuánto cambiaría el modelo con otra muestra de ajuste

???
No se sortean errores sueltos de cada modelo. Transición: la tabla.

## Una remuestra repite casos completos, cada uno con sus dos errores {fuente="Datos ilustrativos; errores en gramos"}

| Casos | Errores de A | Errores de B | RECM de B − A |
|---|---|---|---:|
| 1, 2, 3, 4 | 100, −300, 200, −400 | 150, −250, 300, −450 | 33,3 |
| 1, 1, 3, 4 | 100, 100, 200, −400 | 150, 150, 300, −450 | 56,0 |

???
El 1 salió dos veces y el 2 ninguna. Miles de remuestras y percentiles 2,5 y 97,5. Transición: la tabla.

## El GAM queda primero en validación y en prueba {fuente="R; entrena y prueba de 2 000 casos cada una"}

| Modelo | Validación | Prueba | Menos GAM, IC 95 % |
|---|---:|---:|---|
| Media | 545,9 | 527,4 | 108 a 155 |
| Lineal | 411,7 | 400,0 | 1,2 a 5,5 |
| **GAM** | **408,8** | **396,6** | referencia |
| Vecinos | 442,7 | 423,6 | 19,5 a 34,7 |
| Árbol | 426,4 | 411,1 | 9,6 a 19,3 |
| Bosque | 423,3 | 405,8 | 5,5 a 13,1 |
| Boosting | 411,4 | 398,1 | −0,6 a 3,6 |

???
Todo en gramos. Compare dentro de cada columna. Saber las siete variables baja el error de 527 a unos 400 g. Transición: verlo en una figura.

## Solo el boosting de tocones no se separa del GAM {.plena fuente="NCHS 2024; prueba, 2 000 casos"}

![Gramos de error sobre el GAM](../recursos/cap14/fig-dif.json){alto=420}

???
Preguntar qué modelos cruzan la línea. Incluso el lineal queda a unos 3 g. Transición: cómo se escribe esto.

## ¿Qué informe dice lo que los datos permiten? {.pregunta etiqueta="R4 · Comparación"}

**A.** «El GAM es mejor que el boosting, 396,6 contra 398,1 g».

**B.** «El GAM erró 1,5 g menos (IC 95 %: −0,6 a 3,6)».

::: respuesta
El B. El intervalo admite ventaja para cualquiera; dos cifras sin incertidumbre no dicen si se repetiría.
:::

???
Regla del curso: diferencia con su intervalo. Transición: la frase de la sección.

## En este problema, lo más complejo no ganó {.idea}

Con estas siete variables, ninguno de los modelos probados baja mucho de los 400 g.

???
No es una ley: es este problema, estas variables y estos casos. Transición: pediatría no quiere el promedio.

# El percentil 10 {seccion=sec5}

> Si un método promete el percentil 10, ¿quién garantiza que deje abajo al 10 %?

## Un bosque también dice cómo se reparten los casos parecidos {fuente="ranger, predict.ranger, Details (método de Meinshausen)"}

::: flujo {.paso}
1. **Ubicar** — la hoja del caso nuevo en cada árbol
2. **Ponderar** — por igual los casos de esa hoja
3. **Promediar** — las ponderaciones entre árboles
4. **Leer** — el primer peso con acumulada 0,10
:::

???
Las ponderaciones suman 1. ranger ahorra memoria guardando un valor al azar por hoja y árbol, sorteado con el generador de R: por eso set.seed además de seed. scikit-learn no trae bosque de cuantiles. Transición: el código.

## Dos árboles, seis casos: ¿cuál es el percentil 10? {.pregunta etiqueta="R2 · Predecir" fuente="Datos ilustrativos"}

La hoja del árbol 1 trae A, B y C; la del árbol 2, B, C, D y E. Pesos: 2,2; 2,6; 3,1; 3,3; 3,4 y 3,6 kg.

::: respuesta
Ponderaciones 0,167; 0,292; 0,292; 0,125; 0,125 y 0. La acumulada llega a 0,10 en A (2,2 kg) y a 0,50 en C (3,1 kg).
:::

???
En cada hoja se reparte por igual y se promedia entre árboles. Transición: con los nacimientos.

## El percentil 10 deja abajo el 9,1 % de «prueba»

```r ranger con quantreg {resaltar=1-2}
set.seed(2027)                        # los cuantiles usan el azar de R
bosque <- ranger(f, e, num.trees = 500, mtry = 7, min.bucket = 20,
                 quantreg = TRUE, seed = 2027, num.threads = 2)
#> Prueba: pinball 67.00, bajo p10 9.1 % (IC 95 %: 7.9 a 10.4 %)
#> Por semanas: 7.1 7.8 10.5 9.2
#> En los propios datos de ajuste: 5.9 %
```

???
Grupos: menos de 37, 37 y 38, 39, 40 o más. El spline del capítulo 13 dio pinball 66,41 y cobertura 9,7 %; la diferencia, 0,59 (IC −0,79 a 1,89): no se distinguen. Transición: el tamaño de la hoja.

## Por grupos, la proporción bajo el percentil va de 7,1 % a 10,5 % en R {fuente="Prueba, 2 000 casos; grupos de menos de 37, 37 y 38, 39, y 40 o más semanas"}

| Grupo | R | Python |
|---|---:|---:|
| Todos | 9,1 % | 9,2 % |
| Menos de 37 | 7,1 % | 6,5 % |
| 37 y 38 | 7,8 % | 8,0 % |
| 39 | 10,5 % | 10,9 % |
| 40 o más | 9,2 % | 9,0 % |

???
Los prematuros son 168 casos: poca precisión para hablar de ellos. Python usa las ponderaciones completas. Con las ponderaciones completas y los mismos árboles, R da 9,0 % y pinball 66,89. Transición: de qué depende.

## Con hoja de 1, los datos de ajuste dicen 0 % y la validación 14,8 % {.plena fuente="R, ranger; 500 árboles, mtry 7"}

![Cobertura según el tamaño de hoja](../recursos/cap14/fig-hoja.json){alto=420}

???
Preguntar antes: ¿con qué hoja se aleja más del 10 %? Menor pinball en 20 casos (72,11), con 10,5 % en validación y 5,9 % en ajuste. Laboratorio R9 en la sección 5. Transición: acertar el total no basta.

## Acertar la cobertura total no muestra lo que pasa en un subgrupo {fuente="R, ranger; validación cruzada"}

- Con hojas de 50 a 200 la cobertura total queda cerca del 10 %
- La pinball sube: 72,93 con 50 y 80,23 con 200
- Con hoja de 200, prematuros muy distintos reciben casi el mismo percentil
- Más del 20 % de ellos queda debajo

???
Los menores de 34 semanas y los de 34 a 36 tienen medianas del percentil de unos 1 970 g. Transición: ¿qué se puede firmar?

## «El modelo garantiza que solo 1 de cada 10 pesará menos». ¿Se firma? {.pregunta etiqueta="R8 · Criterio"}

::: respuesta
No. El 9,1 % resume 2 000 casos de una población y un año, y por grupos se aparta más. Para una garantía con supuestos explícitos está la predicción conforme (capítulo 15).
:::

???
No adelantar el método. Transición: la coordinadora pide saber en qué se fija el bosque.

# Importancia y costo {seccion=sec6}

> Si una variable tiene importancia cero, ¿quiere decir que no importa?

## Se revuelven las semanas y el árbol yerra mucho más {fuente="Datos ilustrativos; árbol con corte en 37"}

- Con sus semanas, la RECM del árbol es 0,187 kg
- Semanas revueltas entre los casos: 40, 39, 38, 36, 41, 35
- El mismo árbol, sin reajustar: 0,837 kg
- Importancia de las semanas: 0,650 kg

???
Barajar el sexo no cambiaría nada: el árbol no pregunta por él. Transición: la definición.

## La importancia es cuánto sube el error al barajar una columna {fuente="scikit-learn, permutation_importance"}

- El modelo queda igual: no se vuelve a ajustar
- Se baraja una columna entre los casos de «prueba», 30 veces
- Se mide cuántos gramos sube la RECM
- No es una prueba de hipótesis: no da un p-valor

???
La idea de barajar viene del capítulo 2. Transición: qué sale.

## Barajar varias columnas juntas es cambiar una línea

```r Importancia por permutación {resaltar=6}
importancia <- function(m, columnas, veces = 30) {
  set.seed(2027)
  mean(replicate(veces, {
    z <- p
    orden <- sample(nrow(z))
    z[columnas] <- z[orden, columnas]     # se barajan juntas
    recm(m, z)
  })) - recm(m, p)
}
```

???
`p` es «prueba» y `recm` está definida en la sección 6. Se barajan juntas las columnas pedidas: importa en la lámina siguiente. Transición: qué sale.

## Las semanas dominan, y una copia de ellas les quita parte {.plena fuente="R, ranger; prueba. La segunda medición es inventada"}

![Importancia por permutación](../recursos/cap14/fig-imp.json){alto=400}

???
Cae de 226 a 199 g sin que la gestación deje de importar: el modelo reparte su uso. Barajar las dos juntas devuelve 226 g. Al barajar una sola también aparecen combinaciones raras. Transición: la barra que no se ve.

## «Fuma» vale 0,0 g. ¿Qué frase es falsa? {.pregunta etiqueta="R3 · Encontrar el error"}

- A. Este bosque no usa esa columna
- B. Fumar no afecta el peso al nacer

::: respuesta
La B. La conclusión habla del mundo y no del modelo: con tabaco, el peso medio fue unos 186 g menor a igualdad de lo demás (capítulo 13).
:::

???
Ningún árbol corta por esa columna: con 39 fumadoras y hojas de 20, otra variable gana en la raíz y abajo casi nunca quedan 20 juntas. En el GAM, barajarla sube el error apenas 1,7 g. Transición: la frase para recordar.

## La importancia mide aporte al error, no tamaño de un efecto ni causa {.idea}

???
Pedir que la escriban. Transición: una variable muy importante que quizá no esté disponible.

## El hospital quiere usar el modelo en la semana 20. ¿Qué pasa con las semanas al parto? {.pregunta etiqueta="R2 · Predecir"}

Su importancia es de 226 g.

::: respuesta
En la semana 20 no se conocen. La precisión medida no se tendrá: hay que ajustar y evaluar un modelo sin esa variable.
:::

???
Una variable del futuro es otra forma de engañarse. Transición: cuándo quedarse con el GAM.

## Por defecto, el GAM: aquí el bosque no compra nada {columnas=1:1}

### GAM del capítulo 13
- 32 coeficientes y tres curvas con banda
- Se discute con un médico

|||

### Bosque
- 500 árboles de unas 76 hojas
- Vale probarlo con muchas variables, interacciones difíciles de escribir o muchos datos

???
Regla: se cambia solo si en casos apartados baja el error, con un intervalo que deje el cero fuera y por una cantidad que importe. Comprobarlo con el protocolo de la sección 4. Transición: repaso por encargos.

## ¿Qué herramienta para cada encargo? Sobra una {.pregunta etiqueta="R6 · Emparejar"}

1. Mostrar cómo cambia el peso medio con cada variable, con banda
2. Una regla de pocas preguntas que se siga en papel
3. El percentil 10 sin escribir una fórmula
4. En qué variables se apoya un modelo sin coeficientes

*Árbol poco profundo · Importancia por permutación · Vecinos · GAM · Bosque de cuantiles*

::: respuesta
1 GAM · 2 árbol · 3 bosque de cuantiles · 4 importancia. Sobran los vecinos.
:::

???
Dos minutos en parejas. Transición: volver a la apuesta del comienzo.

## Lo que se llevan hoy {.cierre}

- No conviene cambiar: el bosque erró 9,2 g más y el boosting 1,5 g más (IC −0,6 a 3,6)
- Se perderían las curvas que se pueden discutir
- Los ajustes se escogen sin mirar los casos de evaluación
- Un percentil no trae garantía de cobertura y una importancia no es un efecto

???
Volver a las apuestas del tablero. Nada de esto dice cómo les iría en Colombia ni con otras variables. Tarea: el taller 14 y lo marcado «Para la casa».
