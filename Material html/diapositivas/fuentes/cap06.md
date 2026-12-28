---
modulo: ../../06_ENP_Estimacion_y_eficiencia.html
salida: ../06_ENP_Estimacion_y_eficiencia.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 165
---

<!--
  Capítulo 6 · Estimación y eficiencia. Las 3 horas, con el reparto que marca la portada del capítulo:
  secciones 1 (20 min), 2 (15), 3 (50), 5 (15), 6 (15), 7 (30) y 8 (20), y el resto para preguntas.
  De la sección 4 entra una sola lámina (dentro de la 3). Lo «para la casa» no se proyecta.

  El arco:
  · La pregunta: la prueba dio p = 0,039 y la coordinadora pregunta cuántos puntos subieron.
  · Lo que hace falta: una cifra que salga de la misma prueba (1 y 2), su margen (3), aplicarlo a
    datos reales (5), saber cuándo el cero engaña (6) y cuánto cuesta usar rangos (7 y 8).
  · La respuesta: 4,75 puntos, IC 96,1 %: 0,5 a 9.
-->

## La prueba dio p = 0,039. ¿Cuántos puntos subieron? {.gancho etiqueta="La pregunta de hoy"}

Ocho personas, una prueba de lectura antes y después de un taller.

???
Recoger dos o tres propuestas de cifra y anotarlas en el tablero: casi siempre salen la media y la mediana. Preguntar de dónde saldría un margen. Transición: busquemos una cifra que salga de la misma cuenta que la prueba.

# Promedios de Walsh {seccion=sec1}

> ¿Qué valor central sale de la misma información que usan los rangos con signo?

## Las diferencias admiten varias cifras centrales

Después menos antes, ocho personas: **6, −2, 9, 4, 11, −1, 7, 3**.

- Media: 4,6 puntos (4,625)
- Mediana: 5 puntos
- La prueba no usó ninguna de las dos: ordenó tamaños y sumó rangos

$$\hat\theta=\operatorname{med}_{i\le j}\,\frac{D_i+D_j}{2}$$

<small>Fuente: Kloke y McKean (2014), p. 19. Datos ilustrativos.</small>

???
Se forman todas las parejas, cada dato consigo mismo incluido: son n(n+1)/2 promedios de Walsh. El estimador de Hodges-Lehmann de una muestra es su mediana. Transición: hagámoslo con tres datos.

## Con las diferencias −2, 2 y 8, ¿cuánto vale el estimador? {.pregunta etiqueta="R1 · Traza"}

Escriba los seis promedios, ordénelos y tome la mediana.

::: respuesta
−2, 0, 2, 3, 5, 8. La mediana de los seis es (2 + 3)/2 = 2,5.
:::

???
Dar dos minutos en el cuaderno. La tabla de traza completa es el R1 de la sección 1. Transición: con ocho datos son 36 promedios.

## Con ocho datos, la mediana de 36 promedios es 4,75 {columnas=3:2}

```r Una muestra {resaltar=2-3,6}
d <- c(6, -2, 9, 4, 11, -1, 7, 3)
sumas <- outer(d, d, "+") / 2
walsh <- sort(sumas[upper.tri(sumas, diag = TRUE)])
length(walsh)
#> [1] 36
median(walsh)
#> [1] 4.75
```

|||

- Puestos 18 y 19: 4,5 y 5
- `wilcox.test(d, conf.int = TRUE)` da la misma cifra
- En Python se arma con los promedios ordenados

???
La tabla triangular de los 36 promedios está en la sección 1: mostrarla desde el material. Transición: ¿qué centro es este?

## Estima la pseudomediana, que no siempre es la mediana

::: definicion Pseudomediana
La mediana del promedio de dos diferencias tomadas al azar y por separado.
:::

- Coincide con la mediana si la distribución es simétrica
- Si no lo es, el intervalo que sigue **no** es para la mediana
- Resiste que se dañe cerca del 29 % de los datos; la mediana, la mitad

<small>Fuente: ayuda de wilcox.test, R 4.6.2; Kloke y McKean (2014), p. 29.</small>

???
Ejemplo rápido (R2 de la sección): si el 11 se digita como 1100, la media pasa de 4,6 a 140,75 y el estimador, de 4,75 a 5. Transición: ¿y con dos grupos?

# Dos grupos {seccion=sec2}

> Para decir cuánto se corre un grupo respecto de otro, ¿basta con restar las dos medianas?

## El proceso B tarda más. ¿Cuántos minutos? {.pregunta etiqueta="R2 · Predecir"}

A: 12, 15, 19, 24 minutos. B: 20, 23, 29, 31, 46.

::: respuesta
La resta de las medianas es 12. La mediana de las 20 restas B − A es 10,5. Son dos cifras distintas.
:::

???
Pedir la cuenta antes de revelar. Datos ilustrativos. Transición: la que acompaña a Mann-Whitney es la segunda.

## El estimador es la mediana de las restas {columnas=3:2}

```r Veinte restas {resaltar=3,6-7}
a <- c(12, 15, 19, 24)
b <- c(20, 23, 29, 31, 46)
difs <- outer(b, a, "-")
median(difs)
#> [1] 10.5
median(b) - median(a)
#> [1] 12
```

|||

$$\hat\Delta=\operatorname{med}_{i,j}\,(Y_j-X_i)$$

<small>Fuente: Kloke y McKean (2014), p. 57.</small>

???
La ayuda de R llama a la confusión con la resta de medianas un malentendido común. Transición: el ejemplo que no deja dudas.

## Las dos medianas son 5 y, aun así, el desplazamiento estimado no es cero {.dato cifra="3"}

X: 1, 2, 5, 6, 7 · Y: 4, 4, 5, 9, 12

???
Medianas 5 y 5; la mediana de las 25 restas Y − X es 3. Transición: ¿cuándo se puede llamar «lo que se corrió»?

## «Desplazamiento» es un supuesto, no una cuenta

- Supuesto: \(Y\) se distribuye como \(X+\Delta\)
- Con él, \(\Delta\) es a la vez la diferencia de medianas, de cuartiles y, si existen, de medias
- Sin él, la cifra sigue describiendo las restas entre un dato de cada grupo

<small>Fuente: Conover (1999), p. 282.</small>

???
Es el supuesto del capítulo 5. Transición: ya hay cifra; falta el margen.

# El intervalo invierte la prueba {seccion=sec3}

> Si la prueba dice que el centro no es cero, ¿qué valores del centro no rechazaría?

## El intervalo reúne los centros que la prueba no rechaza

- Reste \(\theta_0\) a cada diferencia y aplique la prueba
- Guarde los \(\theta_0\) no rechazados al 5 %
- Sin empates, \(T^+\) cuenta los promedios de Walsh por encima de \(\theta_0\)

$$T^+(\theta_0)=\#\{(i,j):\ i\le j,\ (D_i+D_j)/2>\theta_0\}$$

<small>Fuente: Conover (1999), p. 362.</small>

???
La prueba parte de un valor y dice si los datos lo admiten; el intervalo recorre los valores y reúne los admitidos. Transición: veámoslo recorrer.

## Al mover el centro, el p-valor sube a saltos {.plena fuente="Datos ilustrativos: las ocho diferencias"}

![La línea discontinua marca el 5 %; la franja, de 0,5 a 9](../recursos/cap06/fig-inversion.json){alto=420}

???
Abrir el laboratorio R9 de la sección 3 y mover el centro. Preguntar entre qué valores deja de rechazar. En 0,5 y 9 exactos la prueba da p = 0,047: el intervalo se informa cerrado. Transición: ¿de dónde salen esos dos números?

## Los extremos son dos promedios, contados desde cada punta

Con \(n=8\) hay 256 asignaciones de signos.

| Suma \(T^+\) | Asignaciones | Probabilidad |
|---|---:|---:|
| 3 o menos | 5 | 0,020 |
| 4 o menos | 7 | 0,027 |

- Se dejan 3 promedios fuera en cada punta: \(k=4\)
- Nivel: \(1-2\cdot 5/256 = 96{,}1\,\%\)

<small>Fuente: Conover (1999), pp. 360-362. Cobertura exacta con distribución continua y simétrica: Kloke y McKean (2014), p. 19.</small>

???
El mayor escalón que no pasa de 0,025 es el de 3. El R5 «ordene los pasos» queda para la casa. Transición: ahora con la función.

## La función y la cuenta a mano coinciden

```r Intervalo de una muestra {resaltar=1,6-7}
res <- wilcox.test(d, conf.int = TRUE)
res$conf.int[1:2]
#> [1] 0.5 9.0
attr(res$conf.int, "conf.level")
#> [1] 0.9609375
k <- qsignrank(0.025, 8)              # 4
walsh[c(k, length(walsh) - k + 1)]
#> [1] 0.5 9.0
```

???
SciPy 1.18.1 no trae función para este intervalo: en Python se arma con los promedios ordenados. Transición: ¿qué nivel se escribe en el informe?

## Se informa el nivel que se alcanzó, no el que se pidió {.idea}

4,75 puntos (IC 96,1 %: 0,5 a 9; p = 0,039).

???
Es la redacción completa. El intervalo no incluye el cero, en acuerdo con la prueba, y es ancho: con ocho personas no da para más.

## Cinco parejas, todas suben. ¿Qué intervalo del 95 % sale? {.pregunta etiqueta="R2 · Predecir"}

Diferencias: 3, 5, 6, 8, 9.

::: respuesta
De −∞ a +∞, con nivel 1 y sin mensaje de error. El menor p-valor posible a dos colas es 2/32 = 0,0625.
:::

???
Ningún valor se puede rechazar al 5 %. Transición: con dos grupos, el mismo razonamiento.

## Con dos grupos, «no significativo» oculta media historia {columnas=1:1}

```r Procesos A y B {resaltar=1}
res <- wilcox.test(b, a, conf.int = TRUE)
res$estimate[[1]]
#> [1] 10.5
res$conf.int[1:2]
#> [1] -1 31
attr(res$conf.int, "conf.level")
#> [1] 0.968254
res$p.value
#> [1] 0.06349206
```

|||

- IC 96,8 %: −1 a 31 minutos
- Admite que B no tarde más
- Y también que tarde media hora más

<small>Fuente: Conover (1999), p. 283. Datos ilustrativos.</small>

???
Los extremos son dos restas ordenadas y el puesto sale de la distribución nula de U. Transición: compruebe que sabe leer un intervalo.

## El intervalo es de 0,5 a 9. ¿Qué afirmación es correcta? {.pregunta etiqueta="R7 · Interpretación"}

1. Contiene el 96 % de las diferencias observadas
2. Reúne los centros que la prueba no rechaza
3. El centro está ahí con probabilidad de 96 %
4. Reúne los cambios que tendrá la próxima persona

::: respuesta
La 2. El 96 % habla del procedimiento repetido, no de este intervalo.
:::

???
Transición: una advertencia sobre el programa antes de pasar a datos reales.

## Con empates o 50 datos o más, R cambia de método

| Caso en R 4.6.2 | Intervalo | Nivel que anota |
|---|---|---|
| Menos de 50, sin empates | Exacto | El alcanzado |
| Dos grupos, menos de 50, con empates | Exacto, con esos empates | El alcanzado |
| 50 o más, o `exact = FALSE` | Aproximación normal | El pedido |

::: warn Una muestra o pares con empates o ceros
El intervalo puede no invertir su propia prueba. Ejecute también con `-d`: si no se reflejan, tome de cada lado el límite más lejano y dígalo.
:::

<small>Fuente: ayuda y código de wilcox.test, R 4.6.2.</small>

???
Es la única idea de la sección 4 que entra en clase. Ejemplo del recuadro: −3, −2, −1, 1, 1, 2, 3, 5, 6, 6, 7 da de 0 a 5, y con los signos cambiados, de −4,5 a 0,5; se informa de −0,5 a 5. El resto de la sección es trabajo independiente. Transición: datos del país.

# Consultas prenatales {seccion=sec5}

> ¿Cuántas consultas prenatales de más reciben las madres de un régimen que las del otro?

## Las 3 600 restas van de −15 a 15 consultas {.plena fuente="DANE, Estadísticas Vitales 2024. Muestra de 60 madres por régimen"}

![Contributivo menos subsidiado; en morado oscuro, 1 y 2](../recursos/cap06/fig-restas.json){alto=420}

???
El intervalo que viene no es la franja donde cae la mayoría de las restas: es para la mediana de las restas. Transición: las cifras.

## La madre del contributivo tiene cerca de una consulta más

| Medida (contributivo menos subsidiado) | Valor |
|---|---:|
| Hodges-Lehmann (IC 95 %: 1 a 2) | 1 |
| Diferencia de medianas | 2 |
| Diferencia de medias (IC 95 % t: 0,25 a 2,15) | 1,2 |
| A: compara una madre de cada régimen | 0,663 |

- Gana 60,9 %, empata 10,7 %, pierde 28,4 %

<small>Fuente: DANE, Estadísticas Vitales 2024. Muestra de 60 por régimen.</small>

???
Las tres cifras van en la misma dirección, pero no coinciden: la mediana de las restas no es la resta de las medianas. Con 60 por grupo R usa la aproximación normal: el 95 % es el pedido. No se habla de causas: los dos grupos difieren en muchas otras cosas. Transición: mire el límite inferior.

## La prueba rechaza 0,5 y no rechaza 1. ¿Dónde empieza el intervalo? {.pregunta etiqueta="R8 · Criterio"}

::: respuesta
En 1. En 0 (p = 0,002) y en 0,5 (p = 0,038) se rechaza; en 1 ya no (p = 0,36). El extremo marca dónde cambia la decisión; con datos discretos se incluye y el nivel se lee como «al menos 95 %».
:::

<small>Fuente: Conover (1999), p. 282.</small>

???
Los límites solo pueden terminar en enteros porque las restas lo son. Transición: lo que escribiría una IA.

## La IA dio un «IC 95 %» de −7 a 8. ¿En qué se equivocó? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
difs <- outer(contrib, subsid, "-")
hl   <- median(difs)
ic   <- quantile(difs, c(0.025, 0.975))
cat("HL:", hl, " IC 95 %:", ic, "\n")
```

::: respuesta
Los percentiles dicen entre qué valores cae casi toda resta entre dos madres. No miden la incertidumbre del estimador. El intervalo va de 1 a 2.
:::

???
Los percentiles no se achican al crecer la muestra. Transición: a veces el estimador da cero.

# Cuando el estimador da cero {seccion=sec6}

> ¿Cómo puede la prueba encontrar una diferencia y el estimador decir que es cero?

## El Apgar sube en cien recién nacidos (p < 0,001) y el desplazamiento estimado es cero {.dato cifra="0"}

R informa además un intervalo de 0 a 0. Ninguna pareja baja y 22 suben.

???
Dejar que protesten: «el programa se equivocó». El intervalo [0, 0] no significa certeza: con tantos empates no apoye la conclusión en él. La tabla sin empates da de 0 a 0,5. Transición: por qué sale cero.

## La mediana cae en los ceros y la prueba mira el desbalance {columnas=1:1}

### Parejas, minuto 1 y 5

- 78 de 100 no cambian
- 3 081 de 5 050 promedios valen cero
- 22 suben, ninguno baja

|||

### Pretérmino y a término

- 31,9 % de las parejas empata
- A = 0,569, no 0,5
- El bloque de empates ocupa el centro

<small>Fuente: DANE, Estadísticas Vitales 2024. Muestras de los capítulos 4 y 5.</small>

???
Con parejas, la prueba pregunta si las diferencias son simétricas alrededor de cero; con dos grupos, cuántas veces gana cada uno. Transición: ¿falló el estimador?

## «Hodges-Lehmann dio cero, así que falló». ¿Qué responde? {.pregunta etiqueta="R8 · Criterio"}

Un colega propone reportar la diferencia de medias, 0,31 puntos.

::: respuesta
No falló: cerca de un tercio de las restas es cero. Informe A = 0,569 (0,508 a 0,629) y los porcentajes de parejas que gana, empata y pierde. La media promedia una escala ordinal.
:::

???
No conviene cambiar el cero por otra cifra solo porque da distinto de cero.

## Un 0 no dice «no hay diferencia» {.idea}

Con datos discretos y muchos empates, informe A o los porcentajes que suben, quedan igual y bajan.

???
Además, el Apgar es ordinal: restar puntajes supone que cada punto vale lo mismo. Transición: queda la objeción de que los rangos botan información.

# Eficiencia de Pitman {seccion=sec7}

> Si se usan solo los rangos, ¿cuántos datos de más hay que pagar para detectar lo mismo que con la t?

## La ARE compara tamaños de muestra en el límite

::: definicion Eficiencia asintótica relativa
Límite del cociente \(n_2/n_1\) de tamaños que dan la misma potencia al mismo nivel, cuando las muestras crecen y la alternativa se acerca a la nula.
:::

$$\mathrm{ARE}(\text{rangos},t)=12\,\sigma^2\left(\int f(x)^2\,dx\right)^{2}$$

<small>Fuente: Conover (1999), p. 112; Kloke y McKean (2014), p. 72.</small>

???
ARE 1,5 quiere decir que, a la larga, la prueba 2 necesita 150 datos donde la 1 usa 100. Si la diferencia quedara fija, con muchos datos ambas la detectarían siempre. La fórmula es para un desplazamiento con varianza finita. Transición: cuánto vale.

## Los rangos pierden poco y pueden ganar mucho

| Distribución | Rangos frente a t | Signo frente a t |
|---|---:|---:|
| Normal | 0,955 | 0,637 |
| Uniforme | 1 | 0,333 |
| Logística | 1,097 | 0,822 |
| Laplace | 1,5 | 2 |
| Exponencial (dos muestras) | 3 | — |
| La menos favorable | 0,864 | — |

> Con desplazamiento y varianza finita, los rangos nunca pierden más del 13,6 %.

<small>Fuente: Conover (1999), pp. 164, 284 y 363-364; logística y exponencial de los rangos y logística del signo, cálculo propio.</small>

???
La cota no vale para el signo. Las tres cuentas a mano (normal, uniforme, Laplace) quedan para la casa. Transición: ¿qué pasa si la normal se ensucia un poco?

## Un 5 % de datos con desviación 3 sube la ARE a 1,196 {.plena fuente="Cálculo propio; valor al 5 %: Kloke y McKean (2014), p. 72"}

![Normal contaminada](../recursos/cap06/fig-are.json){alto=420}

???
Señalar el cruce con 1: con muy poca contaminación los rangos ya adelantan a la t. Transición: leer bien una ARE.

## Con datos normales, signo frente a rangos es 2/3. ¿Qué significa? {.pregunta etiqueta="R2 · Predecir"}

1. Con diez datos, el signo detecta dos de cada tres
2. En muestras grandes, los rangos piden la mitad más
3. El signo aprovecha dos tercios de los datos
4. En muestras grandes, el signo pide la mitad más

::: respuesta
La 4: donde los rangos usan 100 datos, el signo necesita 150.
:::

???
Transición: la palabra clave es «en muestras grandes».

## La ARE no es la potencia de su muestra

- No asegura nada con diez datos
- No arregla un nivel que la prueba no puede alcanzar
- Con Laplace, el signo tiene ARE 4/3 frente a los rangos con signo, y en muestras pequeñas pierde

<small>Fuente: Conover (1999), p. 364.</small>

???
Para una muestra concreta se simula. Transición: eso es lo que hace la sección 8.

# Potencia y cuándo no usar rangos {seccion=sec8}

> Con la muestra que usted puede pagar, ¿qué prueba detecta más?

## Con Laplace y n = 10, ¿ganan siempre los rangos a la t? {.pregunta etiqueta="R2 · Predecir"}

Una muestra; el desplazamiento puede ser 0,25; 0,50; 0,75 o 1 desviación.

::: respuesta
No. Ganan con 0,25 y 0,50; en 0,75 empatan y en 1 gana la t. Sí superan al signo en los cuatro.
:::

???
Comprobarlo en el laboratorio R9 de la sección 8. Con 5 casos no pueden rechazar al 5 %. Transición: el panorama con desplazamiento 0,50.

## Con Laplace y desplazamiento 0,50, los rangos adelantan desde 10 casos {.plena fuente="Simulación del capítulo: 20 000 muestras por combinación, semilla 2027"}

![Una muestra](../recursos/cap06/fig-potencia.json){alto=420}

???
Con dos grupos: con normales los rangos pierden muy poco desde 20; con Laplace o contaminada, Mann-Whitney supera con claridad a la t desde 20; con uniforme y 20 por grupo la t va adelante. Transición: hay casos en que la pregunta no es para rangos.

## Hay preguntas que una prueba de rangos no responde

::: tarjetas {columnas=2}
### Importa un promedio
Un presupuesto depende de la media, no de Hodges-Lehmann.
### La muestra no alcanza
Con 5 parejas no se rechaza al 5 % a dos colas.
### Colas livianas, puntajes como números
Conover prefiere los métodos de la normal.
### Dependencia o ajuste
Medidas repetidas o covariables piden otro diseño o un modelo.
:::

<small>Fuente: Conover (1999), pp. 116-117.</small>

???
Ejemplo: la aseguradora que proyecta el gasto total usa la media con intervalo por remuestreo. Si la escala solo ordena, ni la media ni el desplazamiento quedan bien definidos y A es lo más defendible. La prueba se elige antes de ver los resultados.

## Subieron 4,75 puntos, con un margen de 0,5 a 9 {.cierre}

- Hodges-Lehmann: mediana de promedios o de restas
- El intervalo invierte la prueba: 96,1 %, el alcanzado
- Con muchos empates, informe A o los porcentajes
- La ARE es un límite; para su muestra, simule
- Para la próxima clase: Taller 6

???
Volver a las cifras anotadas al comienzo y decir cuál sale de la prueba. El capítulo 7 pregunta qué hacer con tres grupos o más.
