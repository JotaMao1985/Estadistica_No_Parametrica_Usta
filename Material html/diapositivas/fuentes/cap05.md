---
modulo: ../../05_ENP_Dos_muestras_independientes.html
salida: ../05_ENP_Dos_muestras_independientes.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 75
---

<!--
  Capítulo 5 · Dos muestras independientes. 75 minutos de exposición de las 5 horas;
  el resto es laboratorio, ejercicios del material y el caso.

  El arco:
  · La pregunta: las dos medianas son 9 y la prueba rechaza. ¿Qué fue lo que rechazó?
  · Lo que hace falta: por qué no promediar (1), cómo se construye la prueba (2), qué p-valor
    imprime cada programa (3), qué contrasta y cuánto mide (4), qué se escapa (5 y 6) y cómo
    se audita un informe (7).
  · La respuesta: rechazó que las dos distribuciones fueran iguales. Un grupo gana más parejas.
-->

## Las dos medianas son 9 y la prueba rechaza. ¿Qué fue lo que rechazó? {.gancho etiqueta="La pregunta de hoy"}

150 nacidos pretérmino y 150 a término, comparados por su Apgar al minuto.

???
Pedir una respuesta escrita en una línea. Casi todos dirán «que las medianas son iguales» o «hay un error». Guardarlas: el cierre vuelve a ellas. Transición: primero, los datos.

# Una escala que solo ordena {seccion=sec1}

> Si la escala solo ordena, ¿qué parte del resultado depende de los números que alguien eligió?

## Los pretérmino tienen más puntajes bajos, con la misma mediana {.plena fuente="DANE, Estadísticas Vitales 2024. Muestra de 150 nacidos por grupo"}

![Apgar al minuto, en porcentaje de cada grupo](recursos/cap05/fig-muestra.json){alto=440}

???
Un minuto de silencio para mirarla. Preguntar dónde difieren: en 7 o menos (9,3 % frente a 2,7 %) y en 10. Transición: ¿qué hace la prueba t con esto?

## Un hospital codifica el dolor 1, 2, 3 y otro 1, 5, 10. ¿Qué resultado se conserva? {.pregunta etiqueta="R2 · Predecir"}

- La diferencia entre las medianas
- El p-valor de la prueba t
- La suma de rangos de cada grupo
- El cociente entre las medias

::: respuesta
La suma de rangos. Los dos códigos respetan el orden y producen los mismos empates.
:::

???
Es la pregunta de la sección 1. Va antes de la tabla para que la esperen.

## La prueba t cambia con el código; los rangos, no

| Cómo se escribe el puntaje | Prueba t | Mann-Whitney |
|---|---:|---:|
| Original, 1 a 10 | 0,0058 | 0,0287 |
| Logaritmo | 0,0039 | 0,0287 |
| Exponencial | 0,0821 | 0,0287 |

> Son los mismos 300 nacidos en el mismo orden.

???
Con 150 por grupo, el problema no es la normalidad: es promediar una escala cuyos números son una convención. Transición: si solo cuenta el orden, contemos con el orden.

# Rangos, W y U {seccion=sec2}

> Con nueve casos, la cuenta completa cabe en el tablero.

## U cuenta las parejas que gana un grupo {columnas=1:1}

$$U=W-\frac{m(m+1)}{2}$$

- W: suma de los rangos del primer grupo
- U: parejas que ese grupo gana, con medio punto por empate
- Hay \(mn\) parejas

|||

```r Nueve datos ilustrativos {resaltar=4-5}
pretermino <- c(6, 7, 7, 8)
termino    <- c(8, 8, 9, 9, 10)
rangos <- rank(c(pretermino, termino))
W <- sum(rangos[1:4])
U <- W - 4 * 5 / 2
cat("W =", W, "  U =", U, "\n")
#> W = 11   U = 1
```

???
Hacer la suma de rangos en el tablero. Advertir que R imprime «W = 1»: llama W a lo que aquí es U. Transición: ¿1 de 20 es poco?

## De las 20 parejas, ¿cuáles le dan el punto al pretérmino? {.pregunta etiqueta="R1 · Traza"}

Pretérmino: 6, 7, 7, 8. A término: 8, 8, 9, 9, 10.

::: respuesta
Ninguna se gana. El 8 empata con dos ochos: medio punto cada uno. U = 1.
:::

???
Que lo hagan en el cuaderno. La tabla completa es el R1 de la sección 2.

## Si las etiquetas no importaran, los 126 repartos serían igual de probables

```r Todos los repartos {resaltar=3-4}
rangos <- rank(c(6, 7, 7, 8, 8, 8, 9, 9, 10))
obs    <- sum(rangos[1:4])
nula <- combn(9, 4, function(i) sum(rangos[i]))
extremos <- sum(abs(nula - mean(nula)) >= abs(obs - mean(nula)))
cat(extremos, "de", length(nula), "\n")
#> 6 de 126
```

???
Abrir el laboratorio R9 de la sección 2 en vivo: sortear unas etiquetas y luego ver las 126. Los huecos vienen de los empates.

## Seis de los 126 repartos son tan extremos como el observado {.dato cifra="0,0476"}

Es el p-valor exacto: \(6/126\). Aquí no hay fórmula ni tabla.

???
Dejar la cifra en el tablero: la sección siguiente la compara con otras dos.

# Empates: tres p-valores {seccion=sec3}

> Mismos datos, misma prueba, tres respuestas. ¿Cuál se reporta?

## El nombre «exact» no garantiza que el cálculo sea exacto

| Procedimiento | p-valor | ¿Respeta los empates? |
|---|---:|---|
| Enumeración · R por defecto · SciPy con `PermutationMethod` | 0,0476 | Sí |
| Aproximación normal · SciPy por defecto | 0,0327 | En la varianza |
| SciPy con `method="exact"` | 0,0317 | No |

> Si el límite fuera 0,04, la conclusión dependería del programa.

???
SciPy lo advierte en su documentación, pero la función no avisa. Versiones: R 4.6.2 y SciPy 1.18.1.

## En SciPy, ¿qué opción da el p-valor exacto si hay empates? {.pregunta etiqueta="R2 · Predecir"}

Dos muestras de 6 casos, escala de 1 a 5 y varios empates.

- `method="exact"`
- `method="auto"`
- `PermutationMethod` con todos los repartos
- `method="asymptotic"`

::: respuesta
`PermutationMethod`: recorre los 924 repartos con los rangos medios observados.
:::

???
Quien marque «exact» cayó en el nombre. Transición: con muestras grandes el problema casi desaparece.

## Con pocos datos, enumere; con muchos, corrija la varianza {.idea}

Con 150 y 150 casos, la aproximación da 0,0287 y el cálculo exacto, 0,0285.

???
Regla de trabajo del curso. La deducción de la varianza queda como lectura independiente en la sección 2.

# Qué contrasta y cuánto mide {seccion=sec4}

> «Hay diferencia significativa entre las medianas». Las medianas son 9 y 9.

## La prueba pregunta quién gana más parejas

$$A=P(X>Y)+\tfrac{1}{2}P(X=Y),\qquad \hat A=\frac{U}{mn}$$

- \(A=0{,}5\): ninguno tiende a ganar
- \(A=1\): el primer grupo gana siempre

> Para leerla como comparación de medianas basta suponer un simple desplazamiento.

???
Desde aquí el primer grupo es el de los nacidos a término. Un puntaje con techo en 10 no se desplaza: se deforma. Por eso aquí no se habla de medianas.

## De cada 100 parejas, el nacido a término gana 57, con los empates a la mitad {.dato cifra="A = 0,57"}

- Gana 41, empata 32, pierde 27
- IC 95 %: 0,51 a 0,63 · p = 0,029

???
Insistir: se cuentan parejas, no niños. Es la confusión del R7 de la directora.

## ¿Cuál de las dos frases respaldan los datos? {.pregunta etiqueta="R4 · Comparación"}

**A.** «La mediana del Apgar es mayor en los nacidos a término (p = 0,029)».

**B.** «Los nacidos a término tienden a puntajes mayores: A = 0,57, IC 95 %: 0,51 a 0,63 (p = 0,029)».

::: respuesta
La B. Las dos medianas son 9: la A afirma algo falso con un p-valor correcto.
:::

???
Volver a las respuestas del comienzo de la clase: ¿quién escribió la A? Transición: ¿y si ninguno tiende a ganar, pero son distintos?

## Todo p-valor lleva al lado un efecto y su intervalo {.idea}

Dirección, tamaño e incertidumbre.

???
Es una regla de calificación en todos los talleres del curso.

# Kolmogorov-Smirnov {seccion=sec5}

> Un proveedor nuevo entrega piezas con la misma longitud central. La línea se detiene tres veces al día.

## Mann-Whitney no ve la diferencia y Kolmogorov-Smirnov sí

| Piezas de los dos proveedores (20 y 20) | Resultado |
|---|---:|
| Medianas | 50,05 y 50,00 |
| Mann-Whitney | p = 0,989 |
| Kolmogorov-Smirnov | D = 0,45 · p = 0,034 |

> Salen más piezas muy cortas y muy largas: ninguna muestra tiende a ganar, pero no son iguales.

???
Datos ilustrativos de la sección 5. Detectar cualquier diferencia tiene un costo: frente a un simple corrimiento, KS suele necesitar más datos.

## D es la mayor distancia entre las dos curvas acumuladas {.plena fuente="DANE, Estadísticas Vitales 2024. Muestra de 150 nacidos por grupo"}

![Proporción acumulada del Apgar](recursos/cap05/fig-fda.json){alto=440}

???
Señalar el salto en 8: 0,113. Calcular D a mano con los nueve datos es el R1 de la sección 5.

## Con muchos empates, ¿el p-valor de la KS usual sale grande o pequeño? {.pregunta etiqueta="R2 · Predecir"}

El puntaje va de 1 a 10 y la prueba supone datos continuos.

::: respuesta
Grande. Con la muestra de Apgar da 0,290; si se respetan los empates, 0,065.
:::

???
En R hay que pedir `exact = TRUE` si el producto de los tamaños llega a 10 000. En Python se hace por permutación.

# Diferencias de escala {seccion=sec6}

> Dos balanzas aciertan en promedio. Una se mueve medio gramo; la otra, más de tres.

## Mismo centro, distinta dispersión {columnas=3:2}

![Ocho lecturas de cada balanza (datos ilustrativos)](recursos/cap05/fig-escala.json){alto=330}

|||

| Prueba | p-valor |
|---|---:|
| Mann-Whitney | 1,0000 |
| KS | 0,2827 |
| Ansari-Bradley | 0,0002 |
| Fligner-Killeen | 0,0014 |

???
Con ocho casos, KS no alcanza a detectarla. Las dos pruebas de escala sí. Transición: ¿y si además el centro se corre?

## Si el centro de B se corre 4 gramos, ¿qué prueba de escala sigue funcionando? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Fligner-Killeen: 0,0014 otra vez, porque centra cada grupo en su mediana. Ansari-Bradley pasa a 1.
:::

???
Ansari-Bradley supone la misma localización. Con el Apgar hay otro problema: el techo en 10 mezcla centro y dispersión.

## Primero la pregunta, después la prueba

::: tarjetas
### ¿Quién tiende a ganar?
Mann-Whitney-Wilcoxon, con A y su intervalo.
### ¿Difieren en algo?
Kolmogorov-Smirnov, con el cálculo que respeta los empates.
### ¿Cuál es más variable?
Fligner-Killeen. Ansari-Bradley, solo si comparten el centro.
:::

???
Dejarla proyectada mientras hacen el R6 de emparejar, en la sección 6.

# Audita a la IA {seccion=sec7}

> El código corre, el p-valor tiene cuatro decimales y el párrafo suena seguro. ¿Lo firmaría?

## La IA debía decir qué grupo tiende a puntajes más altos. ¿En qué línea eligió mal? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
prueba <- t.test(termino, pretermino)
dif    <- mean(termino) - mean(pretermino)
cat("Los nacidos a término están", round(dif, 2), "puntos mejor\n")
cat("p =", round(prueba$p.value, 4), "\n")
#> Los nacidos a término están 0.31 puntos mejor
#> p = 0.0058
```

::: respuesta
En la primera: la prueba t promedia una escala ordinal. Los «0,31 puntos» heredan el problema.
:::

???
Dos minutos en parejas. Con rangos: p = 0,029 y A = 0,57. La t no está prohibida: si alguien decide que el promedio le sirve, lo declara.

## Con 380 000 nacimientos el p-valor es menor que 10⁻²⁰⁰ {.dato cifra="A = 0,53" fuente="DANE, Estadísticas Vitales 2024. Término, embarazo simple, en institución"}

Parto espontáneo frente a cesárea: 53 de cada 100 parejas.

- Con ese efecto, unos 620 casos por grupo bastan para bajar de 0,05
- No dice nada de causas: la cesárea se decide por algo

???
Mover el laboratorio R9 de la sección 7: el efecto queda fijo y el p-valor cae. El tamaño de la muestra hizo pequeño el p-valor, no grande la diferencia.

## Rechazó que las distribuciones fueran iguales, no que las medianas lo fueran {.cierre}

- Un grupo gana más parejas: A = 0,57 (0,51 a 0,63)
- Los empates cambian el p-valor: lea el nombre del método
- KS y las pruebas de escala responden otras preguntas
- Para la próxima clase: Taller 5, partes 1 a 3

???
Volver a las respuestas del comienzo y corregirlas en voz alta. El capítulo 6 responde lo que quedó abierto: cuánto se corre un grupo respecto del otro.
