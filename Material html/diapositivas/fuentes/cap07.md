---
modulo: ../../07_ENP_Mas_de_dos_grupos.html
salida: ../07_ENP_Mas_de_dos_grupos.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 215
---

<!--
  Capítulo 7 · Más de dos grupos. 215 minutos de exposición y trabajo en clase de las 4 horas,
  con el reparto de la portada del capítulo: secciones 1 (15 min), 2 (55), 3 (35), 4 (40), 5 (45),
  6 (15) y 7 (10); 25 minutos para preguntas. Lo «para la casa» y el cuestionario no se proyectan.
  Las parejas de grupos solo se describen: la corrección por multiplicidad es del capítulo 9.

  El arco:
  · La pregunta: la jefa quiere saber si las madres llegan igual de controladas al parto según su
    afiliación. El analista trae tres p-valores. ¿Cuál responde?
  · Lo que hace falta: una sola prueba (1 y 2), saber qué contrasta (3), decir cuánto (4), usar el
    orden cuando lo hay (5), permutar la F (6) y auditar la conclusión (7).
  · La respuesta: ninguno de los tres. Los regímenes no tienen la misma distribución de consultas
    (H = 32,07), con épsilon cuadrado 0,27 (0,15 a 0,42). Cuáles difieren se prueba en el capítulo 9.
-->

## Tres regímenes, tres p-valores. ¿Cuál responde lo que preguntó la jefa? {.gancho etiqueta="La pregunta de hoy"}

¿Las madres llegan igual de controladas al parto según su afiliación: contributivo, subsidiado o sin asegurar?

???
Pedir una respuesta por escrito. Guardarlas: el cierre vuelve a ellas. Casi siempre alguien propone «el menor de los tres». Transición: primero, qué cuesta comparar de a dos.

# Una pregunta, no tres {seccion=sec1}

> Si los tres grupos son iguales, ¿con qué frecuencia alguna de las tres comparaciones sale «significativa»?

## Con k grupos hay k(k − 1)/2 parejas, y cada una puede fallar

| Grupos | Parejas |
|---:|---:|
| 3 | 3 |
| 5 | 10 |
| 6 | 15 |

- Las parejas comparten datos: no son independientes
- La cuenta \(1-0{,}95^{3}\) no aplica
- Es más honesto simular

???
Preguntar cuántas parejas habría con ocho sedes. Transición: antes de ver la simulación, que apuesten la cifra.

## Tres grupos iguales, tres pruebas al 5 %. ¿En cuántas de cada 100 veces «aparece» algo? {.pregunta etiqueta="R2 · Predecir"}

- 5
- Cerca de 12
- 15
- Casi 30

::: respuesta
Cerca de 12 de cada 100, aunque no hay diferencia alguna.
:::

???
Recoger votos a mano alzada. Quien marque 15 sumó como si las pruebas fueran disjuntas. Transición: el código que lo comprueba.

## La simulación lo cuenta {columnas=3:2}

```r Cuántas veces aparece algo cuando no hay nada {resaltar=3-8}
set.seed(2027)
una <- function() {
  x <- list(rnorm(30), rnorm(30), rnorm(30))
  p <- c(wilcox.test(x[[1]], x[[2]])$p.value,
         wilcox.test(x[[1]], x[[3]])$p.value,
         wilcox.test(x[[2]], x[[3]])$p.value)
  c(min(p) < 0.05, kruskal.test(x)$p.value < 0.05)
}
rowMeans(replicate(10000, una()))
```

|||

| Qué se cuenta | Proporción |
|---|---:|
| Algún par con p < 0,05 | 0,120 |
| Kruskal-Wallis con p < 0,05 | 0,048 |

???
Python da 0,117 y 0,046: sortea otros números. El error de simulación es de unas 0,003. Transición: esa es la regla de la sección.

## Primero una sola pregunta: ¿vienen los k grupos de la misma distribución? {.idea}

Cuáles difieren es otra pregunta, con su propia corrección: capítulo 9.

???
Dejar claro que hoy no se calculan p-valores por pareja. Transición: construyamos la prueba única con siete datos.

# Kruskal-Wallis a mano {seccion=sec2}

> Con siete datos en tres grupos, ¿cuántos repartos se ven tan separados como el observado?

## Ordene los siete tiempos: ¿qué rango promedio tiene cada canal? {.pregunta etiqueta="R1 · Traza"}

| Canal | Minutos |
|---|---|
| Chat | 11, 14 |
| Correo | 12, 17 |
| Formulario | 21, 25, 30 |

::: respuesta
Rangos: chat 1 y 3, correo 2 y 4, formulario 5, 6 y 7. Promedios: 2, 3 y 6. El de todos es 4.
:::

???
Datos ilustrativos. Como en el capítulo 5: juntar, ordenar, rango. Transición: cómo se mide la separación.

## La separación suma las distancias al promedio de todos, al cuadrado

$$2\,(2-4)^2+2\,(3-4)^2+3\,(6-4)^2=8+2+12=22$$

- Cada canal cuenta tantas veces como datos tiene
- Vale 0 si los tres promedios son 4
- Crece cuando los promedios se separan

???
Preguntar por qué se eleva al cuadrado. Transición: ¿22 es mucho?

## ¿22 es mucho? Se reparten siete fichas, numeradas de 1 a 7

| Reparto | Chat · correo · formulario | Separación |
|---|---|---:|
| Muy mezclado | 1,7 · 2,6 · 3,4,5 | 0 |
| El observado | 1,3 · 2,4 · 5,6,7 | 22 |
| Sin mezclarse | 1,2 · 3,4 · 5,6,7 | 25 |

???
Que cada pareja de estudiantes haga un reparto y diga su separación. Si los canales son iguales, todos los repartos son igual de probables. Transición: cuántos hay.

## ¿Cuántos repartos se separan tanto como el observado, o más? {.pregunta etiqueta="R1 · Traza"}

Tres grupos de 2, 2 y 3 fichas: \(21\times10=210\) repartos.

::: respuesta
Diez: 6 con los canales sin mezclarse (25) y 4 con el formulario en un extremo y los otros alternados (22).
:::

???
Las 6 son las 3! maneras de poner los canales en fila. Transición: el p-valor ya está.

## Diez de los 210 repartos: el p-valor exacto {.dato cifra="0,048"}

\((6+4)/210\). No ha hecho falta ninguna fórmula.

???
Es la idea de la permutación del capítulo 2 y de la suma de rangos del capítulo 5. Transición: ponerle nombre a la separación.

## H es la parte de la variación que queda entre grupos, por N − 1

$$H=(N-1)\,\frac{\text{separación}}{\text{variación total}}=6\cdot\frac{22}{28}=4{,}714$$

- Variación total: \(9+4+1+0+1+4+9=28\)
- Vale 0 sin separación y crece cuando los grupos se apartan

???
El factor N − 1 deja la cifra en la escala de la ji-cuadrado. Transición: la fórmula de los libros.

## La fórmula de los libros dice lo mismo {columnas=3:2}

$$H=\frac{12}{N(N+1)}\sum_{i=1}^{k}\frac{R_i^2}{n_i}-3(N+1)$$

|||

- \(n_i\): tamaño del grupo; \(R_i\): su suma de rangos; \(N\): total de datos
- Sin empates

<small>Fuente: Conover (1999), p. 289; Kloke y McKean (2014), p. 126.</small>

???
Con las sumas 4, 6 y 18. Transición: hacer la cuenta.

## Con las sumas 4, 6 y 18, H vale 4,714

$$H=\tfrac{12}{7\cdot 8}\left(\tfrac{4^2}{2}+\tfrac{6^2}{2}+\tfrac{18^2}{3}\right)-3\cdot 8=4{,}714$$

```r La misma cuenta y la función {resaltar=3}
a <- c(11, 14); b <- c(12, 17); c_ <- c(21, 25, 30)
kw <- kruskal.test(list(a, b, c_))
cat(sprintf("H = %.4f, p = %.4f\n", kw$statistic, kw$p.value))
#> H = 4.7143, p = 0.0947
```

???
Hacer la cuenta en el tablero antes de correr el código. Transición: ¿es 4,714 mucho?

## La ji-cuadrado da el doble que el conteo {.dato cifra="0,095"}

Con 2 grados de libertad. El conteo exacto da 0,048.

???
\(H=4{,}714\) es la separación 22 y 5,357 es la 25. Con el umbral en 5 %, la decisión cambia. Transición: ver la diferencia en toda la escala.

## La aproximación ji-cuadrado queda lejos de la distribución exacta {.plena}

![Probabilidad de que H llegue a h o más, grupos de 2, 2 y 3; la línea marca 4,714](../recursos/cap07/fig-nula.json){alto=430}

???
Datos ilustrativos. Señalar la línea vertical y leer las dos curvas. La ji-cuadrado es una aproximación de muestras grandes. Transición: ¿qué imprime el programa?

## Todos los repartos, en código

```r Los 210 repartos {resaltar=6-7}
r <- 1:7
H <- function(A, B) {
  C <- setdiff(r, c(A, B))
  12 / (7 * 8) * (sum(A)^2 / 2 + sum(B)^2 / 2 + sum(C)^2 / 3) - 3 * 8
}
nula <- unlist(combn(7, 2, function(A)
  combn(setdiff(r, A), 2, function(B) H(A, B)), simplify = FALSE))
obs <- H(c(1, 3), c(2, 4))
cat(sum(nula >= obs - 1e-9), "de", length(nula), "\n")
#> 10 de 210
```

???
El 1e-9 evita que un redondeo deje fuera los repartos empatados con el observado. Transición: la función no hace esto.

## La función no enumera

::: warn Atención
`kruskal.test` en R y `kruskal` en SciPy devolvieron 0,0947: el p-valor de la ji-cuadrado, también con siete datos.
:::

- Conover trae tablas exactas: tres grupos de hasta cinco casos, sin empates
- Con muestras tan pequeñas: enumerar o permutar

<small>Fuente: Conover (1999), p. 290.</small>

???
Abrir en vivo el R1 de la sección 2 del material («Otra muestra, a mano») y dar diez minutos. Transición: una pregunta sobre qué ve H.

## El formulario pasa a tardar 210, 250 y 300 minutos. ¿Qué le ocurre a H? {.pregunta etiqueta="R2 · Predecir"}

- Queda igual
- Crece diez veces
- Crece algo
- Baja

::: respuesta
Queda igual: los rangos siguen siendo 5, 6 y 7. \(H\) solo depende de ellos.
:::

???
Sirve para hablar de la resistencia a valores extremos y también de lo que se pierde. Transición: ¿qué fue lo que la prueba encontró distinto?

# Empates y alcance {seccion=sec3}

> Si la prueba rechaza, ¿qué fue exactamente lo que encontró distinto?

## Con empates, H se divide por un factor de corrección {columnas=1:1}

$$H_c=\frac{H}{1-\dfrac{\sum_j (t_j^3-t_j)}{N^3-N}}$$

- Los empatados comparten el rango medio
- Sus rangos varían menos: el total baja de 28 a 27
- \(t_j\): datos que comparten el valor repetido \(j\)

|||

Con 11, 14, 14, 17, 17, 25 y 30:

| Paso | Valor |
|---|---:|
| \(H\) sin corregir | 4,4375 |
| Factor | 0,9643 |
| \(H\) corregida | 4,6019 |

???
Dos parejas empatadas: la suma es 6 + 6 = 12 y el factor, 1 − 12/336. kruskal.test ya corrige (Kloke y McKean, p. 127). Corregir no vuelve exacta a la ji-cuadrado. Transición: la hipótesis.

## La alternativa habla de tender a valores mayores, no de medianas

- \(H_0\): las \(k\) distribuciones son iguales
- \(H_1\): al menos una población tiende a dar valores mayores que alguna de las otras
- Muestras aleatorias e independientes, escala al menos ordinal
- Las distribuciones son iguales o algunas tienden a valores mayores

<small>Fuente: Conover (1999), pp. 289-290.</small>

???
Subrayar «al menos una» y «alguna»: un rechazo no dice cuál. Transición: lo que dicen las ayudas de los programas.

## Para hablar de medianas falta un supuesto que la función no comprueba

::: warn No es una prueba de medianas
La ayuda de SciPy describe la nula como igualdad de medianas; la de R habla de parámetros de localización.
:::

Esa lectura necesita **igual forma**, con un posible corrimiento.

> En este curso, sin ese supuesto no se concluye sobre medianas.

???
Es la misma discusión del capítulo 5. Transición: ¿qué pasa si las formas difieren?

## Centros iguales, un grupo cinco veces más disperso. ¿Kruskal-Wallis rechaza el 5 %? {.pregunta etiqueta="R2 · Predecir"}

Tres grupos normales con media y mediana cero.

::: respuesta
Depende del tamaño del grupo disperso: puede rechazar bastante más o mucho menos que el 5 %.
:::

???
Que escriban su apuesta para un grupo disperso pequeño y para uno grande. Transición: la tabla.

## La dispersión mueve la tasa de rechazo en los dos sentidos

| Tamaños | Desviaciones | Rechazos al 5 % |
|---|---|---:|
| 20, 20, 20 | 1, 1, 1 | 0,049 |
| 20, 20, 20 | 1, 1, 5 | 0,079 |
| 30, 30, 10 | 1, 1, 5 | 0,127 |
| 10, 10, 40 | 1, 1, 5 | 0,010 |

> No sirve para detectar dispersión y tampoco es inmune a ella.

???
Simulación en R, semilla 2027, 10 000 réplicas. Por qué pesa el tamaño: la ji-cuadrado cuenta con cierta oscilación de cada rango promedio; con 30, 30 y 10, el del grupo disperso oscila 8,6 y la prueba cuenta con 6,0. Los tres diseños con dispersiones distintas incumplen el último supuesto. Si la pregunta es de dispersión, prueba de escala (capítulo 5). Transición: moverlo en vivo.

## Mueva un grupo, o solo su dispersión

1. Deje el centro de C en 0 y suba su dispersión a 4
2. Mire \(H\): ¿por qué casi no se mueve?
3. Ponga el centro en 0,5 y repita
4. ¿Qué hace ahora la dispersión?

???
Abrir el laboratorio R9 de la sección 3 del material. Las muestras son ideales, sin azar: la tasa de rechazo la dio la tabla anterior. Transición: un informe que hay que corregir.

## «El tiempo mediano de espera es distinto en alguna línea» (p = 0,03). ¿Qué cambia? {.pregunta etiqueta="R7 · Interpretar"}

Líneas de 30, 30 y 10 casos; la de 10 es la más irregular.

::: respuesta
Los datos no son compatibles con una misma distribución en las tres. La prueba no dice cuál difiere ni permite hablar del tiempo típico.
:::

???
Pedir dos oraciones escritas y qué mirarían antes de firmar: las distribuciones y los rangos promedio. Transición: rechazar no dice cuánto.

# Cuánto difieren {seccion=sec4}

> Además de decir que los regímenes difieren, ¿cómo se dice cuánto?

## Volvemos a la jefa: 40 madres por régimen {.plena fuente="DANE, Estadísticas Vitales 2024, variables NUMCONSUL y SEG_SOCIAL"}

![Consultas prenatales por régimen, en porcentaje de cada grupo](../recursos/cap07/fig-reg.json){alto=430}

???
Un minuto para mirar. Preguntar dónde está cada grupo y cuál se ve más disperso. Las madres se sortearon de las tablas de frecuencias. Transición: la prueba.

## Las tres medianas son 8, 6 y 4, y H = 32,07

```r Kruskal-Wallis con 120 madres {resaltar=1,4}
kw <- kruskal.test(consultas ~ regimen, data = d)
cat(sprintf("H = %.2f, gl = %d, p = %.1e\n",
            kw$statistic, kw$parameter, kw$p.value))
#> H = 32.07, gl = 2, p = 1.1e-07
cat(sprintf("H / (N - 1) = %.3f\n", kw$statistic / 119))
#> H / (N - 1) = 0.269
```

> Los datos no son compatibles con tres distribuciones iguales.

???
La jefa pregunta si p = 0,0000001 significa que la diferencia es enorme. No responderle todavía. Transición: la cifra que sí mide.

## Épsilon cuadrado: la parte de la variación de los rangos que queda entre grupos

$$\varepsilon^2=\frac{H}{N-1}$$

- Va de 0, rangos promedio iguales, a 1
- En los canales: \(22/28 = 0{,}79\)
- Otra fórmula, \((H-k+1)/(N-k)\), descuenta el azar

> El nombre no basta: escriba la fórmula.

???
Cuál entrega cada programa está plegado en la sección 4 del material. Transición: toda cifra lleva su margen.

## ¿Dónde hay que remuestrear para el intervalo de ε²? {.pregunta etiqueta="R2 · Predecir"}

- En las 120 madres juntas
- Dentro de cada régimen
- Solo en el régimen más pequeño

::: respuesta
Dentro de cada régimen, con percentiles 2,5 y 97,5: así se sortearon los datos. Ojo: ε² nunca es negativo; aun sin diferencias el intervalo queda por encima de 0 y no reemplaza la prueba.
:::

???
Remuestrear todo junto destruiría las diferencias que se quieren medir. Transición: el resultado.

## ε² = 0,27, con intervalo de 0,15 a 0,42 {.dato cifra="0,27"}

9 999 réplicas bootstrap dentro de cada régimen.

???
ε² no puede ser negativa: cerca de cero su intervalo percentil es poco fiable. Transición: la dirección de las diferencias.

## Las tres A describen hacia dónde van las diferencias

| Primero sobre segundo | A | IC 95 % |
|---|---:|---:|
| Contributivo sobre subsidiado | 0,74 | 0,63 a 0,84 |
| Contributivo sobre no asegurado | 0,85 | 0,76 a 0,93 |
| Subsidiado sobre no asegurado | 0,65 | 0,53 a 0,77 |

> Son descripciones. No se calculó un p-valor por pareja: eso pide corregir.

???
A es la probabilidad de que una madre del primer grupo tenga más consultas que una del segundo, con los empates a la mitad. Transición: cuidado con a quién representa la muestra.

## El efecto depende de cuántos haya en cada grupo

| Población descrita | ε² |
|---|---:|
| Muestra de 40 por régimen | 0,269 |
| Tabla completa (440 396) | 0,107 |
| Tabla ponderada, un tercio cada régimen | 0,243 |

> Una muestra igualada estima el efecto de una población igualada.

???
Las no aseguradas son menos del 4 % del registro. El 0,107 queda fuera del intervalo; el 0,243, dentro. Transición: el caso contrario, mucho n.

## Con 434 253 nacidos, el p-valor tiene más de treinta ceros y ε² es 0,0003 {.dato cifra="0,0003" fuente="DANE, Estadísticas Vitales 2024. Apgar al minuto por régimen, tabla completa"}

\(H=143{,}6\) y las tres medianas son 9.

???
No es una muestra aleatoria: son todos los registros con el dato. El p-valor no agrega nada y nada permite decir que la afiliación cause el puntaje. Transición: redactar.

## ¿Cuál de las dos frases se sostiene? {.pregunta etiqueta="R4 · Comparación"}

**A.** «Los regímenes difieren de forma muy significativa (p = 1e-07), así que el efecto es muy grande».

**B.** «H = 32,07 (2 gl), p = 1e-07; H/(N − 1) = 0,27 (IC 95 %: 0,15 a 0,42), con 40 madres por régimen».

::: respuesta
La B: da el efecto, su intervalo y el diseño. La A deduce el tamaño del efecto a partir del p-valor.
:::

???
Ligar con el caso del Apgar: p diminuto y efecto casi nulo. Transición: hasta aquí los grupos no tenían orden.

# Grupos con orden {seccion=sec5}

> Si de antemano se espera que los valores suban de un grupo al siguiente, ¿cómo se le dice eso a la prueba?

## Kruskal-Wallis daría lo mismo con los grupos en cualquier orden {.idea etiqueta="La información que no se usa"}

Jonckheere-Terpstra sí usa el orden, escrito antes de mirar los datos.

???
La investigadora del capítulo: a mayor nivel educativo, más consultas. Transición: cómo se cuenta.

## Separación perfecta, en el orden anunciado: ¿rechaza Kruskal-Wallis? {.pregunta etiqueta="R2 · Predecir"}

| Dosis | Respuestas |
|---|---|
| Baja | 5, 7 |
| Media | 9, 11 |
| Alta | 12, 14 |

::: respuesta
No: los 3! = 6 repartos sin mezclarse dan la misma H, y p = 6/90 = 0,067.
:::

???
Datos ilustrativos. Recordar los seis órdenes de la sección 2. Transición: ¿y si se usa el orden?

## Quien anuncia el orden solo cuenta ese orden

| Prueba | Repartos tan extremos | p |
|---|---:|---:|
| Kruskal-Wallis | 6 de 90 | 0,067 |
| Jonckheere-Terpstra | 1 de 90 | 0,011 |

> Gana potencia en la dirección anunciada y no ve las demás.

???
Kruskal-Wallis reparte su 5 % entre todas las maneras de diferir. Transición: cómo se cuenta el estadístico ordenado.

## J suma las U de todas las parejas de grupos ordenados

$$J=\sum_{u<v}U_{uv},\qquad \mathbb{E}(J)=\frac{N^2-\sum n_i^2}{4}$$

- \(U_{uv}\): parejas de datos en que gana el grupo posterior, medio punto por empate
- Se rechaza para valores grandes de \(J\)

<small>Fuente: Kloke y McKean (2014), p. 142.</small>

???
Es la U del capítulo 5, sumada. E(J) es la mitad de las parejas de datos de grupos distintos. Transición: que la cuenten.

## Tres dosis, dos respuestas cada una: ¿cuánto vale J? {.pregunta etiqueta="R1 · Traza"}

| Dosis | Respuestas |
|---|---|
| Baja | 5, 9 |
| Media | 7, 12 |
| Alta | 11, 14 |

::: respuesta
U = 3, 4 y 3: \(J=10\). Sin tendencia se esperarían 6.
:::

???
Datos ilustrativos. Cada pareja de grupos tiene cuatro parejas de datos. Transición: con cuatro por dosis y su varianza.

## Con cuatro respuestas por dosis, J = 41 de 48 parejas

Baja: 8, 11, 12, 15. Media: 10, 14, 17, 19. Alta: 16, 18, 21, 24.

Sin tendencia se esperarían 24.

| Cálculo | p |
|---|---:|
| Jonckheere, los 34 650 repartos, una cola | 0,0061 |
| Kruskal-Wallis exacto, mismos datos | 0,037 |

???
La aproximación normal y su varianza están plegadas en la sección 5 del material. kruskal.test informaría 0,049, el de la ji-cuadrado. Transición: ¿cuándo se permite una cola?

## ¿Cuándo es legítima la prueba a una cola? {.pregunta etiqueta="R8 · Criterio"}

- Si las medianas observadas salieron en orden
- Si el orden y la dirección se fijaron antes de ver los datos
- Si Kruskal-Wallis no alcanzó a rechazar

::: respuesta
Solo si se fijaron antes. Si se sabe que habrá tendencia, pero no hacia dónde, van dos colas.
:::

???
Elegir después es escoger, entre muchas preguntas, la que mejor sale. Transición: un caso que lo intenta.

## Ordenar las sedes por sus medianas y luego correr la prueba no vale {.idea etiqueta="R8 · El orden que apareció después"}

Se informa Kruskal-Wallis con su efecto y el orden queda como hipótesis para datos nuevos.

???
Caso del material: cinco sedes, p = 0,004 «de tendencia». La tendencia a favor está casi garantizada. En el taller lo comprueban por simulación. Transición: datos reales.

## Cinco niveles educativos, 25 madres en cada uno

```r La tendencia en la muestra {resaltar=1,4}
p <- jonckheereTest(x, nivel, alternative = "greater")  # corrige empates
cat(sprintf("z = %.3f, p = %.2e\n", p$statistic, p$p.value))
#> z = 5.279, p = 6.49e-08
cl <- jonckheere.test(x, nivel, alternative = "increasing")
cat(sprintf("J = %g, p = %.2e\n", cl$statistic, cl$p.value))
#> J = 4323, p = 8.79e-08
```

> Con empates, PMCMRplus corrige la varianza y clinfun 1.1.6 no.

<small>Fuente: DANE, Estadísticas Vitales 2024, variables NUMCONSUL y NIV_EDUM.</small>

???
Primaria o menos, secundaria, media, técnica o tecnológica, profesional o más. La primera es de PMCMRplus y la segunda de clinfun. Con muchos datos J se compara con una normal: z dice cuántas desviaciones queda por encima de lo esperado. Los empates reducen la varianza de J. En Python: kendalltau entre el nivel y las consultas. Transición: cuánto.

## En el 69 % de las parejas, tiene más consultas la madre de nivel más alto {.dato cifra="69 %" fuente="DANE, Estadísticas Vitales 2024. Muestra de 25 madres por nivel"}

\(J=4\,323\) de 6 250 parejas, frente a 3 125 sin tendencia. IC 95 %: 63 a 75.

???
Contando los empates a la mitad. Es una asociación en el registro: no dice que estudiar produzca más consultas. Transición: antes de correrla en su computador.

## Antes de correrla, revise el orden y los empates

::: warn Atención
Un `factor()` sin `levels` se ordena alfabéticamente, y `jonckheereTest` lo acepta sin avisar.
:::

- Grupos como números o factor ordenado, en el orden de la hipótesis
- Muestras pequeñas con empates: `nperm` en clinfun o enumerar

???
La comparación de las dos funciones con seis datos está plegada en la sección 5. Transición: un programa que cayó en la primera trampa.

## Este programa dice que no hay tendencia. ¿En qué línea está el error? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
library(clinfun)
respuesta <- c(8, 11, 12, 15, 10, 14, 17, 19, 16, 18, 21, 24)
dosis <- rep(c("baja", "media", "alta"), each = 4)
# la función pide números: se convierte la etiqueta
orden <- as.numeric(factor(dosis))
jonckheere.test(respuesta, orden, alternative = "increasing")
```

::: respuesta
En `factor(dosis)`: alta = 1, baja = 2, media = 3. Contrastó otro orden: J pasa de 41 a 15 y p, de 0,006 a cerca de 0,9.
:::

???
Se corrige con levels = c("baja", "media", "alta"). La función es la correcta; la pregunta que respondió, no. Transición: ¿qué se gana con el orden?

## El orden da potencia solo si la diferencia tiene esa forma {.plena}

![Potencia simulada: cuatro grupos normales de 15 casos, desviación 1, nivel 5 %](../recursos/cap07/fig-potencia.json){alto=430}

???
Medias: 0-0,25-0,5-0,75 (creciente), 0-0-0-0,75 (salto), 0-0,75-0,75-0 (sube y baja). 20 000 réplicas, semilla 2027. Con medias al revés, JT casi nunca rechaza. Kloke y McKean, p. 144. Transición: la ficha de las dos.

## Dos pruebas, dos preguntas

::: tarjetas {columnas=2}
### Kruskal-Wallis
¿Algún grupo tiende a valores mayores que otro? Efecto: \(\varepsilon^2\) y \(A\) por parejas.
### Jonckheere-Terpstra
¿Los valores suben siguiendo un orden fijado antes? Efecto: \(J\) sobre el número de parejas.
:::

> El orden se decide por la pregunta, no por los resultados.

???
Dejarla proyectada mientras copian la ficha. Transición: el jefe pide una F.

# ANOVA por permutación {seccion=sec6}

> ¿Se puede conservar la F de siempre y cambiar solo la manera de obtener su p-valor?

## Se calcula la F y se recalcula al repartir las etiquetas

::: flujo
1. **Calcular F** — variación entre grupos sobre la de dentro
2. **Repartir** — todas las etiquetas posibles, o una muestra de ellas
3. **Contar** — cuántos repartos dan una F igual o mayor
:::

> Sobre los datos y sobre los rangos son dos pruebas distintas.

???
Con pocos datos se recorren todos los repartos. Transición: antes de ver las cifras, una predicción.

## Con los mismos repartos, se permuta H y luego la F de los rangos. ¿Cómo salen? {.pregunta etiqueta="R2 · Predecir"}

- Iguales
- Menor el de F
- Menor el de H
- Sin relación

::: respuesta
Iguales: \(F=\dfrac{H/(k-1)}{(N-1-H)/(N-k)}\) crece siempre que crece \(H\).
:::

???
La deducción en tres pasos es trabajo para la casa. Transición: los siete tiempos.

## Sobre los datos y sobre los rangos, lados distintos del 5 %

| F sobre | F | p exacto |
|---|---:|---:|
| Los datos | 8,464 | 0,0571 |
| Los rangos | 7,333 | 0,0476 |

- El de los rangos coincide con Kruskal-Wallis exacto
- Miden cosas distintas: decida **antes** cuál responde su pregunta

???
Datos ilustrativos de la sección 2; los 210 repartos. Transición: con 120 madres no se puede listar todo.

## Con muchos datos se sortean repartos

```r F sobre las consultas por régimen {resaltar=3-5}
set.seed(2027)
obs <- F_de(g)
M <- 9999
b <- sum(replicate(M, F_de(sample(g))) >= obs - 1e-9)
cat(sprintf("F = %.2f   b = %d   p = %.4f\n", obs, b, (b + 1) / (M + 1)))
#> F = 19.62   b = 0   p = 0.0001
```

Efecto: \(\dfrac{2F}{2F+117}=0{,}25\) de la variación de las consultas queda entre grupos.

???
0,0001 es el menor p posible con ese m: no es que sea cero. En rangos, el efecto es ε² = 0,27. F_de está completa en la sección 6. Transición: ¿qué supone permutar?

## Permutar cambia la normalidad por la intercambiabilidad

::: definicion Intercambiables
Bajo la hipótesis nula, cualquier reordenamiento de las etiquetas es igual de probable que el observado.
:::

Si se quiere contrastar medias y las dispersiones difieren, **no** lo son.

???
Preguntar qué pasará con los diseños de la sección 3. Transición: la tabla.

## Permutar no protege contra las dispersiones distintas

| Tamaños | Desviaciones | F permutada | Kruskal-Wallis |
|---|---|---:|---:|
| 20, 20, 20 | 1, 1, 1 | 0,046 | 0,050 |
| 20, 20, 20 | 1, 1, 5 | 0,085 | 0,074 |
| 30, 30, 10 | 1, 1, 5 | 0,295 | 0,132 |
| 10, 10, 40 | 1, 1, 5 | 0,001 | 0,010 |

> Medias iguales en los cuatro diseños; rechazos al 5 %.

???
F permutada: 4 000 réplicas y 999 permutaciones; Kruskal-Wallis: 20 000; semilla 2027. Con el grupo disperso y pequeño, cerca de 30 de cada 100. Transición: una afirmación para discutir.

## «Como usé permutaciones, el nivel es exacto». ¿Cuándo es falso? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Cuando las observaciones no son intercambiables bajo la nula que interesa: por ejemplo, medias iguales con dispersiones distintas.
:::

???
Es la frase que más se repite en informes. Transición: auditar un informe completo.

# Audita a la IA {seccion=sec7}

> El programa corre y las cifras salen bien: ¿dónde puede estar el error?

## El programa calcula bien H, p y ε². ¿Qué línea no puede firmar? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
# d: consultas y régimen de las 120 madres
kw <- kruskal.test(consultas ~ regimen, data = d)
eps2 <- kw$statistic / (nrow(d) - 1)
cat("H =", kw$statistic, " p =", kw$p.value, " epsilon2 =", eps2, "\n")
if (kw$p.value < 0.05)
  cat("Las tres medianas poblacionales son distintas entre sí\n")
```

::: respuesta
La última. No se contrastaron medianas y un rechazo global no dice que los tres grupos difieran entre sí.
:::

???
La única línea que nadie ejecutó contra los datos es la que no calcula nada. Transición: que escriban la frase correcta.

## La frase que sí se puede firmar {.idea etiqueta="Redacción"}

Al menos un régimen tiende a más consultas que otro: H = 32,07 (2 gl), ε² = 0,27 (IC 95 %: 0,15 a 0,42).

???
Faltan las parejas con corrección: capítulo 9. Transición: el orden de trabajo.

## Ordene los pasos de una comparación de varios grupos {.pregunta etiqueta="R5 · Secuencia"}

- Calcular estadístico, efecto e intervalo
- Elegir la prueba y cómo calcular el p-valor
- Escribir la pregunta y decir si hay orden
- Redactar qué se afirma y qué queda por comparar
- Revisar independencia, escala y empates

::: respuesta
Pregunta y orden; independencia, escala y empates; prueba; cálculo; redacción.
:::

???
El orden de los grupos se declara antes de abrir los datos. Transición: emparejar.

## ¿Qué herramienta pide cada situación? {.pregunta etiqueta="R6 · Emparejar"}

1. Tres marcas, consumidores distintos, puntaje de 1 a 7
2. Cuatro dosis crecientes, dirección prevista
3. Tres grupos de tres casos, con empates
4. Dos grupos con igual centro: ¿cuál es más irregular?

::: respuesta
1, Kruskal-Wallis. 2, Jonckheere-Terpstra. 3, permutación completa de H. 4, prueba de escala.
:::

???
Sobra Friedman: es para datos en bloques, capítulo 8. Transición: volver a la pregunta del principio.

## Ninguno de los tres p-valores: la jefa hizo una sola pregunta {.cierre}

- Los regímenes no comparten la distribución de consultas: \(H=32{,}07\)
- Cuánto: \(\varepsilon^2=0{,}27\), de 0,15 a 0,42, con 40 por grupo
- Con un orden fijado antes, Jonckheere-Terpstra
- Permutar pide intercambiabilidad
- Para seguir: Taller 7; las parejas, en el capítulo 9

???
Volver a las respuestas del comienzo y corregirlas en voz alta. Recordar el cuestionario del capítulo como trabajo independiente.
