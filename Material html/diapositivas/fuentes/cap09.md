---
modulo: ../../09_ENP_Post_hoc_y_multiplicidad.html
salida: ../09_ENP_Post_hoc_y_multiplicidad.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 110
---

<!--
  Capítulo 9 · Post-hoc y multiplicidad. 110 de los 120 minutos de clase (quedan 10 para preguntas).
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
Coordinadora con siete comparaciones planeadas: solo una pasa y la segunda, 0,008, queda fuera por poco. Transición: se puede recuperar sin prometer menos.

## Holm ordena los p-valores y sube una escalera

$$p_{(i)}\le\frac{\alpha}{m-i+1},\qquad i=1,2,\dots$$

1. Ordene los p-valores de menor a mayor
2. Compare cada uno con su escalón, mientras se cumpla
3. En el primer fallo se detiene: esa hipótesis y las siguientes quedan sin rechazar

???
Subraye que se detiene aunque alguna posterior quepa en su escalón. El divisor empieza en m y baja de uno en uno. Transición: hagámoslo con siete p-valores.

## Siete p-valores: ¿cuántos rechaza Bonferroni y cuántos Holm? {.pregunta etiqueta="R1 · Traza"}

0,002 · 0,008 · 0,027 · 0,028 · 0,031 · 0,180 · 0,450, con α = 0,05 (ilustrativos).

::: respuesta
Bonferroni, 1 (límite 0,00714). Holm, 2: se detiene en 0,027, que supera 0,010.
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
- Se rechaza si no pasa de α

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
No. El primer escalón es α/m y los siguientes son mayores: lo que pasa bajo α/m queda antes del primer fallo.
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

## BH busca el último p-valor que queda bajo la recta

$$k=\max\left\{i:\;p_{(i)}\le\frac{i}{m}\,q\right\}$$

- Se rechazan las \(k\) primeras hipótesis
- \(q\) es la FDR que se tolera, por ejemplo 0,05
- Un p-valor que quede encima de la recta se rechaza si uno posterior vuelve a quedar debajo

???
Contraste con Holm: Holm se detiene en el primer fallo; BH busca el último acierto. Transición: ¿qué pasa con el 0,027?

## El tercer p-valor, 0,027, está sobre su límite de 0,0214. ¿BH lo rechaza? {.pregunta etiqueta="R2 · Predice"}

Los mismos siete p-valores, con q = 0,05.

::: respuesta
Sí. El quinto, 0,031, queda bajo su límite de 0,0357 y arrastra a los anteriores: k = 5.
:::

???
Deje que respondan antes de mostrar la figura. Transición: la recta, desde el final.

## BH baja desde el mayor y se detiene en el primero que cumple {fuente="Los mismos siete p-valores, q = 0,05. Los triángulos no caben en la escala"}

![](../recursos/cap09/anim-bh.svg){alto=450}

???
Cuatro clics: la recta con sus siete límites; los puestos 7 y 6, que no cumplen; el 5, que sí (0,031 frente a 0,0357); y los cuatro anteriores, que entran con él. Señale 0,027: está por encima de su propio límite, 0,0214, y aun así se rechaza. Transición: las dos reglas en un solo dibujo.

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
BY divide el límite por c = 1 + 1/2 + … + 1/7 = 2,59. Muchos programas llaman q-value al p ajustado. Transición: ¿qué garantiza cada uno?

## La garantía de BH pide independencia o dependencia positiva {fuente="R Core Team (2026), p.adjust, sec. Details; Dinno, dunn.test, sec. Details"}

::: warn Los pares de un mismo estudio no son independientes
Con la nula cierta y 10 datos por grupo, los estadísticos de Dunn A−B y A−C tienen correlación 0,50. Entre todos los pares, con dos colas, el capítulo no demuestra que la condición se cumpla.
:::

- Benjamini-Yekutieli (BY) vale con cualquier dependencia y es más estricto
- Holm, sobre pruebas por pareja, promete otra cosa: el error por familia

???
BH se usa mucho en todos los pares. Si la garantía importa, BY o Holm. Transición: y la FDR, ¿qué no es?

## La FDR es un promedio de proporciones, no una nota para cada hallazgo {fuente="R Core Team (2026), p.adjust, sec. Details"}

- Se promedia sobre repeticiones del estudio la proporción de errores de la lista
- En un estudio concreto esa proporción puede ser 0 o mucho mayor que \(q\)
- No dice cuál de los hallazgos es el equivocado

???
Promedio sobre repeticiones del estudio. Transición: recorran ustedes la recta.

## Recorra la recta hasta el final {.pregunta etiqueta="R1 · Traza"}

p ordenados: 0,010 · 0,060 · 0,070 · 0,240, con q = 0,10 (ilustrativos). ¿Cuáles rechaza BH?

::: respuesta
Límites 0,025 · 0,050 · 0,075 · 0,100. El último que queda debajo es el tercero: rechaza tres, aunque 0,060 está sobre su límite.
:::

???
Error típico: parar en 0,060. Transición: ya hay correcciones; falta saber de dónde salen los p-valores de cada pareja.

# Dunn y Nemenyi {seccion=sec4}

> Cuando la prueba global dice que algo difiere, ¿cómo se averigua entre quiénes?

## Dunn compara rangos promedio del ordenamiento conjunto

$$z_{ij}=\frac{\bar R_i-\bar R_j}{\sqrt{\left(\dfrac{N(N+1)}{12}-\dfrac{\sum(t^3-t)}{12(N-1)}\right)\left(\dfrac1{n_i}+\dfrac1{n_j}\right)}}$$

- Un solo ordenamiento, el mismo de Kruskal-Wallis
- El segundo término corrige los empates
- El p-valor sale de la normal y después se ajusta

???
t es cuántos datos comparten cada valor repetido. Transición: con siete tiempos se hace a mano.

## Con Holm, ningún par baja de 0,05 aunque la global rechaza

| Par | z | p dos colas | p con Holm |
|---|---:|---:|---:|
| chat · correo | −0,463 | 0,6434 | 0,6434 |
| chat · formulario | −2,028 | 0,0425 | 0,1276 |
| correo · formulario | −1,521 | 0,1282 | 0,2564 |

> Kruskal-Wallis exacta: 0,048. La global junta señales que ninguna pareja muestra sola.

<small>Fuente: datos ilustrativos; minutos: chat 11 y 14; correo 12 y 17; formulario 21, 25 y 30.</small>

???
En el tablero: rangos promedio 2, 3 y 6; z de chat contra formulario es (2 − 6)/1,972. No es una contradicción. Transición: ahora el mismo cálculo con las funciones.

## Cada función trae otras colas y otro ajuste

| Función | Colas | Ajuste por defecto |
|---|---|---|
| `dunn.test` (R) | Una, salvo `altp = TRUE` | Ninguno |
| `kwAllPairsDunnTest`, PMCMRplus (R) | Dos | Holm |
| `posthoc_dunn`, scikit-posthocs (Python) | Dos | Ninguno |

::: warn Dos trampas
Los p ajustados de `dunn.test` 1.4.3 no son los de `p.adjust`. Y `kwAllPairsDunnTest` 1.9.13, con una lista, ignora el ajuste que usted pida y aplica Holm.
:::

???
Para informar p ajustados, pase los p de dos colas a p.adjust. Las decisiones que marca dunn.test coinciden. Transición: ¿qué pasa si se lee mal la cola?

## `dunn.test` informa p = 0,03 en un par, sin ajuste. Con 0,05 bilateral, ¿qué concluye? {.pregunta etiqueta="R2 · Predice"}

No se pidió `altp = TRUE`.

::: respuesta
No se rechaza: es el p de una cola y se compara con 0,025. El de dos colas es 0,06.
:::

???
Con los 351 pares y sin ajuste, ese descuido sube las diferencias declaradas de 152 a 178. Transición: otra diferencia, menos visible.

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
- Simulación con A y B iguales y C muy concentrado en 0,5: A y B salieron distintos en el 8 % de los estudios, no en el 5 %
- El p de Mann-Whitney de una pareja es válido si esas dos distribuciones son iguales: con él, Holm controla en sentido fuerte

???
Regla práctica: si cada diferencia se va a sostener por separado, Mann-Whitney por pares con Holm; si se quiere seguir en la escala de Kruskal-Wallis, Dunn, y decirlo. Transición: ¿y con bloques?

## Nemenyi compara rangos promedio dentro del bloque {fuente="Pohlert (2026), frdAllPairsNemenyiTest, sec. Details"}

$$CD=\frac{q_{\alpha,k}}{\sqrt2}\sqrt{\frac{k(k+1)}{6b}}$$

- \(b\) bloques y \(k\) tratamientos
- Dos tratamientos se declaran distintos si sus rangos promedio difieren en más de \(CD\)
- Cesáreas del capítulo 8: \(b=25\), \(k=3\), \(q=3{,}314\), así que \(CD=0{,}663\)

???
q es el cuantil del rango estudentizado con infinitos grados de libertad. Transición: compare las tres diferencias con 0,663.

## Rangos promedio 3; 1,84 y 1,16 con CD = 0,663. ¿Qué parejas se declaran? {.pregunta etiqueta="R1 · Traza"}

Contributivo, subsidiado y no asegurado, en ese orden.

::: respuesta
Las tres: las diferencias son 1,16; 1,84 y 0,68. La última apenas pasa.
:::

???
La prueba del signo con Holm también declara las tres; para subsidiado y no asegurado da 9,1 × 10⁻⁴ frente a 0,043 de Nemenyi. Los departamentos no son una muestra. Transición: antes de usar la función, tres cuidados.

## Nemenyi tiene tres cuidados

- `frdAllPairsNemenyiTest` exige una matriz con `dimnames`
- Ni scikit-posthocs ni PMCMRplus 1.9.13 corrigen por empates
- El rango de dos tratamientos depende del tercero

::: warn
Con solo algunos tratamientos intercambiables, el control del error por familia no está asegurado: con A y B intercambiables y siempre a lados opuestos de C, los declaró distintos en el 11 % de las simulaciones.
:::

???
Sin nombres, la función falla con «number of levels differs». Cuando ese caso importe, prueba por pareja, signo o Mann-Whitney según el diseño, con Holm. Transición: audite esta respuesta.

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
Error de simulación del promedio: 0,25. Transición: no salen siempre los mismos ni la misma cantidad.

## Sin ajustar, la cantidad de pares «distintos» cambia mucho de un barajado a otro {fuente="Simulación del curso, 2000 barajados, semilla 2027"}

![](../recursos/cap09/fig-baraja.json){alto=440}

???
Cada barra es el porcentaje de barajados con esa cantidad de pares. Transición: con ajuste, ¿qué queda?

## Con ajuste, casi ningún barajado declara algo

| Método | Pares declarados | Barajados con alguno |
|---|---:|---:|
| Sin ajuste | 17,4 | 97,4 % |
| Holm (igual Bonferroni) | 0,030 | 2,4 % |
| BH | 0,088 | 3,1 % |
| BY | 0,001 | 0,1 % |

<small>Fuente: simulación del curso, 2000 barajados, semilla 2027; error de 0,4 puntos como máximo.</small>

???
La última columna es el error por familia cuando todas las nulas son ciertas. Transición: entonces, ¿qué se le responde al director?

## La lista depende de lo que se vaya a hacer con ella {.idea}

Para afirmar cada diferencia, Holm: 37 pares con Dunn, o 33 con Mann-Whitney. Para escoger qué estudiar, BH: 113, advirtiendo su condición.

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
| Grupos independientes | Kruskal-Wallis | Dunn, o Mann-Whitney, con ajuste |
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
