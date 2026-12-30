---
modulo: ../../09_ENP_Post_hoc_y_multiplicidad.html
salida: ../09_ENP_Post_hoc_y_multiplicidad.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 110
---

<!--
  Capítulo 9 · Post-hoc y multiplicidad. 110 de los 120 minutos de clase (quedan 10 para preguntas).
  Minutos: familia 10, Holm 20, BH 20, Dunn y Nemenyi 40, muchas comparaciones 10, auditoría 10.
  Los apartados «Para la casa» no se proyectan.

  El arco:
  · La pregunta: un informe lista 152 parejas distintas y otro 37, con los mismos datos. ¿Cuál es la buena?
  · Lo que hace falta: la familia y el error (1), Holm (2), Benjamini-Hochberg (3), las pruebas por
    pareja (4), los 351 pares (5) y cómo se audita la lista (6).
  · La respuesta: depende de lo que se vaya a hacer con la lista. Holm para afirmar; BH para cribar;
    la de 152 no controla el error de la familia.
-->

## Un informe lista 152 parejas de departamentos distintas. Otro, 37. ¿Cuál es la buena? {.gancho etiqueta="La pregunta de hoy"}

Los mismos datos y el mismo código, salvo una línea.

???
Pida una respuesta en una línea y guárdela; el cierre vuelve a ella. No revele todavía qué cambia en la línea. Transición: antes de elegir, hay que saber cuántas veces se preguntó.

# Familia y errores {seccion=sec1}

> Si un estudio hace diez comparaciones y nada difiere, ¿cuántas veces anunciará algo?

## La familia se declara antes de ver los resultados

::: definicion Familia
El conjunto de contrastes que se leen juntos para sostener una conclusión, y sobre el que se promete controlar el error. Sea \(m\) su número de contrastes.
:::

- Todos los pares
- Solo cada tratamiento contra el actual
- Tres comparaciones planeadas

> Escogerla después, dejando fuera lo que no salió, deja sin sentido cualquier corrección.

???
Ejemplo oral: cinco sedes que responden igual, diez celdas y una en rojo. De los m contrastes, m0 tienen la nula cierta y no sabemos cuáles. Transición: ¿qué error se quiere limitar?

## Hay dos promesas distintas sobre los rechazos falsos

| Nombre | Qué es | Para qué sirve |
|---|---|---|
| Error por familia (FWER) | \(P(V\ge 1)\): al menos un rechazo falso | Afirmaciones que se sostienen una por una |
| Tasa de falsos descubrimientos (FDR) | Promedio de \(V/R\), que vale 0 si no hay rechazos | Listas de candidatos para estudiar después |

> Con todas las nulas ciertas, las dos cantidades coinciden.

???
R es el número de rechazos y V el de rechazos falsos. Con diferencias reales, la FDR tolera algunos errores a cambio de encontrar más. Transición: ¿cuánto crece el problema sin corregir?

## Cinco grupos iguales, diez comparaciones al 5 %. ¿En cuántos estudios sale algo? {.pregunta etiqueta="Antes de simular"}

La fórmula \(1-0{,}95^{10}\) da 0,401.

::: respuesta
En cerca de 0,28. La fórmula exige pruebas independientes, y A contra B y A contra C comparten los datos de A.
:::

???
Que voten: más, menos o igual que 0,40. Transición: veamos la simulación.

## Sin corregir, cerca de 3 de cada 10 estudios anuncian algo {columnas=3:2}

```r Los cinco grupos vienen de la misma población {resaltar=4-7}
set.seed(2027)
pares <- combn(5, 2)
una <- function() {
  x <- matrix(rnorm(100), 20, 5)
  p <- apply(pares, 2, function(j)
    wilcox.test(x[, j[1]], x[, j[2]])$p.value)
  sum(p < 0.05)
}
falsos <- replicate(4000, una())
cat(mean(falsos), mean(falsos > 0), "\n")
```

|||

- Estudios con al menos uno: 0,275 en R y 0,290 en Python
- Error de simulación cercano a 0,007
- Rechazos falsos esperados: \(m_0\times 0{,}05\), cerca de 0,5 por estudio, con dependencia o sin ella

???
R y Python sortean números distintos. El número esperado no necesita independencia porque los promedios se suman. Transición: ¿cómo se baja ese 0,28?

# Bonferroni y Holm {seccion=sec2}

> ¿Hay que exigir a todas las comparaciones el umbral que se le exige a la más fuerte?

## Bonferroni reparte el nivel en partes iguales

$$\text{se rechaza si } p\le\frac{\alpha}{m},\qquad p_{\text{ajustado}}=\min(1,\;m\,p)$$

- Cada nula cierta se rechaza con probabilidad \(\alpha/m\) como máximo
- La probabilidad de al menos una no supera la suma: \(m_0\,\alpha/m\le\alpha\)
- No pide independencia

???
Coordinadora con siete comparaciones planeadas: solo una se rechaza y la segunda, 0,008, queda fuera por poco. Transición: se puede recuperar sin prometer menos.

## El segundo p-valor compite con seis, no con siete

Siete p-valores ilustrativos: 0,002 · 0,008 · 0,027 · 0,028 · 0,031 · 0,180 · 0,450

- Bonferroni exige 0,05/7 = 0,0071: solo se rechaza 0,002
- Si ese rechazo fue correcto, ya no puede dar una falsa alarma: quedan seis que sí
- El 0,05 se reparte entre seis: 0,05/6 = 0,0083, y 0,008 se rechaza

> ¿Y si el primero ya era falso? La falsa alarma estaba dada. Se limita la probabilidad de al menos una.

???
Esta es la razón de la escalera; dígala antes de la fórmula. Transición: la regla completa.

## Holm ordena los p-valores y sube una escalera

$$p_{(i)}\le\frac{\alpha}{m-i+1},\qquad i=1,2,\dots$$

1. Ordene los p-valores de menor a mayor
2. Compare cada uno con su escalón, mientras se cumpla
3. En el primer fallo se detiene: esa hipótesis y las siguientes quedan sin rechazar

???
Subraye que se detiene aunque alguna posterior quepa en su escalón: el escalón más holgado se gana con un rechazo. Transición: hagámoslo con siete p-valores.

## Bonferroni rechaza uno de los siete. ¿Cuántos rechaza Holm? {.pregunta etiqueta="R1 · Traza"}

0,002 · 0,008 · 0,027 · 0,028 · 0,031 · 0,180 · 0,450, con α = 0,05 (ilustrativos).

::: respuesta
Dos. Se detiene en 0,027, que supera 0,05/5 = 0,010, y los cuatro siguientes quedan sin rechazar.
:::

???
Dos minutos con calculadora. No muestre todavía los escalones. Transición: la escalera, puesto por puesto.

## Holm sube desde el menor y se detiene en el primer fallo {fuente="Siete p-valores ilustrativos, α = 0,05. Los triángulos no caben en la escala"}

![](../recursos/cap09/anim-holm.svg){alto=450}

???
Cuatro clics: 0,05/7, 0,05/6 y 0,05/5, y al final los que quedan sin rechazar por haberse detenido. En el tercero, 0,027 supera 0,0100. Pregunte antes del último clic qué pasa con los otros cuatro. Transición: el mismo cálculo en código.

## El p ajustado de Holm nunca baja respecto del anterior {columnas=1:1}

```r Holm a mano y con la función {resaltar=5}
p <- c(0.002, 0.008, 0.027, 0.028,
       0.031, 0.180, 0.450)
m <- length(p); i <- seq_len(m)

a_mano <- cummax(pmin(1, (m - i + 1) * p))
cat(round(a_mano, 3), "\n")
cat(round(p.adjust(p, "holm"), 3), "\n")
#> 0.014 0.048 0.135 0.135 0.135 0.36 0.45
#> 0.014 0.048 0.135 0.135 0.135 0.36 0.45
```

|||

$$p^{\text{aj}}_{(i)}=(m-i+1)\,p_{(i)}$$

- Sin dejar que baje respecto del anterior
- Recortado en 1
- Se rechaza si es menor o igual que α

???
El cuarto sería 4 × 0,028 = 0,112, menor que el anterior: se queda en 0,135. En Python, multipletests con method="holm". Transición: ¿qué promete exactamente?

## Holm controla el error por familia con cualquier combinación de nulas {fuente="R Core Team (2026), p.adjust, sec. Details"}

- Vale también cuando algunas nulas son falsas: es el control **en sentido fuerte**
- Vale con cualquier dependencia

::: warn La condición
Cada p-valor debe ser válido cuando su propia nula es cierta. Holm no repara un p-valor mal calculado.
:::

???
Anuncie que en la sección 4 aparece un caso donde esa condición no es automática. La demostración es para la casa. Transición: compárelo con Bonferroni.

## ¿Puede Bonferroni rechazar una hipótesis que Holm no rechace? {.pregunta etiqueta="R2 · Predice"}

La misma familia y los mismos p-valores.

::: respuesta
No. El primer escalón es α/m y los siguientes son mayores: lo que Bonferroni rechaza queda antes del primer fallo.
:::

???
Por eso la ayuda de R dice que no ve razón para usar Bonferroni sin modificar. Transición: ahora ustedes.

## Suba la escalera con cuatro comparaciones {.pregunta etiqueta="R1 · Traza"}

p ordenados: 0,011 · 0,015 · 0,030 · 0,200, con α = 0,05 (ilustrativos). Halle cada límite, la decisión y el p ajustado.

::: respuesta
| p | Límite | ¿Rechaza? | p ajustado |
|---:|---:|---|---:|
| 0,011 | 0,0125 | sí | 0,044 |
| 0,015 | 0,0167 | sí | 0,045 |
| 0,030 | 0,0250 | no | 0,060 |
| 0,200 | 0,0500 | no | 0,200 |
:::

???
Tres minutos en parejas. Transición: ¿y si la lista es para decidir qué estudiar después?

# Benjamini-Hochberg {seccion=sec3}

> Si la lista es para decidir qué estudiar después, ¿hace falta que no tenga ni un solo error?

## Cada corte tiene su cuenta de falsas esperadas

Si nada difiriera, bajo un corte caerían por azar 7 × corte p-valores, en promedio.

| Corte | Declara | 7 × corte | Falsas / declaradas |
|---:|---:|---:|---:|
| 0,008 | 2 | 0,056 | 0,028 |
| 0,027 | 3 | 0,189 | 0,063 |
| 0,028 | 4 | 0,196 | 0,049 |
| 0,031 | 5 | 0,217 | 0,043 |
| 0,180 | 6 | 1,260 | 0,210 |

> Si se tolera un 5 %, el corte más generoso que sirve es 0,031.

???
Haga en el tablero la fila de 0,031. Es la idea de Benjamini-Hochberg, no su demostración. Transición: hay una fila que incomoda, la de 0,027.

## Con el corte en 0,027 la cuenta da 0,063, más de 0,05. ¿BH deja fuera a 0,027? {.pregunta etiqueta="R2 · Predice"}

Los mismos siete p-valores. Se tolera un 5 %.

::: respuesta
No. El corte en 0,031 da 0,043, que sí cumple, y 0,027 cabe en esa lista: se rechazan cinco.
:::

???
Deje que respondan antes de mostrar la figura. Transición: la misma búsqueda, desde el final.

## BH baja desde el mayor y se detiene en el primero que cumple {fuente="Los mismos siete p-valores, q = 0,05. Los triángulos no caben en la escala"}

![](../recursos/cap09/anim-bh.svg){alto=450}

???
Cuatro clics: la recta con sus siete límites; los puestos 7 y 6, que no cumplen; el 5, que sí (0,031 frente a 0,0357); y los cuatro anteriores, que entran con él. Señale 0,027: está por encima de su propio límite, 0,0214, y aun así se rechaza. Transición: escribamos la regla.

## BH busca el último p-valor que queda bajo la recta

$$k=\max\left\{i:\;p_{(i)}\le\frac{i}{m}\,q\right\}$$

- Se rechazan las \(k\) primeras hipótesis
- \(q\) es la FDR que se tolera, por ejemplo 0,05
- Es la cuenta de la tabla: \(m\,p_{(i)}/i\) no debe superar \(q\)

???
Contraste con Holm: Holm se detiene en el primer fallo; BH busca el último acierto. Transición: las dos reglas en un solo dibujo.

## La recta de BH queda por encima de la escalera de Holm {fuente="Siete p-valores ilustrativos. La escala corta en 0,06: quedan fuera 0,180 y 0,450"}

![](../recursos/cap09/fig-recta.json){alto=440}

???
Compare las dos reglas puesto por puesto: empiezan juntas y se separan desde el segundo. Transición: cuente los rechazos con cada método.

## Con los mismos siete p-valores, cada método entrega otra lista

| Método | Límite de la posición \(i\) | Rechazos |
|---|---|---:|
| Sin corregir | 0,05 | 5 |
| Bonferroni | 0,05 / 7 | 1 |
| Holm | 0,05 / (7 − i + 1) | 2 |
| BH | 0,05 · i / 7 | 5 |
| BY | 0,05 · i / (7 · 2,59) | 1 |

> El p ajustado de BH es \(m\,p_{(i)}/i\), sin dejar que supere al siguiente.

???
BY divide el límite por c = 1 + 1/2 + … + 1/7 = 2,59. Muchos programas llaman q-value al p ajustado. Transición: ¿qué garantiza BH?

## BH promete sobre el promedio de muchas listas, no sobre la suya {columnas=3:2 fuente="Simulación del curso, semilla 2027. R Core Team (2026), p.adjust, sec. Details"}

| Estudio | Declaradas | Falsas | Proporción |
|---:|---:|---:|---:|
| 1 | 10 | 1 | 10,0 % |
| 2 | 11 | 2 | 18,2 % |
| 3 | 2 | 0 | 0,0 % |
| 4 | 7 | 0 | 0,0 % |
| 5 | 7 | 1 | 14,3 % |
| 6 | 8 | 0 | 0,0 % |

|||

- 20 pruebas independientes, 10 nulas ciertas, q = 0,10
- Promedio en 100 000 estudios: 5,0 %
- Con más del 10 % de falsas: cerca de 22 de cada 100 listas
- No dice cuál hallazgo es el equivocado

???
Pregunte qué fila le tocó a quien hizo un solo estudio: no lo sabe. El promedio da 5 y no 10 porque solo la mitad de las nulas eran ciertas. Transición: ¿esa promesa vale siempre?

## La garantía de BH pide independencia o dependencia positiva {fuente="R Core Team (2026), p.adjust, sec. Details; Dinno, dunn.test, sec. Details"}

::: warn Los pares de un mismo estudio no son independientes
Con la nula cierta y 10 datos por grupo, los estadísticos de Dunn A−B y A−C tienen correlación 0,50. Entre todos los pares, con dos colas, el capítulo no demuestra que la condición se cumpla: no se da por cumplida.
:::

- Benjamini-Yekutieli (BY) vale con cualquier dependencia y es más estricto
- Holm, sobre pruebas por pareja, promete otra cosa: el error por familia

???
En el curso: BH para escoger candidatos, escribiendo que la condición no está demostrada; BY para garantizar la FDR; Holm para afirmar. Transición: recorran ustedes la recta.

## Recorra la recta hasta el final {.pregunta etiqueta="R1 · Traza"}

p ordenados: 0,010 · 0,060 · 0,070 · 0,240, con q = 0,10 (ilustrativos). ¿Cuáles rechaza BH?

::: respuesta
Límites 0,025 · 0,050 · 0,075 · 0,100. El último que queda debajo es el tercero: rechaza tres, aunque 0,060 está sobre su límite.
:::

???
Error típico: parar en 0,060. Transición: ya hay correcciones; falta saber de dónde salen los p-valores de cada pareja.

# Dunn y Nemenyi {seccion=sec4}

> Cuando la prueba global dice que algo difiere, ¿cómo se averigua entre quiénes?

## El chat queda 4 puestos por debajo del formulario. ¿Es mucho? {.pregunta etiqueta="Antes de la fórmula"}

Minutos: chat 11 y 14; correo 12 y 17; formulario 21, 25 y 30. Rangos promedio: 2, 3 y 6 (datos ilustrativos).

::: respuesta
Baraje siete fichas, del 1 al 7, y reparta 2, 2 y 3. Hay 210 repartos: basta ver qué tan lejos quedan los promedios por puro azar.
:::

???
Si hay tiempo, haga dos o tres repartos con papelitos. Transición: los 210 repartos.

## Solo 6 de los 210 repartos separan 4 puestos o más {fuente="Datos ilustrativos. Enumeración completa"}

![](../recursos/cap09/fig-azar-dunn.json){alto=400}

> El tamaño típico es 1,972 puestos. Lo observado, −4, es −2,028 veces ese tamaño: eso es el z de Dunn.

???
Tamaño típico es la desviación típica de la figura. El p de la normal es 0,0425; contando repartos, 6/210 = 0,029: con siete datos la normal es una aproximación gruesa. Transición: la fórmula da ese 1,972 sin enumerar.

## Dunn divide la diferencia de rangos entre la que suele dar el azar

$$z_{ij}=\frac{\bar R_i-\bar R_j}{\sqrt{\dfrac{N(N+1)}{12}\left(\dfrac1{n_i}+\dfrac1{n_j}\right)}}$$

- Un solo ordenamiento, el mismo de Kruskal-Wallis
- \(N(N+1)/12\) es la varianza de los puestos con divisor \(N-1\): 7 × 8/12 = 4,667
- \(\sqrt{4{,}667\,(1/2+1/3)}=1{,}972\), lo mismo que las fichas

???
Con divisor N, como en Probabilidad, daría 4 y no 4,667. Aquí las fichas se reparten sin reposición: si un grupo recibe las altas, al otro le quedan las bajas y los promedios se separan más. Con 4 saldría 1,826, no 1,972. Con datos repetidos el tamaño típico baja un poco y las funciones lo descuentan; la fórmula está plegada en el capítulo. Transición: los tres pares.

## Con Holm, ningún par baja de 0,05 aunque la global rechaza

| Par | z | p dos colas | p con Holm |
|---|---:|---:|---:|
| chat · correo | −0,463 | 0,6434 | 0,6434 |
| chat · formulario | −2,028 | 0,0425 | 0,1276 |
| correo · formulario | −1,521 | 0,1282 | 0,2564 |

> Kruskal-Wallis exacta: 0,048. La global junta señales que ninguna pareja muestra sola.

<small>Fuente: datos ilustrativos; minutos: chat 11 y 14; correo 12 y 17; formulario 21, 25 y 30.</small>

???
En el tablero: rangos promedio 2, 3 y 6; z de chat contra formulario es (2 − 6)/1,972. No es una contradicción. Transición: el mismo par sale con tres p distintos según el programa.

## La misma pareja sale con tres p-valores

Chat contra formulario, con las opciones por defecto:

| Función | p | Qué es |
|---|---:|---|
| `dunn.test` (R) | 0,0213 | Una cola, sin ajustar |
| `posthoc_dunn` (Python) | 0,0425 | Dos colas, sin ajustar |
| `kwAllPairsDunnTest` (R) | 0,1276 | Dos colas, con Holm |

> Antes de copiar un p-valor: ¿de cuántas colas es?, ¿ya viene ajustado?

???
No hay que memorizar la tabla: hay que hacer las dos preguntas. Los detalles por versión están plegados en el capítulo. Transición: otra diferencia, menos visible.

## En Dunn, A contra B depende de dónde esté C {columnas=3:2}

```r A y B no cambian (datos ilustrativos)
a <- c(10, 11, 12, 13); b <- c(14, 15, 16, 17)
g <- factor(rep(c("A", "B", "C"), each = 4))
for (c_ in list(c(30, 31, 32, 33),
                c(13.2, 13.4, 13.6, 13.8))) {
  t <- kwAllPairsDunnTest(c(a, b, c_), g,
         p.adjust.method = "none")
  cat(t$p.value[1, 1], wilcox.test(a, b)$p.value, "\n")
}
```

|||

| C desde | Dunn A−B | M-W A−B |
|---:|---:|---:|
| 30,0 | 0,1167 | 0,0286 |
| 13,2 | 0,0017 | 0,0286 |

Mann-Whitney ordena de nuevo solo A y B.

???
Los rangos de A y B se asignan junto con los de C. Transición: esto toca la condición de Holm.

## Con solo algunos grupos iguales, Dunn con Holm no asegura el 5 % {fuente="Simulación del curso, capítulo 9, sección 4"}

- Dunn calcula su varianza suponiendo que **todos** los grupos son iguales
- Simulación con A y B normales (0; 1), C normal (0,5; 0,01) y 100 datos por grupo: A y B salieron distintos en el 8 % de los estudios, no en el 5 %
- El p de Mann-Whitney de una pareja es válido si esas dos distribuciones son iguales: con él, Holm controla en sentido fuerte

???
En las normales, el segundo número es la desviación. Regla del curso: por defecto, Mann-Whitney por pares con Holm. Dunn, cuando el informe deba quedarse en los rangos conjuntos, y se advierte. Transición: ¿y con bloques?

## Si el régimen no importara, ¿cuánto separaría el azar dos puestos? {.pregunta etiqueta="Antes de la fórmula"}

Tres regímenes, puestos 1, 2 y 3 en cada departamento. Los seis órdenes serían igual de probables.

::: respuesta
En cuatro órdenes quedan a 1 puesto y en dos, a 2. Tamaño típico: \(\sqrt{(4\times1+2\times4)/6}=\sqrt2=1{,}414\). Al promediar 25 departamentos se divide por 5: 0,283.
:::

???
Escriba los seis órdenes en el tablero. Para una sola pareja bastaría 1,96 veces, 0,554; la mayor de las tres supera ese valor el 13,7 % de las veces. Transición: la distribución de la mayor.

## La mayor de las tres separaciones supera 0,663 solo el 5 % de las veces {fuente="Cálculo exacto del curso: 25 bloques, tres tratamientos sin diferencia"}

![](../recursos/cap09/fig-azar-nemenyi.json){alto=430}

???
0,663 es 2,343 veces 0,283. El 2,343 lo da una función: qtukey(0.95, 3, Inf) / sqrt(2) en R. Es más que 1,96 porque se mira la más separada de tres. Transición: esa vara tiene nombre.

## La diferencia crítica es una sola vara para todas las parejas {fuente="Pohlert (2026), frdAllPairsNemenyiTest, sec. Details y código"}

$$CD=c_{\alpha,k}\,\sqrt{\frac{k(k+1)}{6b}}$$

- \(b\) bloques, \(k\) tratamientos; aquí \(CD=2{,}343\times0{,}283=0{,}663\)
- Dos tratamientos se declaran distintos si sus rangos promedio difieren en más de \(CD\)

::: warn Otra q
Muchos libros escriben \(c=q/\sqrt2\), con \(q=3{,}314\) del rango estudentizado. No es la \(q\) de Benjamini-Hochberg.
:::

???
La q de BH es una proporción tolerada; esta es un multiplicador. Transición: compare las tres diferencias con 0,663.

## Rangos promedio 3; 1,84 y 1,16 con CD = 0,663. ¿Qué parejas se declaran? {.pregunta etiqueta="R1 · Traza"}

Contributivo, subsidiado y no asegurado, en ese orden.

::: respuesta
Las tres: las diferencias son 1,16; 1,84 y 0,68. La última apenas la supera.
:::

???
La prueba del signo con Holm también declara las tres; para subsidiado y no asegurado da 9,1 × 10⁻⁴ frente a 0,043 de Nemenyi. Los departamentos no son una muestra. Como en Dunn, el puesto de dos depende del tercero: para sostener una pareja por separado, signo con Holm. Transición: audite esta respuesta.

## La IA compara los regímenes después de Friedman. ¿Qué línea falla? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
library(PMCMRplus)
# pct: una fila por departamento y una columna por régimen
valor <- as.vector(pct)
grupo <- factor(rep(colnames(pct), each = nrow(pct)))

res <- kwAllPairsDunnTest(valor, grupo, p.adjust.method = "holm")
print(res$p.value)
```

::: respuesta
La línea 6. Dunn trata las tres columnas como grupos independientes; cada departamento aporta las tres: Nemenyi, o una prueba pareada por par con su ajuste.
:::

???
Error de dependencia: la variación entre departamentos entra como ruido. Transición: de 3 parejas a 351.

# Muchas comparaciones {seccion=sec5}

> Con cientos de comparaciones a la vez, ¿cuánto cambia la lista según el método?

## Hay 27 departamentos, 40 madres en cada uno y 351 parejas {fuente="DANE, Estadísticas Vitales 2024, variable NUMCONSUL"}

- Consultas prenatales; 12 o más van en la categoría 12
- Además de la muestra se tiene la tabla completa: **el registro**
- En el registro ningún par tiene \(A\) exactamente 0,5: «dos departamentos iguales» no existe
- Se cuenta: signo contrario al registro, y pares casi empatados, \(|A-0{,}5|<0{,}05\) (umbral del curso)

???
Explique por qué no se puede hablar de rechazo falso en sentido estricto. Transición: la lista según cada método.

## La lista va de 152 parejas a 35 según el ajuste {fuente="DANE, Estadísticas Vitales 2024. Dunn en los 351 pares"}

| Ajuste | Declara | Signo contrario | Casi empatados |
|---|---:|---:|---:|
| Ninguno | 152 | 1 | 8 |
| Bonferroni | 35 | 0 | 0 |
| Holm | 37 | 0 | 0 |
| BH | 113 | 0 | 3 |
| BY | 63 | 0 | 2 |

> Hay 101 pares casi empatados en el registro.

???
La línea que cambiaba en la pregunta inicial es el ajuste. Una diferencia declarada puede ser real y diminuta: cada par lleva su A con intervalo. Transición: ¿dónde caen esas parejas?

## Con más diferencia en el registro suele haber más evidencia en la muestra {.plena fuente="DANE, Estadísticas Vitales 2024, variable NUMCONSUL. Cada punto es un par"}

![](../recursos/cap09/fig-deptos.json){alto=440}

???
Eje horizontal: distancia de A a 0,5 en el registro; vertical, |z| en la muestra. Señale los puntos «solo sin ajuste» cerca del eje vertical. Transición: ¿y si nada difiriera?

## Si se barajan las etiquetas de departamento, ¿cuántos pares salen sin ajustar? {.pregunta etiqueta="R2 · Predice"}

1080 madres, 351 nulas ciertas.

::: respuesta
En promedio 17,4, cerca de 351 × 0,05 = 17,55. Y en el 97,4 % de los barajados sale al menos uno.
:::

???
Error de simulación del promedio: 0,25. La figura con todos los barajados queda para la lectura. Transición: con ajuste, ¿qué queda?

## Con ajuste, casi ningún barajado declara algo

| Método | Pares declarados | Barajados con alguno |
|---|---:|---:|
| Sin ajuste | 17,4 | 97,4 % |
| Holm (igual Bonferroni) | 0,030 | 2,4 % |
| BH | 0,088 | 3,1 % |
| BY | 0,001 | 0,1 % |

<small>Fuente: simulación del curso, 2000 barajados, semilla 2027; error de 0,4 puntos como máximo.</small>

???
La última columna es el error por familia cuando todas las nulas son ciertas. Holm iguala a Bonferroni porque el primer escalón es el mismo. No llega al 5 % porque las parejas comparten departamentos y las falsas alarmas caen varias en el mismo barajado. Transición: entonces, ¿qué se le responde al director?

## La lista depende de lo que se vaya a hacer con ella {.idea}

Para afirmar cada diferencia, Holm: 33 pares con Mann-Whitney, o 37 con Dunn. Para escoger qué estudiar, BH: 113, advirtiendo su condición.

???
El control de la lista de 33 con Mann-Whitney no depende de los demás grupos. La de 152 no controla el error de la familia. Transición: audite un código que solo entrega una cifra.

# Auditoría y repaso {seccion=sec6}

> Si el código corre y entrega una lista de diferencias, ¿qué falta revisar?

## «Dime qué departamentos difieren». ¿Dónde está el error? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
# d: consultas de 40 madres en cada uno de 27 departamentos
d$departamento <- factor(d$departamento)
kw <- kruskal.test(consultas ~ departamento, data = d)
res <- pairwise.wilcox.test(d$consultas, d$departamento,
                            p.adjust.method = "none")
sig <- which(res$p.value < 0.05, arr.ind = TRUE)
cat("Pares de departamentos que difieren:", nrow(sig), "\n")
```

::: respuesta
En la línea 5: 351 contrastes leídos como si cada uno fuera el único. Se declara la familia, se ajusta con Holm o BH y se informa el efecto de cada par.
:::

???
No sale ningún mensaje de error. Aun sin diferencia alguna se esperarían cerca de 18 pares. Transición: el mapa de la unidad.

## El diseño decide la prueba global y los pares

| Situación | Global | Pares después |
|---|---|---|
| Grupos independientes | Kruskal-Wallis | Mann-Whitney por pares con Holm; o Dunn |
| Grupos con orden previsto | Jonckheere-Terpstra | Si se hacen, con ajuste |
| Bloques | Friedman | Nemenyi, o prueba pareada con ajuste |
| Bloques con orden previsto | Page | Si se hacen, con ajuste |
| Bloques con acierto o fallo | Q de Cochran | McNemar exacta con ajuste |

???
Antes de escoger: ¿grupos o bloques?, ¿qué escala?, ¿hay un orden fijado antes? Transición: y qué corrección.

## Primero la familia, después el método {.cierre}

- Para afirmar, la lista de 37 (Holm); para cribar, la de BH (113); la de 152 no controla el error
- La FDR es un promedio; no califica un hallazgo
- Dunn y Nemenyi dependen de los demás grupos
- Lea las colas y el ajuste por defecto
- En casa: apartados «Para la casa», cuestionario y Taller 9

???
Volver a las respuestas del comienzo. Informe siempre familia, ajuste, número de comparaciones, efecto de cada una con su intervalo y lo que no se sostuvo. Quedan diez minutos para preguntas.
