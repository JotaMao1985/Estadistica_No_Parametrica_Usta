---
modulo: ../../04_ENP_Muestras_pareadas.html
salida: ../04_ENP_Muestras_pareadas.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 235
---

<!--
  Capítulo 4 · Muestras pareadas. Las 4 horas, con el reparto que marca la portada del capítulo:
  secciones 1 (25 min), 2 (30), 3 (55), 4 (35), 5 (20), 6 (40) y 7 (30), y 5 para preguntas.
  Lo plegado (varianza de una resta, media y varianza de T+, fórmula de la normal, cada programa con
  empates y ceros, el programa de la simulación), lo «para la casa», los retos de la sección 7 y el cuestionario no se proyectan.

  El arco:
  · La pregunta: ocho personas presentan una prueba dos veces y comparar las dos columnas no muestra
    nada. ¿Qué se perdió?
  · Lo que hace falta: la pareja (1), los rangos con signo (2), el espejo y la distribución nula (3),
    empates y normal (4), ceros (5), simetría y efecto (6), un caso real (7).
  · La respuesta: se perdió quién es quién. Con las diferencias hay evidencia, y se informa con
    el método, el efecto y lo que el diseño no permite decir.
-->

## Seis de ocho personas suben y al comparar las dos columnas no se ve nada. ¿Qué se perdió? {.gancho etiqueta="La pregunta de hoy"}

Una prueba de lectura, un taller y la misma prueba otra vez.

???
Pedir una respuesta escrita en una línea y guardarla para el cierre. Datos ilustrativos. Transición: mirar los dieciséis números.

# Las mismas personas dos veces {seccion=sec1}

> Si las dos columnas tienen las mismas personas, ¿dónde está la información que responde la pregunta?

## Ocho personas: seis suben y dos bajan un poco

| Persona | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Antes | 52 | 61 | 70 | 48 | 83 | 66 | 91 | 57 |
| Después | 58 | 59 | 79 | 52 | 94 | 65 | 98 | 60 |

> Entre quien menos puntaje tiene y quien más hay más de cuarenta puntos.

<small>Fuente: datos ilustrativos del capítulo, sección 1.</small>

???
Preguntar qué se ve leyendo por columnas y qué leyendo por filas. Transición: en una gráfica la diferencia salta.

## Las personas difieren hasta en 43 puntos; sus cambios, en 13 {.plena}

![Los dos ejes verticales tienen el mismo largo (datos ilustrativos)](../recursos/cap04/fig-pares.json){alto=440}

???
A la izquierda manda la altura de cada línea: quién lee mejor desde antes. A la derecha quedó solo el cambio. Transición: eso tiene nombre.

## Hay parejas cuando el diseño dice quién va con quién

::: tarjetas
### La misma persona
Antes y después.
### La misma unidad
Dos medidas tomadas sobre ella.
### Sujetos parecidos
Por ejemplo, dos hermanos.
:::

> Si no hay una base natural para emparejar, las listas se tratan como independientes.

<small>Fuente: Conover (1999), p. 157.</small>

???
La pareja no se arma después de ver los datos ni ordenando las dos listas. Transición: comprobarlo con un ejemplo.

## ¿En cuál de estos estudios corresponde analizar parejas? {.pregunta etiqueta="R2 · Predecir"}

- El salario de 20 egresados de dos carreras
- La presión de 20 adultos, medida en cada brazo
- El peso de 20 niños de un colegio y 20 de otro
- La nota de dos cursos, ordenadas de mayor a menor

::: respuesta
La presión en cada brazo: los dos valores comparten persona, momento y aparato.
:::

???
La cuarta opción es la trampa habitual: ordenar no crea parejas. Transición: con la pareja se hace una resta.

## Con la pareja, dos muestras se vuelven una sola

$$D_i=Y_i-X_i,\qquad i=1,\dots,n$$

- X: antes. Y: después
- n es el número de **parejas**, no de mediciones
- Ocho personas son ocho datos, aunque haya dieciséis números

<small>Fuente: Conover (1999), p. 350.</small>

???
Escribir las ocho diferencias en el tablero y dejarlas: se usan toda la clase. Transición: cuánto se gana al restar.

## Las diferencias varían tres veces menos que los puntajes {.dato cifra="4,6 y 14,9"}

Desviación estándar de las diferencias y de los puntajes de antes.

???
Que el cambio promedio también sea 4,6 es casualidad; decirlo si alguien lo nota. Transición: ¿qué le pasa al p-valor?

## Los mismos datos, con y sin parejas {columnas=5:4}

```r Ocho personas {resaltar=3-4}
antes   <- c(52, 61, 70, 48, 83, 66, 91, 57)
despues <- c(58, 59, 79, 52, 94, 65, 98, 60)
wilcox.test(despues, antes)$p.value
wilcox.test(despues, antes, paired = TRUE)$p.value
```

|||

| Análisis | p-valor |
|---|---:|
| Dos grupos aparte (Mann-Whitney) | 0,667 |
| Parejas (rangos con signo, exacta) | 0,039 |

???
Ninguna diferencia es cero ni hay empates entre ellas, así que no hay nada que decidir sobre el método en la segunda. La primera es contraejemplo: la prueba de dos grupos es del capítulo 5 y en Python da 0,674 porque hay un puntaje repetido entre las listas. Transición: que la cifra sea pequeña no lo dice todo.

## Un antes y después no prueba que el taller funcionó {.idea}

No hay un grupo sin taller: la prueba ya se conocía y pasó el tiempo.

???
Parear controla las diferencias entre personas, no lo demás que ocurrió entre las dos medidas. Transición: auditar una respuesta de IA.

## La IA debía decir si las ocho personas cambiaron. ¿En qué línea se equivocó? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
antes   <- c(52, 61, 70, 48, 83, 66, 91, 57)
despues <- c(58, 59, 79, 52, 94, 65, 98, 60)
prueba <- wilcox.test(despues, antes)
cat("p =", round(prueba$p.value, 3), "\n")
#> p = 0.667
```

::: respuesta
En la tercera: falta `paired = TRUE`. Es dependencia ignorada, y el informe diría que no se ve cambio.
:::

???
Dos minutos en parejas. El programa corre sin avisos. Transición: ya usamos la prueba; ahora, cómo se calcula.

# Rangos con signo {seccion=sec2}

> Además de contar cuántos subieron, ¿cómo se cuenta qué tan grandes fueron las subidas?

## La prueba del signo solo ve un marcador de 6 a 2 {.dato cifra="p = 0,29"}

Pero las dos bajadas son de uno y dos puntos, y hay subidas de nueve y de once.

???
Es la prueba del capítulo 1. Preguntar qué información tira. Transición: la de Wilcoxon la recupera.

## Cuatro pasos: restar, ordenar tamaños, firmar y sumar

::: flujo
1. **Restar** — cada D, y apartar los ceros
2. **Ordenar** — los valores absolutos, con rangos medios
3. **Firmar** — cada rango con el signo de su D
4. **Sumar** — los rangos positivos
:::

<small>Fuente: Conover (1999), pp. 352-353.</small>

???
Los ceros se discuten en la sección 5. Transición: la notación.

## Las dos sumas reparten un total fijo

$$T^+=\sum_{D_i>0}R_i,\qquad T^-=\sum_{D_i<0}R_i,\qquad T^++T^-=\frac{n(n+1)}{2}$$

- Conocer T⁺ es conocer T⁻
- Si subidas y bajadas se repartieran por igual, cada una rondaría \(n(n+1)/4\)

???
Con ocho parejas el total es 36 y el centro, 18. Transición: hacer la cuenta.

## Con tres parejas: ordenar tamaños y devolver signos

| Diferencia | +6 | −2 | +9 |
|---|---:|---:|---:|
| Rango del tamaño | 2 | 1 | 3 |
| Con signo | +2 | −1 | +3 |

> Las subidas suman 5 y la bajada, 1. Juntas, 6 = 1 + 2 + 3.

<small>Fuente: datos ilustrativos.</small>

???
Hacerlo en el tablero antes de dar el nombre de los pasos. Transición: las ocho personas.

## Las bajadas ocupan los dos puestos más pequeños

| Persona | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| D | +6 | −2 | +9 | +4 | +11 | −1 | +7 | +3 |
| Rango de \|D\| | 5 | 2 | 7 | 4 | 8 | 1 | 6 | 3 |
| Con signo | +5 | −2 | +7 | +4 | +8 | −1 | +6 | +3 |

<small>Fuente: datos ilustrativos del capítulo, sección 2.</small>

???
Abrir la animación de la sección 2 y avanzar paso a paso; el grupo dice el puesto antes de verlo. Transición: sumar.

## T⁺ = 5 + 7 + 4 + 8 + 6 + 3 {.dato cifra="33 de 36"}

T⁻ = 2 + 1 = 3. El centro está en 18.

???
Preguntar si 33 es mucho. La respuesta es la sección siguiente. Antes, el código.

## R llama V a T⁺; SciPy entrega la menor de las dos sumas

```r Rangos y sumas {resaltar=4}
d <- c(6, -2, 9, 4, 11, -1, 7, 3)
r <- rank(abs(d))
cat("T+ =", sum(r[d > 0]), "  T- =", sum(r[d < 0]), "\n")
cat("V:", wilcox.test(d)$statistic, "\n")
#> T+ = 33   T- = 3
#> V: 33
```

???
En Python, wilcoxon(d).statistic devuelve 3 en el contraste bilateral. Al comparar informes, mirar cuál suma es. Transición: traza.

## Con −3, +5, +1, −1, +8 y +4, ¿cuánto vale T⁺? {.pregunta etiqueta="R1 · Traza"}

Escriba el rango de cada tamaño antes de sumar.

::: respuesta
Rangos 3, 5, 1,5, 1,5, 6 y 4. T⁺ = 5 + 1,5 + 6 + 4 = 16,5 y T⁻ = 4,5, que suman 21.
:::

???
Los dos tamaños iguales a 1 comparten los puestos 1 y 2. La traza interactiva está en la sección 2 del material. Transición: ¿cuán raro es un 33?

# Todos los signos posibles {seccion=sec3}

> Si cada signo fuera cuestión de cara o sello, ¿cuántas veces saldría una suma tan alta como 33?

## Si nada cambia, las diferencias son un espejo {.plena}

![Solo la fila de arriba queda igual al doblarla por el cero (datos ilustrativos)](../recursos/cap04/fig-simetria.json){alto=420}

???
Una subida de 6 es tan fácil de ver como una bajada de 6. Las dos filas tienen mediana cero, tres bajadas y tres subidas; la de abajo no es un espejo y vuelve en la sección 6. Transición: eso es la hipótesis nula.

## La nula dice que cada tamaño pudo salir con cualquiera de los dos signos

::: definicion Hipótesis nula
Las diferencias se distribuyen simétricamente alrededor de cero.
:::

- Cada signo, más o menos, con la misma probabilidad
- Con parejas independientes, las \(2^n\) combinaciones son igual de probables
- Se intercambian signos, no etiquetas de grupo

<small>Fuente: R Core Team (2026), wilcox.test; Conover (1999), p. 358.</small>

???
Enlazar con la enumeración del capítulo 2. Transición: el caso de tres parejas cabe en el tablero.

## Con tres parejas hay ocho combinaciones

| Signos | − − − | + − − | − + − | − − + | + + − | + − + | − + + | + + + |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Cuántas suben | 0 | 1 | 1 | 1 | 2 | 2 | 2 | 3 |
| T⁺ | 0 | 1 | 2 | 3 | 3 | 4 | 5 | 6 |

> Si las tres suben, solo dos columnas son tan extremas: p = 2/8 = 0,25, con el signo y con los rangos.

???
Llenar las dos filas con el grupo. Transición: con cuatro parejas las dos pruebas ya no coinciden.

## Con −1, +2, +3 y +4, el signo da 0,625 y los rangos, 0,25 {columnas=1:1}

### Signo

- Suben 3 de 4
- Tan lejos de 2: 0, 1, 3 o 4 subidas
- 10 de 16

|||

### Rangos

- T⁺ = 9, con centro 5
- Tan lejos: las sumas 0, 1, 9 y 10
- 4 de 16

> La única bajada es la más pequeña. El signo no lo sabe.

???
Dar un minuto para contar antes de mostrar. Transición: con ocho parejas son 256 y las recorre el computador.

## Ocho rangos, 256 maneras de poner signos

```r Enumeración completa {resaltar=4}
rangos <- 1:8
signos <- expand.grid(rep(list(0:1), 8))
Tmas   <- as.matrix(signos) %*% rangos
extremos <- sum(abs(Tmas - 18) >= abs(33 - 18))
cat(extremos, "de", nrow(signos), "\n")
#> 10 de 256
```

???
Abrir el laboratorio R9 de la sección 3 en vivo y mover la suma de rangos negativos. Transición: la figura.

## Solo las colas quedan tan lejos de 18 como el 33 {.plena}

![Distribución nula de T+ con ocho parejas](../recursos/cap04/fig-signos.json){alto=440}

???
Cinco combinaciones con 33 o más y cinco con 3 o menos. La prueba del signo, con 6 de 8, cuenta 74 de las 256: 0,29. La distribución es simétrica: doblar la cola y contar lo igual de lejano dan lo mismo. Transición: la cifra.

## Diez de las 256 combinaciones son tan extremas como la observada {.dato cifra="0,039"}

p-valor bilateral exacto: \(10/256\).

???
No hizo falta fórmula ni tabla. Transición: ahora con menos parejas.

## Cinco parejas, las cinco suben, sin ceros ni empates. ¿p bilateral exacto? {.pregunta etiqueta="R2 · Predecir"}

- 0,0313
- 0,0625
- 0,0039
- 0,0001

::: respuesta
0,0625: dos de las 32 combinaciones. Con cinco parejas el bilateral no puede bajar de 0,05.
:::

???
Quien marque 0,0313 contó una sola cola. Pregunta de diseño, en el laboratorio: cuántas parejas hacen falta como mínimo para bajar de 0,05 (seis). Transición: ¿y si dos personas cambian lo mismo?

# Muchas parejas y empates {seccion=sec4}

> ¿Por qué los mismos ocho números pueden quedar por encima o por debajo de 0,05?

## Con empates se ponen signos a los rangos medios

Diferencias −1, +1 y +2: rangos 1,5; 1,5 y 3.

| Las ocho sumas | 0 | 1,5 | 1,5 | 3 | 3 | 4,5 | 4,5 | 6 |
|---|---|---|---|---|---|---|---|---|

> T⁺ = 4,5, a 1,5 del centro. Seis de ocho sumas quedan tan lejos: p = 0,75.

<small>Fuente: datos ilustrativos; Conover (1999), p. 358.</small>

???
Otras ocho personas toman el taller y varias cambian lo mismo. Es la distribución exacta condicional: depende de los empates observados. Son tres de las ocho personas del segundo grupo. Transición: el grupo completo.

## El segundo grupo queda a cada lado de 0,05 {columnas=5:4}

```r +3, −1, +4, +2, +5, −1, +4, +1
d <- c(3, -1, 4, 2, 5, -1, 4, 1)
wilcox.test(d)$p.value
wilcox.test(d, exact = FALSE, correct = FALSE)$p.value
```

|||

| Distribución | p-valor |
|---|---:|
| Contando los signos (16 de 256) | 0,0625 |
| Con la curva normal | 0,0486 |

???
En Python, wilcoxon(d) da la misma cifra exacta con 13 diferencias o menos. Transición: ¿cuál se firma?

## Con el mismo archivo, uno reporta 0,049 y otro 0,063. ¿Quién informa bien? {.pregunta etiqueta="R8 · Criterio"}

::: respuesta
Ninguno: falta decir contra qué distribución se comparó la suma. Con empates y pocos datos, la referencia es la condicional.
:::

???
Usar la tabla anterior como apoyo. Transición: ¿cuándo se usa entonces la curva?

## Con muchas parejas, la suma se compara con una curva normal

- Con 30 parejas hay más de mil millones de combinaciones
- Con las ocho personas: T⁺ = 33, centro 18, desviación 7,141
- \(z = 15/7{,}141 = 2{,}10\)

<small>Fuente: Conover (1999), p. 353.</small>

???
Conover la recomienda con muchos empates o n mayor que 50. Son las primeras ocho personas, donde ya se sabe la respuesta. Transición: la suma avanza a saltos y la curva no.

## La cola de la curva se mide desde donde empieza la barra del 33 {.plena}

![Extremo derecho de las 256 combinaciones y la curva normal](../recursos/cap04/fig-medio.json){alto=440}

???
Contar 33 o más es sumar barras desde 32,5: por eso z = 14,5/7,141 = 2,03 y p = 0,042, cerca del exacto, 0,039. Sin ese medio punto, z = 2,10 y p = 0,036. Es el corrector de continuidad; la fórmula está plegada en el material. Transición: la regla.

## Con pocas parejas, cuente los signos; con muchas, use la curva. Escriba siempre cuál {.idea}

«p = 0,0625, exacto». `wilcox.test(d)` y `wilcoxon(d)` escogen solas, y no siempre lo mismo.

???
Regla de trabajo del curso. Cuándo cambia de método cada programa está plegado en el material. Transición: ¿y las diferencias que valen cero?

# Ceros: Wilcoxon y Pratt {seccion=sec5}

> Las tres personas que no cambiaron, ¿son datos o son nada?

## Entran tres personas más y ninguna cambia. ¿Se borran? {.pregunta etiqueta="R8 · Criterio"}

Son tres de once.

::: respuesta
Hay dos respuestas con nombre: Wilcoxon las quita antes de ordenar; Pratt las ordena y después descarta sus rangos.
:::

???
Dejar que defiendan una postura antes de revelar. Transición: ponerles nombre.

## Dos tratamientos, decididos antes de ver las cifras {columnas=1:1}

### Wilcoxon

- Quita las parejas con D = 0
- n baja
- Después ordena

|||

### Pratt

- Ordena todo, ceros incluidos
- Descarta los rangos de los ceros
- Los demás conservan puestos más altos

<small>Fuente: Conover (1999), pp. 352 y 360.</small>

???
Cada uno tiene más potencia en algunas situaciones y Conover ve poca razón para preferir uno. Lo que no vale es escoger después. Transición: en nuestros datos.

## Los ceros empujan los rangos de 1-8 a 4-11

| D | +6 | −2 | +9 | +4 | +11 | −1 | +7 | +3 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Wilcoxon | 5 | 2 | 7 | 4 | 8 | 1 | 6 | 3 |
| Pratt | 8 | 5 | 10 | 7 | 11 | 4 | 9 | 6 |

> Las tres diferencias cero ocupan los puestos 1 a 3 en Pratt.

???
Sumar las bajadas: 3 de 36 (8 %) y 9 de 60 (15 %). Con Pratt pesan más, y el p-valor pasa de 0,039 a 0,063 contando los signos. Transición: por eso se decide antes.

## Fije el tratamiento antes: por defecto, Wilcoxon quitando usted los ceros {.idea}

`wilcox.test(d[d != 0])` en R y `wilcoxon(d[d != 0])` en Python.

???
Si el protocolo pide otra cosa, se sigue el protocolo. Si se le pasan los ceros, cada función hace lo suyo: el detalle está plegado en el material. Transición: falta el supuesto más olvidado.

# Simetría y tamaño del efecto {seccion=sec6}

> La mitad sube y la mitad baja, pero unas pocas subidas son enormes. ¿Qué pasa?

## La mediana es cero y, sin espejo, la prueba rechaza cada vez más {.plena}

![Porcentaje de 10 000 muestras simuladas en que cada prueba rechaza al 5 %, con mediana cero](../recursos/cap04/fig-rechazos.json){alto=440}

???
Antes, en el tablero, la lista sin espejo de la sección 3: T⁺ = 15 y T⁻ = 6 con tres subidas y tres bajadas. Con 160 parejas la prueba rechaza el 56 % de las veces y la mediana es cero. El rechazo dice que no hay espejo, no que la mediana se movió. Transición: qué pide entonces la prueba.

## La prueba pide cuatro cosas, y la primera es la simetría

- Diferencias **simétricas**
- Independientes entre parejas
- Con la misma media
- En escala de intervalo, por lo menos

> Para decir que una distribución es simétrica hay que poder comparar distancias.

<small>Fuente: Conover (1999), pp. 352-353.</small>

???
Transición: ¿cuándo se puede dar por cierta la simetría?

## El sorteo regala la simetría; un antes y después, no {columnas=1:1}

### Con sorteo dentro de la pareja

Si el tratamiento no hace nada, D y −D tienen la misma distribución.

|||

### Antes y después

No hay sorteo: la simetría hay que defenderla.

<small>Fuente: Kloke y McKean (2014), p. 21.</small>

???
Preguntar cuál es el caso del taller de lectura. Transición: decidir en un caso.

## Pocos esperan horas menos y muchos, segundos más. ¿Qué prueba defiende? {.pregunta etiqueta="R2 · Predecir"}

- La del signo
- La de rangos con signo
- La de Mann-Whitney
- La t pareada

::: respuesta
La del signo: las diferencias son muy asimétricas y contesta si es más frecuente subir que bajar.
:::

???
Son minutos de espera de 30 pacientes, antes y después de un cambio. Transición: qué pide el signo.

## El signo pide menos y contesta una pregunta más modesta

- Solo necesita saber cuál de las dos medidas es mayor
- Pide parejas independientes y que la tendencia a subir vaya en el mismo sentido en todas
- No pide simetría ni restar
- Ignora los tamaños

> Se elige antes de ver el resultado, mirando la escala y la forma.

<small>Fuente: Conover (1999), pp. 157-158.</small>

???
La ficha completa de la prueba está en la sección 6. Transición: el p-valor no dice cuánto.

## La biserial de rangos pareada dice hacia dónde pesa la suma

$$r=\frac{T^+-T^-}{T^++T^-}$$

- Va de −1 a 1
- 1: todas las diferencias distintas de cero son positivas
- 0: las dos sumas se equilibran

<small>Fuente: documentación de effectsize (2026), rank_biserial.</small>

???
Pedir que la calculen con 33 y 3. Transición: la cifra.

## Ocho personas, \((33-3)/36\) {.dato cifra="r = 0,83"}

La parte de la suma de rangos que va a favor de las subidas, menos la que va en contra.

???
Con ceros, la biserial los ignora: hay que acompañarla de porcentajes. Transición: la redacción.

## Una redacción completa cuenta, mide y dice la incertidumbre

> «Seis de ocho personas subieron y ninguna quedó igual; r = 0,83 (IC bootstrap 95 %: 0,17 a 1,00); p = 0,039».

- El intervalo es muy ancho: sirve como orden de magnitud
- Si todas las diferencias tienen el mismo signo, el intervalo no informa nada

???
p exacto, sin ceros ni empates. El programa del intervalo es para la casa. Transición: corregir un informe.

## La mediana del cambio es cero. Reescriba: «la mediana del gasto cambió» {.pregunta etiqueta="R7 · Interpretación"}

Lo concluyó una prueba de Wilcoxon. Las alzas tienen una cola larga.

::: respuesta
«Los cambios no son simétricos respecto a cero: las alzas son mayores que las bajas. La mitad gastó más y la mitad menos». Para la mediana, la prueba del signo.
:::

???
Es el caso de la aseguradora, sección 6. Transición: un caso real.

# Apgar al minuto y a los cinco {seccion=sec7}

> Si casi nadie baja y la prueba rechaza con fuerza, ¿qué se ha demostrado?

## El mismo recién nacido, puntuado dos veces

- El Apgar informa el estado tras el parto y la respuesta a la reanimación
- El registro guarda el puntaje al minuto y a los cinco
- De los nacidos de 2024 con los dos datos se sortearon **100 parejas**

<small>Fuente: AAP y ACOG (2015); DANE, Estadísticas Vitales 2024.</small>

???
Preguntar qué esperan ver. Transición: la muestra.

## En 100 nacidos, 22 suben, 78 quedan igual y ninguno baja {.plena fuente="DANE, Estadísticas Vitales 2024. Muestra de 100 parejas"}

![Cambio del Apgar en la muestra](../recursos/cap04/fig-muestra.json){alto=440}

???
La diferencia mediana es cero. Transición: ¿rangos con signo o signo?

## Restar Apgar supone una escala que no se tiene {columnas=1:1}

::: warn La escala
Pasar de 7 a 9 tendría que ser comparable con pasar de 8 a 10. El puntaje solo ordena de forma confiable.
:::

|||

- Las diferencias observadas no tienen nada de simétrico
- La prueba del signo responde sin esos supuestos
- 22 suben y 0 bajan: p = 4,8·10⁻⁷

???
Primero se escoge la prueba y después se mira la cifra. El p-valor es diminuto porque los 22 van en la misma dirección. Transición: la cifra útil.

## Sube el puntaje de 22 de cada 100 nacidos, IC 95 %: 14 a 31 {.dato cifra="22 %" fuente="DANE, Estadísticas Vitales 2024. Muestra de 100 parejas; intervalo de Clopper-Pearson"}

Los otros 78 quedan igual.

???
Dice cuántos cambiaron, que es lo que ni el p-valor ni la biserial (vale 1) dicen. Transición: ¿se parece al país?

## Apgar, del minuto a los cinco: la muestra no vio las pocas bajadas del país {.plena fuente="DANE, Estadísticas Vitales 2024. 439 124 nacidos con los dos puntajes"}

![Cambio del Apgar entre el minuto y los cinco minutos](../recursos/cap04/fig-pais.json){alto=440}

???
En el país bajan 680, el 0,15 %: en 100 nacidos se esperan 0,15, así que no ver ninguno es lo usual. Transición: ¿y la causa?

## Entre las dos medidas no hubo un tratamiento

- Pasaron cuatro minutos: adaptación, atención recibida y una segunda mirada
- No hay un grupo al que no le pasara el tiempo
- El 10 es un tope: quien ya lo tiene no puede subir

> El diseño describe un cambio y no dice a qué se debe.

???
Preguntar qué grupo de comparación haría falta y si sería ético. Transición: dos frases.

## ¿A cuál de las dos frases respaldan los datos? {.pregunta etiqueta="R4 · Comparación"}

**A.** «La atención mejora el Apgar: la mediana sube a los cinco minutos (p < 0,001)».

**B.** «A los cinco minutos subió el 22 % (IC 95 %: 14 a 31), el 78 % quedó igual y ninguno bajó (signo, p < 0,001)».

::: respuesta
La B. La A afirma una causa sin comparación y una subida de la mediana que no ocurrió: es 9 en los dos momentos.
:::

???
Volver a las tres cosas: qué se contó, cuánto y qué no se puede decir. Transición: cierre.

## Se perdió quién es quién: la respuesta está en las diferencias {.cierre}

- Ocho parejas, ocho diferencias: T⁺ = 33 y p exacto = 0,039
- Empates, ceros y continuidad cambian la cifra: decida antes y escriba el método
- Rangos con signo supone simetría; sin ella, el signo
- El efecto va con cuántos suben, igualan y bajan
- Un antes y después no prueba causa

???
Volver a las respuestas del comienzo. Para la casa: el cuestionario, los retos de la 7 y el Taller 4. El capítulo 6 pregunta cuánto cambian las medidas, en sus unidades.
