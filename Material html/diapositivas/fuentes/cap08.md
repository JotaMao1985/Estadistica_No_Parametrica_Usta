---
modulo: ../../08_ENP_Bloques.html
salida: ../08_ENP_Bloques.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 230
---

<!--
  Capítulo 8 · Bloques. 230 minutos en clase, con el reparto de la portada del capítulo: sección 1
  (30 min), 2 (75), 3 (35), 4 (45), 5 (30) y 6 (15); quedan 10 para preguntas. Incluye el tiempo de
  trazas, laboratorio y actividades. Lo plegado en el capítulo no se proyecta.

  El arco:
  · La pregunta: los departamentos difieren muchísimo en cesáreas. ¿El régimen de la madre los
    ordena igual dentro de cada uno, y qué permite decir eso?
  · Lo que hace falta: comparar dentro del bloque (1), medir qué tan raro es el acuerdo (2),
    aplicarlo y saber qué no dice (3), usar un orden previsto (4), respuestas de sí o no (5) y
    auditar un análisis (6).
  · La respuesta: en los 25 departamentos el contributivo fue el más alto (W = 0,87; mediana de 18
    puntos frente al no asegurado). Es una descripción, no una causa.
-->

## ¿El régimen de afiliación ordena igual las cesáreas en departamentos muy distintos? {.gancho etiqueta="La pregunta de hoy"}

Nacidos en 2024, por departamento de residencia y régimen de la madre.

???
Pedir una apuesta por escrito: qué régimen tendrá más cesáreas y en cuántos de los 25 departamentos. Guardarlas para el cierre. Transición: antes de mirar los datos, un problema pequeño.

# Por qué bloquear {seccion=sec1 icono=fa-motorcycle}

> Si una aplicación es la más lenta en los tres barrios, ¿por qué una prueba puede no notarlo?

## El barrio mueve unos 40 minutos; la aplicación, entre 6 y 9

| Barrio | A | B | C |
|---|---:|---:|---:|
| Norte | 12 | 15 | 18 |
| Centro | 31 | 33 | 40 |
| Sur | 52 | 58 | 61 |

<small>Minutos de entrega. Datos ilustrativos.</small>

???
Sección 1, 30 minutos. Que bajen por una columna y después recorran una fila. Transición: ¿cómo quitar el barrio?

## Con rangos dentro del barrio, las sumas pasan de 12, 15, 18 a 3, 6, 9 {columnas=1:1}

| Juntos | A | B | C |
|---|---:|---:|---:|
| Norte | 1 | 2 | 3 |
| Centro | 4 | 5 | 6 |
| Sur | 7 | 8 | 9 |
| Suma | 12 | 15 | 18 |

|||

| Dentro | A | B | C |
|---|---:|---:|---:|
| Norte | 1 | 2 | 3 |
| Centro | 1 | 2 | 3 |
| Sur | 1 | 2 | 3 |
| Suma | 3 | 6 | 9 |

???
A la izquierda, casi todo lo que muestran los rangos es el barrio. A la derecha cada fila se compara consigo misma. Eso es lo que gana el bloque.

## El bloque agrupa lo que se parece; el tratamiento es lo que se compara

- **Bloque:** el barrio, con tres medidas que comparten algo
- **Tratamiento:** la aplicación
- Se pide que los bloques sean independientes entre sí
- Dentro del bloque se espera que las medidas se parezcan

???
Preguntar qué otra cosa puede ser un bloque: persona, día, caso evaluado. Transición: dos análisis de los mismos nueve números.

## Kruskal-Wallis no ve nada donde Friedman ve el mismo orden tres veces {columnas=3:2}

```r Los mismos nueve tiempos {resaltar=3-4}
x <- matrix(c(12, 15, 18, 31, 33, 40, 52, 58, 61),
            nrow = 3, byrow = TRUE)
kruskal.test(list(x[, 1], x[, 2], x[, 3]))  # ignora el barrio
friedman.test(x)                            # dentro del barrio
```

|||

| Prueba | Estadístico | p |
|---|---:|---:|
| Kruskal-Wallis | 0,80 | 0,670 |
| Friedman | 6,00 | 0,050 |

???
En Python: `kruskal(*x.T)` y `friedmanchisquare(*x.T)`. Ese 0,050 es aproximado; en la sección 2 sale el exacto. Transición: ¿por qué difieren tanto?

## ¿Qué le pasa a Friedman si a todo un barrio se le suman 20 minutos? {.pregunta etiqueta="R2 · Predecir"}

Y a Kruskal-Wallis, ¿qué le pasa?

::: respuesta
Friedman no cambia: el orden dentro de la fila es el mismo. Kruskal-Wallis sí, porque mezcla las nueve cifras.
:::

???
Que respondan antes de abrir el laboratorio. Transición: ahora con ocho bloques.

## Al separar los bloques, Kruskal-Wallis pierde la señal y Friedman no

Ocho bloques, tres tratamientos, diferencia entre tratamientos de 1,5.

| Diferencia entre bloques | p de Kruskal-Wallis | p de Friedman |
|---|---:|---:|
| Ninguna | 0,0025 | 0,0076 |
| Control en 1 | 0,85 | 0,0076 |

<small>Fuente: laboratorio R9 de la sección 1. Datos ilustrativos; p-valores por ji-cuadrado.</small>

???
Abrir el laboratorio R9 en vivo: primero mover la diferencia entre tratamientos y después la de bloques. Pedir la predicción antes de mover el segundo control.

## Analizar bloques como grupos independientes es el error de este capítulo {.idea}

Es tratar datos pareados como dos muestras, ahora con tres o más columnas.

???
Recordar el capítulo 4. Transición: ¿cómo se mide el acuerdo entre filas?

# Friedman y su nula exacta {seccion=sec2}

> Si dentro de cada bloque el orden fuera puro sorteo, ¿qué tan raro sería que los tres coincidieran?

## Las sumas son 3, 6 y 9; sin diferencia, cada una rondaría 6

- Cada fila reparte 1 + 2 + 3 = 6 puntos; las tres filas, 18
- Repartidos por igual, 6 por columna
- Distancias al centro: −3, 0 y 3
- \(S=9+0+9=18\)

???
Sección 2, 75 minutos. Hacer los rangos de los barrios en el tablero. Transición: ¿18 es mucho?

## Con dos bloques, solo 1 de 6 casos llega al máximo {columnas=1:1}

| Segundo bloque | Sumas | S |
|---|---|---:|
| 123 | 2, 4, 6 | 8 |
| 132 | 2, 5, 5 | 6 |
| 213 | 3, 3, 6 | 6 |
| 231 | 3, 5, 4 | 2 |
| 312 | 4, 3, 5 | 2 |
| 321 | 4, 4, 4 | 0 |

|||

- El primer bloque se deja en 123
- Máximo: \(p=1/6=0{,}167\)
- Con dos bloques no se puede rechazar al 5 %

???
Que llenen la tabla antes de mostrarla. Cambiar los nombres de las columnas no cambia S, por eso se fija el primero. Transición: ahora los tres barrios.

## Con tres barrios, p = 1/6 × 1/6 = 1/36 = 0,028 {.dato cifra="6 de 216"}

La segunda y la tercera fila deben repetir el orden de la primera.

???
Son 6 de las 6 × 6 × 6 = 216 tablas. Los rangos nunca cambian de fila: mover valores entre bloques destruiría el diseño.

## El estadístico Q es esa suma S en otra escala

$$Q=\frac{12}{bk(k+1)}\,S,\qquad S=\sum_{j=1}^{k}\left(R_j-\frac{b(k+1)}{2}\right)^2$$

- \(b\) bloques, \(k\) tratamientos, \(R_j\): suma de rangos de la columna \(j\)
- En los barrios: \(Q=(12/36)\cdot18=6\)
- Contar con \(S\) o con \(Q\) da el mismo p-valor

<small>Fuente: Conover (1999), p. 370.</small>

???
La escala permite comparar con una ji-cuadrado cuando hay muchos bloques.

## El programa cuenta las 216 tablas y halla las mismas 6 {columnas=3:2}

```r Todas las tablas {resaltar=5-6}
x <- matrix(c(12,15,18, 31,33,40, 52,58,61), 3, byrow = TRUE)
o <- rbind(c(1,2,3), c(1,3,2), c(2,1,3),
           c(2,3,1), c(3,1,2), c(3,2,1))
idx <- expand.grid(1:6, 1:6, 1:6)
S <- apply(idx, 1, function(i) sum((colSums(t(sapply(1:3,
  function(b) rank(x[b, ])[o[i[b], ]]))) - 6)^2))
cat(sum(S >= 18), "de", length(S), "\n")
#> 6 de 216
```

|||

- Los rangos nunca cambian de fila
- 18 es la \(S\) observada
- Solo llegan las tablas con el mismo orden en las tres filas

???
Insistir en qué se permuta: dentro del bloque. Mover valores entre filas destruiría el diseño. Transición: comparemos con lo que imprime el programa.

## friedman.test da 0,050 y no 0,028: no cuenta tablas {.idea}

Compara \(Q\) con una ji-cuadrado de 2 grados de libertad.

???
Aquí casi duplica la probabilidad exacta. Transición: ¿siempre se equivoca hacia arriba?

## La aproximación falla en los dos sentidos

| Q | Exacta | Ji-cuadrado |
|---|---:|---:|
| 0,667 | 0,944 | 0,717 |
| 2 | 0,528 | 0,368 |
| 2,667 | 0,361 | 0,264 |
| 4,667 | 0,194 | 0,097 |
| 6 | 0,028 | 0,050 |

<small>Fuente: cálculo propio con las 216 tablas, k = 3 y b = 3.</small>

???
SciPy pide más de 10 sujetos y más de 6 muestras repetidas para confiar en su p-valor. Con tablas pequeñas se enumera o se permuta.

## Los empates dentro de la fila se corrigen y Q crece

$$Q_c=\frac{Q}{1-\dfrac{\sum(t^3-t)}{bk(k^2-1)}}$$

Cuatro filas con un empate: \(Q=3{,}875\) y \(Q_c=3{,}875/(1-6/96)=4{,}133\).

???
Filas: (21, 25, 30), (40, 38, 47), (15, 15, 19), (33, 36, 35). `friedman.test` y `friedmanchisquare` hacen el ajuste solos; p = 0,1266. Transición: les toca.

## ¿Cuáles son las sumas de rangos de A, B y C? {.pregunta etiqueta="R1 · Traza"}

| Bloque | A | B | C |
|---|---:|---:|---:|
| 1 | 7 | 9 | 4 |
| 2 | 12 | 15 | 15 |
| 3 | 3 | 8 | 6 |
| 4 | 10 | 11 | 5 |

::: respuesta
6, 11,5 y 6,5. En el bloque 2, los dos valores de 15 reciben 2,5 cada uno.
:::

???
Tres minutos. Cada fila reparte 1 + 2 + 3 = 6: sirve para revisar. La traza completa es el R1 de la sección 2.

## W de Kendall dice cuánto coinciden los bloques {columnas=1:1}

$$W=\frac{Q}{b(k-1)}$$

|||

- Con la tabla copiada, \(Q\) pasa de 6 a 12: no mide el efecto
- En los barrios, \(W=6/(3\cdot2)=1\)
- Vale 1 si todos ordenan igual, sin empates
- Vale 0 si las sumas de rangos son iguales
- No dice por cuántos minutos o puntos difieren
- No es la tau de Kendall del capítulo 7

<small>Fuente: Conover (1999), p. 382.</small>

???
Q crece con el número de bloques, por eso no sirve como tamaño del efecto. Las unidades se informan con las diferencias dentro del bloque.

## Una tabla de 4 bloques se copia: ahora son 8. ¿Qué pasa con Q y con W? {.pregunta etiqueta="R2 · Predecir"}

- Q queda igual y W se duplica
- Q y W se duplican
- Q y W quedan igual
- Q se duplica y W queda igual

::: respuesta
Q se duplica y W queda igual: cada desviación se duplica, su cuadrado se multiplica por 4 y \(b\) se duplica.
:::

???
Transición: ¿qué pasa en el otro extremo, con solo dos tratamientos?

## Con dos columnas, Friedman es la prueba del signo

Ocho personas: una sube, cinco bajan y dos quedan igual.

$$Q=\frac{(1-5)^2}{6}=2{,}67$$

Es el cuadrado de la z del signo. No es la prueba de rangos con signo, que usa además el tamaño.

<small>Fuente: Conover (1999), p. 367.</small>

???
Con k = 2 cada fila solo dice cuál valor fue mayor. Con la fórmula de Q: sumas 11 y 7, centro 9, S = 8 y Q = 12·8/36. La derivación está plegada en la sección 2 del capítulo.

## Ocho personas: Friedman da 0,10 y el signo exacto, 0,22 {columnas=3:2}

```r Antes y después {resaltar=3,6}
antes   <- c(5, 7, 9, 4, 6, 8, 3, 6)
despues <- c(3, 8, 6, 4, 2, 5, 1, 6)
friedman.test(cbind(antes, despues))$p.value
d <- despues - antes
c(sum(d > 0), sum(d < 0), sum(d == 0))
binom.test(sum(d > 0), sum(d != 0))$p.value
```

|||

- Sube 1, bajan 5, empatan 2
- Friedman: 0,1025, aproximado
- Signo exacto: 0,2188
- Con empates quedan fuera los bloques empatados

<small>Datos ilustrativos.</small>

???
SciPy `friedmanchisquare` pide tres muestras o más: con dos no corre. Transición: a los datos reales.

# Cesáreas por departamento {seccion=sec3 icono=fa-hospital}

> ¿El orden entre regímenes se repite departamento por departamento?

## Cada departamento es un bloque y cada régimen, un tratamiento

- Nacidos vivos de 2024, por departamento de residencia y régimen
- Respuesta: porcentaje de nacidos por cesárea
- Cada fila del registro es un nacido: unos gemelos cuentan dos veces
- Entran los 25 departamentos con 100 nacidos o más en cada casilla

<small>Fuente: Departamento Administrativo Nacional de Estadística: www.dane.gov.co</small>

???
Sección 3, 35 minutos. Un bloque a mano: Antioquia, 45,6 %, 38,2 % y 39,8 %, rangos 3, 1 y 2. Quedan fuera Amazonas, Caquetá, Chocó, Guainía, Guaviare, Quindío, San Andrés y Vaupés, por pocos no asegurados. Transición: mirar antes de probar.

## El contributivo queda arriba en los 25 departamentos {.plena fuente="DANE, Estadísticas Vitales 2024"}

![Porcentaje de cesáreas por departamento y régimen](recursos/cap08/fig-cesareas.json){alto=450}

???
Un minuto de silencio. Preguntar: ¿dónde se cruzan los rombos y los cuadrados? Las diferencias entre departamentos son enormes: eso es lo que el bloque saca de en medio.

## Friedman da Q = 43,28 con 2 grados de libertad y W = 0,87 {columnas=3:2}

```r Sobre la tabla de porcentajes {resaltar=1-2}
fr <- friedman.test(pct)   # 25 filas, 3 columnas
fr$statistic / (nrow(pct) * (ncol(pct) - 1))
cat("Sumas de rangos:", colSums(t(apply(pct, 1, rank))), "\n")
#> Sumas de rangos: 75 46 29
```

|||

| Diferencia | Mediana | De … a |
|---|---:|---|
| Contrib. − subs. | 11,1 | 3,1 a 27,0 |
| Subs. − no aseg. | 7,7 | −4,8 a 16,7 |
| Contrib. − no aseg. | 18,1 | 5,9 a 35,9 |

???
75 es la suma máxima posible. Las diferencias van en puntos porcentuales, dentro de cada departamento. Sin un departamento, W queda entre 0,86 y 0,89; con los 32 que tienen algún no asegurado (todos menos San Andrés, contando a Bogotá), 0,81.

## La diferencia típica entre contributivo y no asegurado es de 18 puntos {.dato cifra="18 puntos" fuente="DANE, Estadísticas Vitales 2024. Mediana en 25 departamentos"}

W dice cuánto se repite el orden; los puntos dicen cuánto separa.

???
Transición: ¿y el p-valor de 4 por 10 a la menos 10? Antes, una pregunta incómoda.

## Estos 25 departamentos no se sortearon. ¿Qué significa el p-valor? {.pregunta etiqueta="R7 · Interpretar"}

Responda en una frase, sin fórmulas.

::: respuesta
Si dentro de cada departamento las tres etiquetas fueran intercambiables, casi nunca saldría un orden tan repetido. No generaliza ni mide causas.
:::

???
No hay población mayor de departamentos y los nacidos son los del año, no una selección. La ji-cuadrado da 4 × 10⁻¹⁰: un orden así no sale de un sorteo de etiquetas. No dice por qué ocurre.

## Las cuatro inversiones son compatibles con la variación de un conteo

| No asegurado − subsidiado | Puntos | Intervalo aprox. 95 % |
|---|---:|---|
| Antioquia | 1,6 | −0,9 a 4,0 |
| Cauca | 4,8 | −3,3 a 12,9 |
| Risaralda | 3,1 | −2,7 a 8,9 |
| Vichada | 0,5 | −5,0 a 5,9 |

> Que el intervalo incluya el cero no prueba que las proporciones sean iguales.

???
Friedman no usa el tamaño de las casillas, que va de 100 a 37 923 nacidos. El intervalo supone que los nacidos son realizaciones de una proporción estable.

## ¿Cuál de los dos párrafos se sostiene con estos datos? {.pregunta etiqueta="R4 · Comparación"}

**A.** «Estar en el contributivo eleva el porcentaje de cesáreas (p < 0,001)».

**B.** «En los 25 departamentos, el contributivo tuvo el mayor porcentaje de cesáreas (W = 0,87)».

::: respuesta
La B: describe lo observado. Le falta decir cuántos puntos; la A convierte una asociación en causa.
:::

???
La cesárea depende de edad, antecedentes, embarazo, institución y preferencia; la afiliación, del empleo y el ingreso. Hacer el R7 de la periodista.

## Un orden repetido no es una causa {.idea}

La tabla muestra que dos cosas van juntas dentro de los departamentos.

???
Transición: hasta aquí cualquier orden de las columnas daba lo mismo. ¿Y si se esperaba uno?

# Page: un orden previsto {seccion=sec4 icono=fa-stairs}

> Si se esperaba un orden antes de ver los datos, ¿por qué usar una prueba que lo ignora?

## Friedman daría el mismo Q si el orden saliera al revés {columnas=1:1}

| Filas (baja, media, alta) | Rangos |
|---|---|
| 12, 15, 19 | 1, 2, 3 |
| 20, 27, 24 | 1, 3, 2 |
| 8, 11, 14 | 1, 2, 3 |
| 31, 29, 36 | 2, 1, 3 |

|||

- Antes de medir: la respuesta crece con la dosis
- Sumas: 5, 8 y 11
- Hace falta una cifra grande solo si las sumas crecen en ese orden

<small>Datos ilustrativos.</small>

???
Sección 4, 45 minutos. Preguntar qué daría Friedman con las sumas 11, 8 y 5.

## L multiplica cada suma por su puesto previsto

$$L=1\cdot5+2\cdot8+3\cdot11=54$$

- Sin tendencia rondaría 48
- Lo máximo posible es 56
- Solo los \(L\) grandes apoyan la predicción: una cola

???
El orden se fija antes de mirar los datos. Es la versión en bloques de la idea de Jonckheere-Terpstra del capítulo 7.

## Solo 33 de 1296 tablas llegan a 54: p = 0,0255 {columnas=1:1}

| Orden del paciente | Aporte |
|---|---:|
| 123 | 14 |
| 132 o 213 | 13 |
| 231 o 312 | 11 |
| 321 | 10 |

|||

- Los cuatro en 123: 1
- Uno pierde 1 punto: 4 × 2 = 8
- Dos pierden 1 punto: 6 × 4 = 24

???
Se pueden perder a lo sumo 2 puntos frente a 56. Que hagan la cuenta antes de mostrar los tres renglones.

## Con muchos bloques no se cuenta: se usa z

$$L=\sum_{j=1}^{k}j\,R_j \qquad z=\frac{L-bk(k+1)^2/4}{\sqrt{bk^2(k+1)(k^2-1)/144}}$$

- En el ejemplo: media 48, varianza 8, \(z=6/\sqrt{8}=2{,}12\)

<small>Fuente: Conover (1999), pp. 380-381.</small>

???
Sin empates, L crece con la correlación de Spearman media entre los rangos de cada bloque y el orden previsto.

## ¿Cuánto aporta cada paciente y cuánto suma L? {.pregunta etiqueta="R1 · Traza"}

Filas (baja, media, alta): 40, 43, 47 · 35, 33, 38 · 28, 31, 30 · 50, 56, 55.

::: respuesta
Aportan 14, 13, 13 y 13. L = 53. El máximo por bloque es 14.
:::

???
Tres minutos en el cuaderno: rango por puesto previsto y suma.

## Friedman se queda en 0,11; Page da cerca de 0,026 {columnas=3:2}

```r Con la alternativa de una cola {resaltar=4}
library(PMCMRplus)
x <- matrix(c(12,15,19, 20,27,24, 8,11,14, 31,29,36),
            4, byrow = TRUE)
pageTest(x, alternative = "greater")$p.value
#> [1] 0.02591496
```

|||

- En `pageTest`, por defecto, dos colas
- Escriba siempre `"greater"`
- El orden previsto es el de las columnas

<small>Fuente: Pohlert (2026), pageTest.</small>

???
El exacto es 0,0255; pageTest usa la z con corrección de continuidad. En Python, `page_trend_test(x)` ya es de una cola.

## Más estudios de la madre, más controles: el orden se ve línea por línea {.plena fuente="DANE, Estadísticas Vitales 2024. 27 departamentos"}

![Porcentaje con ocho consultas o más, por nivel educativo](recursos/cap08/fig-controles.json){alto=440}

???
La predicción estaba escrita antes de abrir la base. La OMS recomienda al menos ocho contactos prenatales (2016). Entran los departamentos con 100 nacidos o más en los cinco niveles.

## 22 de 27 departamentos siguen el orden exacto {.dato cifra="0,96" fuente="DANE, Estadísticas Vitales 2024. Spearman media con el orden previsto"}

L = 1475 de un máximo de 1485. Entre profesional y primaria, mediana de 36 puntos.

???
En un informe basta p < 0,0001. Sin un departamento, la correlación media queda entre 0,96 y 0,98. Los departamentos no son muestra y la educación no se sortea.

## Alguien mira las medianas, ordena las columnas y corre Page. ¿Cuál es el problema? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
El orden salió de los mismos datos que se prueban. La nula supone un orden fijado de antemano.
:::

???
Con datos así de claros, Friedman también rechaza; Page contesta la pregunta que se hizo: si el porcentaje sube.

## El orden previsto se escribe antes de abrir la base {.idea}

Y la prueba es de una cola.

???
Transición: ¿y si la respuesta es solo acierto o fallo?

# La Q de Cochran {seccion=sec5 icono=fa-check-double}

> Tres programas revisan las mismas imágenes y solo se anota acierto o fallo. ¿Cómo se comparan?

## Con ceros y unos, ordenar la fila casi solo da empates

| Imagen | A, B, C | Rangos |
|---|---|---|
| Aciertan A y B | 1, 1, 0 | 2,5; 2,5; 1 |
| Aciertan los tres | 1, 1, 1 | 2; 2; 2 |

???
Sección 5, 30 minutos. El bloque es la imagen. La segunda no distingue entre programas. Transición: la Q de Cochran solo cuenta.

## La Q de Cochran solo necesita contar aciertos

$$Q=\frac{(c-1)\left(c\sum_j C_j^2-N^2\right)}{cN-\sum_i R_i^2}$$

- \(c\) tratamientos (antes \(k\)); \(C_j\): éxitos de la columna
- \(R_i\): éxitos de la fila, no una suma de rangos
- Crece cuando las columnas se alejan de \(N/c\)
- El libro supone bloques tomados al azar

<small>Fuente: Conover (1999), pp. 250-255.</small>

???
Aquí el bloque es la imagen. Hay imágenes fáciles que todos aciertan y otras que nadie logra. Transición: 16 imágenes.

## A mano con 16 imágenes: Q = 8,857 {columnas=1:1}

| Aciertan | Imágenes |
|---|---:|
| A, B y C | 6 |
| Ninguno | 3 |
| A y B | 4 |
| Solo A | 2 |
| Solo B | 1 |

|||

- Columnas: 12, 11 y 6; \(N=29\)
- Cuadrados de columnas: 301
- Cuadrados de filas: 73

$$Q=\frac{2(3\cdot301-29^2)}{3\cdot29-73}=\frac{124}{14}$$

<small>Datos ilustrativos.</small>

???
Con 2 grados de libertad, p = 0,0119; contando las tablas, 0,0110.

## Sobre ceros y unos, Friedman es la Q de Cochran {columnas=3:2}

```r Tres clasificadores {resaltar=3}
p <- rbind(c(1,1,1), c(0,0,0), c(1,1,0), c(1,0,0), c(0,1,0))
x <- p[rep(1:5, c(6, 3, 4, 2, 1)), ]
friedman.test(x)
R <- rowSums(x)
friedman.test(x[R > 0 & R < 3, ])$statistic   # sin constantes
```

|||

- Q = 8,857 en las dos líneas
- En Python: `cochrans_q(x)`, de statsmodels

???
Para la Q basta `friedman.test` sobre la matriz de ceros y unos.

## Se quitan los nueve bloques donde todos aciertan o todos fallan. ¿Qué pasa con Q? {.pregunta etiqueta="R2 · Predecir"}

- Aumenta
- Disminuye
- Queda igual

::: respuesta
Queda igual, 8,857: un bloque sin diferencias no distingue entre tratamientos.
:::

???
Transición: con dos columnas aparece una prueba que quizá ya conozcan.

## Con dos columnas es McNemar: solo cuentan los casos en que difieren

$$\frac{(n_{10}-n_{01})^2}{n_{10}+n_{01}}$$

A contra C: 6 imágenes donde difieren, todas a favor de A.

| Cálculo | p |
|---|---:|
| Sin corrección | 0,0143 |
| Con corrección (R por defecto) | 0,0412 |
| Binomial exacta | 0,0312 |

???
Con tan pocos desacuerdos se informa la binomial exacta. La pareja se escogió después de mirar los aciertos: ese p-valor no se lee solo. Comparar parejas es el capítulo 9. statsmodels `mcnemar` usa la binomial por defecto.

## ¿Qué prueba usa para treinta pacientes, tres tratamientos y «hubo alivio» o no? {.pregunta etiqueta="R6 · Emparejar"}

Page · Mann-Whitney · Kruskal-Wallis · Friedman · Q de Cochran

::: respuesta
Q de Cochran: los mismos pacientes en los tres tratamientos y respuesta de dos categorías.
:::

???
Hacer el R6 completo de la sección 5 con los otros tres diseños.

# Audita a la IA {seccion=sec6 icono=fa-robot}

> El código corre y el p-valor sale pequeño. ¿Cómo se descubre que la prueba es otra?

## ¿En qué línea se rompe el supuesto? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
ce <- read.csv("datos/cesareas_departamento_regimen_2024.csv")
ce$pct <- 100 * ce$cesareas / ce$nacidos

# comparar los tres regímenes
prueba <- kruskal.test(pct ~ factor(regimen), data = ce)
cat("p =", signif(prueba$p.value, 2), "\n")
```

::: respuesta
En `kruskal.test`: supone grupos independientes y cada departamento aporta a los tres. Corresponde Friedman.
:::

???
Sección 6, 15 minutos. H = 17,3 y p = 0,0002 frente a Q = 43,3: las dos rechazan, así que el error pasa sin que nadie lo note.

## Segundo intento, con Friedman: ¿quién quedó de bloque? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
ce <- read.csv("datos/cesareas_departamento_regimen_2024.csv")
ce$pct <- 100 * ce$cesareas / ce$nacidos
tabla <- xtabs(pct ~ departamento + regimen, data = ce)

prueba <- friedman.test(t(tabla))
cat("p =", signif(prueba$p.value, 2), "\n")
```

::: respuesta
El régimen: sobra la transposición. Comparó 25 departamentos (24 gl, Q = 67,4); lo correcto es Q = 43,3 con 2.
:::

???
Regla rápida: los grados de libertad son tratamientos menos uno. En Python el error es pasar `*tabla.values` en lugar de `*tabla.values.T`.

## El orden de trabajo en un diseño en bloques

::: flujo
1. **Bloque** — identificar bloque y tratamiento
2. **Hipótesis** — alternativa y orden previsto
3. **Rangos** — dentro del bloque, con empates
4. **Cifras** — p-valor, efecto y variación
5. **Redacción** — qué se puede afirmar y qué no
:::

???
Es el R5 de la sección 6. Pedir que lo ordenen antes de mostrarlo.

## Friedman 0,10, signo 0,22, rangos con signo 0,06. ¿Cuál se reporta? {.pregunta etiqueta="R8 · Criterio"}

Los mismos ocho pares de minutos, antes y después.

::: respuesta
La que corresponda a la escala y a la pregunta, decidida antes de ver los p-valores; no «la menor».
:::

???
Con minutos y sin asimetría marcada, los rangos con signo aprovechan más información. Con «mejor o peor», solo queda el signo, exacto si hay pocos casos.

## Sí: en los 25 departamentos el contributivo fue el más alto {.cierre}

- W = 0,87 y 18 puntos de mediana frente al no asegurado: descripción, no causa
- En bloques se ordena y se permuta dentro de cada fila
- Con pocas filas, enumere; Page exige el orden antes de los datos
- Q de Cochran es Friedman sobre ceros y unos
- Para la próxima clase: Taller 8, partes 1 a 3

???
Volver a las apuestas del comienzo y corregirlas en voz alta. Friedman dice que algo se ordena, no qué pares difieren: eso es el capítulo 9.
