---
modulo: ../../11_ENP_Bondad_de_ajuste.html
salida: ../11_ENP_Bondad_de_ajuste.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 270
---

<!--
  Capítulo 11 · Bondad de ajuste. Los 270 minutos que la portada marca «en clase»:
  secciones 1 (40 min), 2 (45), 3 (65), 4 (45), 5 (40), 6 (20) y 7 (15), y 30 para preguntas.
  El tiempo incluye trazas, programas, laboratorio y actividades del material.
  Fuera: lo plegado, lo marcado «Para la casa» (retos R7 y R8) y el cuestionario.

  El arco:
  · La pregunta: una prueba dio p = 0,92 y la analista escribió «los datos son normales».
    ¿Qué puede escribir de verdad?
  · Lo que hace falta: medir distancia con categorías (1) y con la curva acumulada (2), no usar la
    tabla equivocada (3), saber qué ve cada prueba (4), mirar dónde falla (5), separar tamaño de
    evidencia (6) y llevarlo a datos sintéticos (7).
  · La respuesta: no se detectó desviación con esa prueba; la cola de bajo peso se juzga aparte.
-->

## Con 200 pesos, p = 0,92. ¿Puede escribir que «los datos son normales»? {.gancho etiqueta="La pregunta de hoy"}

Una analista va a comprar incubadoras con esa frase.

???
Pedir una respuesta escrita en dos líneas y guardarla. Entre los nacimientos del año, los de menos de 1500 g son unas quince veces más de lo que anuncia la normal. El cierre vuelve aquí. Transición: antes, qué es una prueba de ajuste.

## Los pesos son de Estados Unidos, no de Colombia {.arriba fuente="NCHS, Natality public use file, 2024. DANE, EEVV 2024, variable PESO_NAC"}

- Nacimientos de 2024, de un solo bebé y de madres residentes
- En los microdatos del DANE el peso viene en ocho intervalos, no en gramos
- La muestra de 200, de 24 a 42 semanas, la entrega el docente y no se publica

???
Decirlo una vez y sostenerlo: nada de lo de hoy se afirma sobre Colombia. Transición: la pregunta de una prueba de ajuste.

# Categorías: ji-cuadrado de ajuste {seccion=sec1}

> Veinte seises en sesenta lanzamientos. ¿Trampa o racha?

## No rechazar un modelo no lo confirma {.idea}

La nula dice que los datos vienen del modelo. Otros modelos pasarían la misma prueba.

???
Es la primera idea y la que se olvida al final. Rechazar: evidencia en contra. No rechazar: nada a favor en particular. Transición: el dado.

## Antes de calcular: ¿qué miraría además de los seises? {.pregunta etiqueta="Pregunta para la clase"}

En un torneo de parqués, 60 lanzamientos dan 20 seises. Se esperaban 10.

::: respuesta
Las seis caras, lo esperado en cada una y una regla escrita antes de discutir.
:::

???
Dejar que propongan la regla. Anotar quien diga «p menor que 0,05». Transición: la estadística que resume las seis caras.

## El seis pone 10 de los 13,4 puntos {fuente="Conteos ilustrativos"}

| Cara | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|
| Observado | 5 | 8 | 9 | 8 | 10 | 20 |
| Esperado | 10 | 10 | 10 | 10 | 10 | 10 |
| Aporte | 2,5 | 0,4 | 0,1 | 0,4 | 0 | 10 |

> \(X^2 = 13{,}4\), 5 grados de libertad, p = 0,02

???
Se esperan 10 por cara. Calcular en el tablero la primera cara y el seis: restar, elevar al cuadrado y dividir por lo esperado, porque diez de más pesan según cuánto se esperaba. Con la regla escrita antes, p = 0,02 es evidencia contra el dado justo. Transición: la regla general.

## X² suma cuánto se aparta cada categoría de lo esperado {fuente="Conover (1999), pp. 240-241"}

$$X^2=\sum_{j=1}^{c}\frac{(O_j-E_j)^2}{E_j},\qquad E_j=np_j$$

- Muestra aleatoria; basta una escala nominal
- Modelo completamente dado: se compara con ji-cuadrado de \(c-1\) grados de libertad
- Es una aproximación: puede fallar con esperados muy pequeños

???
Es la cuenta que se acaba de hacer. Se resta 1 porque los conteos suman n: conocidos cinco, el sexto queda fijado. Transición: en R.

## La función confirma la cuenta a mano

```r El dado, paso a paso {resaltar=2-3}
x <- c(5, 8, 9, 8, 10, 20)
E <- rep(sum(x) / 6, 6)
aporte <- (x - E)^2 / E
pchisq(sum(aporte), 5, lower.tail = FALSE)
#> [1] 0.0199
chisq.test(x)$p.value
#> [1] 0.0199
```

???
En Python es chisquare, con el mismo resultado; el programa completo está en la sección 1. Transición: p no dice el tamaño.

## El tamaño de la desviación se lee aparte: w = 0,47 {.dato cifra="w = 0,47"}

\(w=\sqrt{X^2/n}\). Seises: 0,333, IC 95 %: 0,22 a 0,47, fuera de 1/6.

???
El intervalo se miró porque el seis llamó la atención: se describe, no es una segunda prueba independiente. Transición: háganlo ustedes.

## Otro dado: 12, 7, 11, 9, 6 y 15. Calcule X² y decida al 5 % {.pregunta etiqueta="R1 · Traza"}

El cuantil 0,95 de una ji-cuadrado con 5 grados de libertad es 11,07.

::: respuesta
Aportes 0,4; 0,9; 0,1; 0,1; 1,6 y 2,5: X² = 5,6. No se rechaza el dado justo.
:::

???
Cinco minutos en el cuaderno. No rechazar no prueba que el dado sea justo. Transición: con 600 lanzamientos.

## Con 600 lanzamientos y las mismas proporciones, ¿qué pasa con X² y w? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
X² se multiplica por diez y w queda igual.
:::

???
Es la semilla de la sección 6. Transición: ¿y si el modelo tiene parámetros que no conozco?

## Cada parámetro estimado con los conteos resta un grado de libertad {.dato cifra="c − 1 − k" fuente="Kloke y McKean (2014), pp. 34-35"}

Con un parámetro y cuatro clases quedan \(4-1-1=2\).

???
La resta vale si el parámetro se estima a partir de los conteos por clase; la simulación que lo muestra está plegada en la sección 1. Transición: también las clases son una decisión.

## Probar cuatro agrupaciones y reportar la menor rechaza el 15,5 % {.dato cifra="15,5 %" fuente="Simulación del capítulo, 100 000 repeticiones con un dado justo"}

Con una sola agrupación fijada antes, cerca del 5 % (4,8 % con las seis caras).

???
Pares contra impares, bajas contra altas, el seis contra el resto. Es la multiplicidad del capítulo 9 escondida en los cortes. Transición: ¿y con cinco datos?

# La curva acumulada: KS de una muestra {seccion=sec2}

> Cinco esperas de bus, casi todas cortas. No alcanzan para armar categorías.

## ¿Se cumple «un bus cada diez minutos»? {.gancho}

Esperas de la mañana: 0,8 · 1,5 · 2,1 · 3,0 · 6,4 minutos.

???
Si pasa cada diez minutos y usted llega al azar, la espera es uniforme de 0 a 10. Preguntar qué esperarían ver. Datos ilustrativos. Transición: comparar escalones con una recta.

## A los 3 minutos ya habían pasado 4 de 5 buses; el horario promete 0,30 {.dato cifra="0,80 − 0,30 = 0,50" fuente="Datos ilustrativos"}

La escalera S sube 1/5 en cada espera. F0 es la línea del horario.

???
Medir en el tablero la distancia en 3 minutos y preguntar en qué otros puntos medir. Como la escalera salta, en cada dato se mide después (i/n) y antes ((i−1)/n). Transición: los cinco datos.

## Con las cinco esperas, D = 0,50 {fuente="Datos ilustrativos"}

| x | F0(x) | i/n − F0 | F0 − (i−1)/n |
|---:|---:|---:|---:|
| 0,8 | 0,08 | 0,12 | 0,08 |
| 1,5 | 0,15 | 0,25 | −0,05 |
| 2,1 | 0,21 | 0,39 | −0,19 |
| 3,0 | 0,30 | **0,50** | −0,30 |
| 6,4 | 0,64 | 0,36 | −0,16 |

???
D⁺ es el mayor de la tercera columna y D⁻ el de la cuarta. Transición: verlo en la figura.

## D es la mayor distancia vertical entre la muestra y el modelo {.plena fuente="Datos ilustrativos. Modelo: uniforme de 0 a 10"}

![La escalera es la muestra; la recta punteada, el modelo](../recursos/cap11/fig-ks.json){alto=440}

???
La escalera es S, la del capítulo 5; F0 se fija antes de ver datos. Señalar el segmento en 3 minutos. Transición: la regla general.

## D⁺ mira por encima del modelo y D⁻ por debajo {fuente="Nombres de R; Conover (1999), p. 431"}

$$\begin{gathered}D^+=\max_i\left(\tfrac{i}{n}-F_0(x_{(i)})\right)\\D^-=\max_i\left(F_0(x_{(i)})-\tfrac{i-1}{n}\right)\end{gathered}$$

\(D\) es la mayor de las dos; \(x_{(i)}\) es el dato del puesto \(i\).

???
Conover llama T⁺ a la distancia contraria, con el modelo por encima. Explicar por qué i menos 1 en la segunda: el escalón antes de saltar. Transición: ¿es mucho 0,50?

## Cincuenta puntos de diferencia y p = 0,112 {.dato cifra="p = 0,112" fuente="ks.test exacto, n = 5"}

Con cinco datos, el azar produce distancias así una de cada nueve veces.

???
La banda de confianza al 95 % es la escalera más o menos 0,56: demasiado ancha para afirmar mucho (Conover, pp. 438-439). Transición: el turno de la tarde.

## Tarde: 2,7 · 4,9 · 5,5 · 8,0 · 9,6. ¿Cuánto vale D? {.pregunta etiqueta="R1 · Traza"}

::: respuesta
D⁺ = 0,05, D⁻ = 0,29 (en 4,9 minutos). D = 0,29.
:::

???
Completar las dos columnas en el cuaderno. Transición: ¿qué pasa si cambian las unidades?

## En segundos, con uniforme de 0 a 600, ¿qué le pasa a D? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Queda igual: D compara proporciones, no unidades.
:::

???
48 segundos sobre 600 es 0,08, igual que 0,8 sobre 10. Transición: esa tabla pide condiciones.

## La tabla de KS exige un modelo continuo y fijado de antemano {fuente="Conover (1999), p. 432; ayuda de ks.test, R 4.6.2"}

- Con F0 continua y completa, la distribución de D depende solo de n
- Con un modelo discreto, la prueba es conservadora
- R da el p exacto con menos de 100 datos y sin repetidos
- Los parámetros no pueden salir de la muestra

???
La cuarta viñeta es toda la sección siguiente. Transición: ¿y si no sé cuál normal?

# Parámetros estimados y Montecarlo {seccion=sec3}

> Si el modelo se ajustó mirando los datos, ¿por qué habría de sorprender que les quede cerca?

## Las mismas cinco bolsas: D = 0,62 contra el empaque y 0,17 contra su propia curva {.gancho etiqueta="Un caso de cinco datos"}

Bolsas de café: 503, 506, 508, 511 y 517 g. El empaque anuncia normal (500; 10). La muestra da media 509 y desviación 5,34.

???
Datos ilustrativos. No se cambió ningún dato. Preguntar de dónde salió la segunda curva. Transición: mirarlo.

## La curva ajustada persigue a la muestra {.plena fuente="Datos ilustrativos"}

![La escalera es la misma; la curva ajustada se corrió y se estrechó](../recursos/cap11/fig-bolsas.json){alto=430}

???
Al ajustar ya no puede haber distancia por estar corrida ni por el ancho: solo queda la forma. Pasa siempre, también con datos normales. Transición: entonces, ¿es pequeño 0,17?

## D ajustado se mide con una vara más corta {fuente="Simulación del capítulo, 100 000 muestras normales de 5 datos"}

| Curva | D de las bolsas | 95 de cada 100 quedan bajo |
|---|---:|---:|
| Anunciada (dada de antemano) | 0,62 | 0,56 |
| Ajustada en cada muestra | 0,17 | 0,34 |

???
0,62 frente al empaque sí es raro; 0,17 se compara con 0,34, no con 0,56. Transición: lo mismo con 200 pesos.

## ¿Son compatibles 200 pesos con alguna normal? {.gancho etiqueta="El caso"}

No se dice cuál normal: la media y la desviación salen de los mismos datos.

???
Nula compuesta: una familia, no una distribución. Los 200 se sortearon del registro de 2024. Transición: el cálculo que parece correcto.

## El mismo D, dos p-valores

```r Pesos, parte «ajuste» {resaltar=1,3}
ks.test(x, "pnorm", mean(x), sd(x))
#> D = 0.0391, p = 0.919
lillie.test(x)
#> D = 0.0391, p = 0.641
```

<small>Fuente: NCHS 2024, muestra de 200 que entrega el docente.</small>

???
El archivo se lee con read.csv de la carpeta datos. R usa la asintótica porque hay empates; en SciPy se lee 0,907 y en statsmodels 0,649. Transición: ¿por qué difieren tanto?

## Al estimar, el modelo se acomoda y D sale más pequeño {.plena fuente="Simulación del capítulo, 100 000 muestras normales de 200 datos"}

![D con parámetros dados y estimados. Punteadas, cuantiles 0,95; línea negra, el D de los pesos](../recursos/cap11/fig-nula.json){alto=430}

???
El 5 % de las muestras pasa de 0,063, pero la tabla exige 0,095. Transición: cuánto se equivoca el nivel.

## Con la tabla, rechaza menos de 3 de cada 10 000 veces en lugar de 500 {.dato cifra="< 0,03 %"}

Parece prudente. Es una prueba que casi no detecta nada.

???
Conover, p. 442: la prueba se vuelve conservadora. La potencia perdida se ve en la sección 4. La ayuda de nortest dice que ese p no es correcto para esta hipótesis. Transición: el arreglo.

## Su colega dice: «si es conservadora, no hay riesgo». ¿Qué responde? {.pregunta etiqueta="Pregunta para la clase"}

::: respuesta
Protege contra una falsa alarma a costa de no ver desviaciones reales. El nivel anunciado no es el de la prueba.
:::

???
Dos minutos en parejas. Transición: cómo se consigue la tabla correcta.

## El arreglo: simular y estimar otra vez en cada réplica {fuente="Conover (1999), p. 444"}

::: flujo
1. **Datos** — estimar media y desviación, calcular D
2. **Réplica** — generar una normal del mismo tamaño
3. **Reestimar** — sus propios parámetros y su D
4. **Contar** — cuántos D igualan o superan al observado
5. **Informar** — p, semilla y M
:::

$$p=\frac{b+1}{M+1}$$

???
Es Lilliefors rehecha a mano, con la idea de Montecarlo del capítulo 2. Cada réplica pasa por lo mismo que pasaron los datos. Transición: en código.

## En R se rehace en pocas líneas

```r Lilliefors rehecha a mano {resaltar=2}
D <- function(v) {
  F <- pnorm(sort(v), mean(v), sd(v)); n <- length(v)
  max((1:n) / n - F, F - (0:(n - 1)) / n)
}
set.seed(2027)
simulados <- replicate(9999, D(rnorm(length(x))))
(sum(simulados >= D(x)) + 1) / (9999 + 1)
#> [1] 0.6539
```

???
La línea resaltada estima los dos parámetros cada vez. Ejecutar en vivo. Python con otra semilla da 0,6505: la diferencia es error de simulación (0,0048). Transición: ¿por qué basta la normal estándar?

## Si ningún D simulado alcanza al observado con M = 9999, ¿qué p informa? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
(0 + 1)/(9999 + 1) = 0,0001. Un p simulado no es cero.
:::

???
Transición: ¿sirve simular la estándar para cualquier familia?

## La normal estándar basta; otras familias piden bootstrap paramétrico {.arriba}

- Al estandarizar, D deja de depender de la media y la desviación verdaderas
- Vale para familias de localización y escala, como la normal
- En otras, como la gamma: se simula del modelo ajustado y se reestima
- En ese caso el p-valor es aproximado

???
El bootstrap paramétrico genera desde el modelo, no desde los datos. Transición: ¿cómo se redacta el resultado?

## La conclusión lleva la distancia, el p y lo que interesa

> La mayor distancia a la normal ajustada es 0,039; Lilliefors no la distingue del azar (p = 0,64).

- Bajo 2500 g: 12 de 200, 6,0 % (IC 95 %: 3,1 a 10,2)
- La normal ajustada predice 7,4 %
- No se ha demostrado que los pesos sean normales

???
Comparar con la respuesta escrita al comienzo. Transición: otra persona, con los mismos datos, informa p = 0,025.

# Otras pruebas y su potencia {seccion=sec4}

> D solo anota la mayor distancia. ¿Quién mira lo que pasa en las colas?

## La mayor distancia está en 2920 g; la cola que falla 15 veces no la ve {.dato cifra="4,7 y 0,9 puntos" fuente="NCHS 2024, 3 510 293 nacidos"}

En 1500 g la distancia es de 0,9 puntos, y hay 15 veces más niños de los que anuncia la campana.

???
En las puntas la proporción está cerca de 0 o de 1 y las distancias, en puntos, son pequeñas. Transición: la primera pregunta.

## ¿Y si se suman las distancias y las puntas cuentan más? {.idea}

Anderson-Darling acumula las distancias en todo el recorrido y da más peso a las colas que Cramér-von Mises.

???
Ayuda de ad.test (nortest). Cramér-von Mises es la misma suma sin ese peso. Transición: otra pregunta, sin curvas acumuladas.

## ¿Avanzan los datos al ritmo de una normal? {fuente="Datos ilustrativos; Conover (1999), p. 450"}

| Puesto | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|
| Pondría una normal | −1,28 | −0,52 | 0,00 | 0,52 | 1,28 |
| Observado | −1,12 | −0,56 | −0,19 | 0,37 | 1,50 |

> Shapiro-Wilk: como una correlación al cuadrado. Aquí W = 0,97, p = 0,87.

???
Las cinco bolsas, en desviaciones estándar. W muy por debajo de 1 habla contra la normalidad. La fórmula pondera los puestos con coeficientes de tabla. Transición: las tres sobre los pesos.

## Sin los pretérmino, ninguna de las tres rechaza

| Muestra | Lilliefors | Anderson-Darling | Shapiro-Wilk |
|---|---:|---:|---:|
| Los 200 | 0,641 | 0,293 | 0,025 |
| 37 semanas o más (190) | 0,732 | 0,648 | 0,102 |

> Muestra de dónde viene la desviación; no autoriza a borrar esos casos.

???
Son los casos que importan para planear incubadoras. Con la misma nula, 0,64, 0,29 y 0,025: cada prueba usa una regla distinta. Transición: ¿cuál detecta más?

## Con 50 datos, ninguna prueba gana en todos los orígenes {.plena fuente="Simulación del capítulo, 10 000 muestras de 50 datos; error máximo 0,005"}

![Proporción de rechazos al 5 % con 50 datos](../recursos/cap11/fig-potencia.json){alto=430}

???
Abrir el laboratorio R9 y mover el tamaño. Preguntar con qué tamaño Shapiro supera la mitad en el registro: 200 (0,86). Con la mezcla y 50 datos gana Anderson-Darling: 0,44 frente a 0,38. Transición: la barra gris.

## Con 50 datos lognormales, la tabla de KS rechaza el 4 % y Lilliefors el 53 % {.dato cifra="4 % y 53 %"}

El costo de usar la tabla con parámetros estimados.

???
Volver a la frase del colega sobre lo conservador. Transición: escojan herramienta.

## Por defecto, Q-Q y Shapiro-Wilk; si importan las colas, Anderson-Darling {.arriba fuente="Simulaciones del capítulo"}

- Primero el gráfico Q-Q y la cifra que importa para el uso, con su intervalo
- Si hace falta una prueba, Shapiro-Wilk: en 12 de 15 combinaciones es la que más detecta (o empata)
- Con la mezcla de dos modas gana Anderson-Darling
- Anderson-Darling si antes de mirar le preocupan las colas; no siempre detecta más
- KS con la tabla y parámetros estimados, nunca

???
Las 15 combinaciones: cinco alternativas con 20, 50 y 200 datos. La prueba se escoge antes de ver resultados. Transición: escojan.

## Normalidad con media y desviación desconocidas y miedo a las colas. ¿Cuál? {.pregunta etiqueta="R6 · Emparejar"}

- Lilliefors
- Anderson-Darling
- Ji-cuadrado de ajuste
- Kolmogorov-Smirnov con la tabla

::: respuesta
Anderson-Darling, escogida antes de ver los resultados.
:::

???
Completar en vivo el R6 de la sección 4. Elegir el menor de varios p después de verlos infla el error de tipo I. Transición: ninguna dice dónde falla.

# Gráficos Q-Q {seccion=sec5}

> «p = 0,025». ¿Falla en los bebés muy pequeños, en los muy grandes o en todo el recorrido?

## ¿Cuánto se aparta la bolsa más pesada? {.pregunta etiqueta="A mano"}

Puesto 5: la normal pondría 1,28 desviaciones y se observó 1,50. La desviación es de 5,34 g.

::: respuesta
0,22 desviaciones, es decir, 1,2 g más arriba de lo esperado.
:::

???
Es la tabla de puestos de Shapiro-Wilk, restando. Los cinco apartamientos: 0,8, −0,2, −1,0, −0,8 y 1,2 g. Transición: dibujar esos pares es el Q-Q.

## Cada dato frente al lugar donde una normal lo habría puesto {columnas=1:1}

1. Ordenar los datos
2. Restar la media y dividir por la desviación
3. Al dato del puesto \(i\) (eje vertical), el cuantil normal de \((i-0{,}5)/n\) (horizontal)

|||

| Se ve | Indica |
|---|---|
| Abajo a la izquierda | Cola izquierda larga |
| Arriba a la derecha | Cola derecha larga |
| Una curva | Asimetría |
| Escalones | Valores repetidos |

???
Dibujar las cuatro formas en el tablero. Transición: predigan.

## Los primeros puntos caen muy por debajo de la diagonal. ¿Qué indica? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Una cola izquierda más larga que la de la normal.
:::

???
Transición: eso es lo que muestran los pesos.

## El registro se hunde a la izquierda y la muestra lo sigue {.plena fuente="NCHS 2024. 200 datos ordenados, promediados de diez en diez; bandas al 95 % simuladas"}

![Q-Q de la muestra y del registro, con bandas](../recursos/cap11/fig-qq.json){alto=440}

???
Cada punto promedia diez casos. En el registro, el primer grupo está en −2,51 y se esperaba en −2,05: faltan 0,46 desviaciones, unos 250 g. En la muestra faltan 0,19, unos 100 g, y ese punto sigue dentro de las dos bandas. Abajo se resta la diagonal para verlo; el círculo marca el único grupo, el penúltimo, que sale de la puntual. A la derecha, el registro queda apenas por debajo. Transición: ¿y las bandas?

## La banda puntual no contiene enteras el 95 % de las muestras {fuente="Simulación del capítulo, muestras normales de 200"}

- **Puntual:** en cada puesto, el 95 % de las muestras normales
- **Simultánea:** más ancha; deja dentro completa a cerca del 95 %
- Con los 200 puestos sin agrupar, más de ocho de cada diez muestras normales sacan algún punto; con 20 grupos, cerca de 46 de cada 100

???
Punto por punto, los 200 pesos tienen 13 o 14 fuera de la puntual y ninguno fuera de la simultánea. La banda mira los puntos de uno en uno y W usa todos a la vez: no hay contradicción. Transición: en código.

## Se simulan dos tandas: una traza la banda y otra la examina

```r Cuántas muestras normales se salen {resaltar=3-4}
estandarizar <- function(v) sort((v - mean(v)) / sd(v))
Z <- replicate(5000, estandarizar(rnorm(200)))
lim <- apply(Z, 1, quantile, c(0.025, 0.975))
Z2 <- replicate(5000, estandarizar(rnorm(200)))
mean(apply(Z2 < lim[1, ] | Z2 > lim[2, ], 2, any))
#> [1] 0.82
```

???
Con set.seed(2027), 82 %. El programa completo y su versión en Python están en la sección 5. Transición: auditen.

## La IA concluyó «los datos son normales». ¿En qué línea se daña? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
x <- d$peso[d$parte == "ajuste"]
k <- ks.test(x, "pnorm", mean(x), sd(x))
cat("p =", round(k$p.value, 3), "\n")
cat("Los datos son normales\n")
```

::: respuesta
En la de ks.test: parámetros estimados con la misma muestra. La última, además, convierte un no rechazo en confirmación.
:::

???
El p pasa de 0,919 a 0,641 con Lilliefors. Aquí no cambia la decisión; con otros datos, sí puede. Transición: ¿qué pasa con millones de datos?

# Con muchos y con pocos datos {seccion=sec6}

> Con 3,5 millones se rechaza; con veinte, casi nunca. La población es la misma.

## La desviación del registro es D = 0,047, pero la cola falla 15 veces {fuente="NCHS 2024, 3 510 293 nacidos"}

| Bajo | Registro | Normal |
|---|---:|---:|
| 1500 g | 0,95 % | 0,06 % |
| 2500 g | 6,89 % | 7,97 % |
| 4000 g | 92,69 % | 90,67 % |

> Para el grueso de los pesos la campana es tolerable; para la cola, no.

???
Menos de 5 puntos de proporción en el peor lugar. Transición: la misma población con muestras chicas.

## Lilliefors rechaza el 13 % con 20 datos y el 99,8 % con 1000 {fuente="Muestras sorteadas del registro, simulación del capítulo"}

| Datos | 20 | 50 | 200 | 1000 |
|---|---:|---:|---:|---:|
| Rechazos | 13 % | 21 % | 57 % | 99,8 % |

shapiro.test solo admite entre 3 y 5000 datos.

???
Lo que cambia es la capacidad de ver, no la población. Transición: interpretar un p grande.

## Con 20 datos, p = 0,40. ¿Qué frase se puede escribir? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
«No se detectó desviación, con muy poca potencia». No confirma la normalidad.
:::

???
Mostrar el Q-Q y decir para qué se usará el modelo. Transición: y el caso contrario.

## La IA probó con 5000 datos y «descartó la normal para cualquier uso». ¿Qué falla? {.pregunta etiqueta="R3 · Audita a la IA"}

::: respuesta
Interpretación indebida: el p no dice el tamaño. Bajo 2500 g el error es de un punto; bajo 1500 g, un factor de 15.
:::

???
El programa corre; la línea mala es la conclusión. Transición: el uso decide.

## Primero el tamaño y el uso; después el p-valor {.idea}

La prueba dice si se ve la desviación. La aplicación dice si importa.

???
Regla de trabajo del curso. Transición: último uso, datos inventados.

# Validar datos sintéticos {seccion=sec7}

> Cada columna inventada se parece a la real. ¿La tabla sirve?

## ¿Cuándo una tabla sintética «pasa» y no sirve? {.gancho}

Un modelo entrenado con ella predice que un prematuro de 30 semanas pesa como uno a término.

???
Dejar que propongan qué revisarían. Transición: un generador que conocemos por dentro.

## El generador es deliberadamente simple {.arriba}

- Se copian los pesos de 100 filas
- Se invierte el orden de sus semanas: equivale a barajarlas
- Otras 100 filas quedan de reserva, sin tocar
- Comparar contra las filas de origen daría D = 0 por construcción

???
La muestra la entrega el docente. Sin reserva la validación es circular. Transición: columna por columna.

## Columna por columna no se ve diferencia {fuente="NCHS 2024, muestra de 200; KS de dos muestras"}

| Columna | D | p (R, exacto con empates) |
|---|---:|---:|
| Peso | 0,09 | 0,802 |
| Semanas | 0,07 | 0,588 |

> No detectar no es igualdad: con 100 y 100 se necesitan 20 puntos en peso y 16 en semanas.

???
En SciPy las semanas dan p = 0,968 porque ks_2samp no considera los empates. Transición: la relación.

## La relación se perdió: A pasa de 0,84 a 0,53 {.dato cifra="0,84 → 0,53" fuente="A: parejas en que quien tiene 39 semanas o más pesa más"}

Reales: IC 95 %, 0,74 a 0,93. Sintéticos: 0,41 a 0,66.

???
A es la del capítulo 5. Transición: dos informes sobre la misma tabla.

## ¿Qué informe permite decidir si sirve para estudiar peso según semanas? {.pregunta etiqueta="R4 · Comparación"}

**A.** «Comparado con sus filas de origen: D = 0, p = 1. Validado».

**B.** «Contra la reserva: D = 0,09 y 0,07. A real 0,84 y sintética 0,53: se pierde la relación».

::: respuesta
El B. El A compara cada columna consigo misma.
:::

???
Qué revisar: columnas, relaciones que se vayan a usar y datos no vistos. Parecerse no garantiza privacidad. Transición: volver al comienzo.

## Se escribe lo que la prueba vio, con su tamaño y para qué sirve {.cierre}

- No «los datos son normales»: no se detectó desviación (D = 0,039; Lilliefors p = 0,64)
- Con parámetros estimados, Lilliefors o Montecarlo
- La cola de bajo peso se juzga aparte: la normal falla abajo
- En datos sintéticos, revise también las relaciones
- Para seguir: Taller 11

???
Leer en voz alta dos respuestas del comienzo y corregirlas. El p = 0,92 venía de la tabla equivocada. Queda para el capítulo 12: la relación entre dos variables.
