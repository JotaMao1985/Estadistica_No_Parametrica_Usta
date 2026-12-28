---
modulo: ../../10_ENP_Densidades_por_kernel.html
salida: ../10_ENP_Densidades_por_kernel.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 275
---

<!--
  Capítulo 10 · Densidades por kernel. 275 minutos en clase, con el reparto de la portada del
  capítulo: secciones 1 (45 min), 2 (45), 3 (55), 4 (45), 5 (20), 6 (20) y 7 (35); quedan 25 para
  preguntas. Incluye trazas, laboratorios y actividades. Lo «para la casa» y el cuestionario no se
  proyectan. Los 300 casos son simulados (datos/simular_cap10.py); del registro solo hay conteos.

  El arco:
  · La pregunta: dos histogramas de los mismos pesos, uno con cinco picos y otro con cuatro. ¿Cuál
    es la forma de los datos?
  · Lo que hace falta: quitar el origen (1), ver que el ancho decide (2), elegirlo y declararlo (3),
    separar población de anotación y azar (4), saber dónde falla (5 y 6) y usarlo para señalar
    casos raros (7).
  · La respuesta: no hay una curva sin decisiones. Se declaran h y la regla, y se distingue lo que
    sobrevive a otro ancho.
-->

## Los mismos pesos dan cinco picos o cuatro. ¿Cuál es la forma de los datos? {.gancho etiqueta="La pregunta de hoy"}

Lo único que cambió entre las dos figuras es dónde empieza la primera barra.

???
Pedir una respuesta escrita en una línea: cuál es la correcta y por qué. Guardarlas; el cierre vuelve a ellas. El registro es de Estados Unidos, 2024, porque el DANE entrega el peso por intervalos. Los 300 casos son simulados a partir de los conteos de ese registro: ninguno es un bebé real. Nada de hoy describe a Colombia.

# Del histograma al kernel {seccion=sec1}

> Para dibujar la forma hay que decidir algo. ¿Qué decisiones se pueden quitar?

## Mover el origen 100 g cambia la figura {.plena fuente="300 pesos simulados a partir de los conteos de NCHS, Natality public use file 2024"}

![Casillas de 200 g con orígenes en 200 y 300 g](../recursos/cap10/fig-hist.json){alto=440}

???
Contar en voz alta los picos de cada panel: 5 arriba y 4 abajo, incluidas las barras pequeñas de las colas. La barra más alta también cambia: 3400 a 3600 con 62 casos frente a 3300 a 3500 con 49. Arriba hay una punta; abajo, una cima plana. Transición: ¿qué es exactamente lo que se quiere estimar?

## La altura de una densidad no es una probabilidad

::: definicion
Una densidad es una función no negativa que encierra área 1. El área entre dos valores es la probabilidad de caer entre ellos.
:::

- Tiene unidades: «por gramo» o «por kilogramo»
- El histograma fija dos cosas: el ancho de la casilla y el origen

???
Preguntar si una densidad puede valer más que 1. Sí: depende de las unidades. Transición: quitemos el origen.

## Sobre cada dato, un montículo de área 1/n {fuente="Wasserman (2006), p. 132"}

$$\hat f_h(x)=\frac{1}{nh}\sum_{i=1}^{n}K\!\left(\frac{x-X_i}{h}\right)$$

- \(K\): el kernel, la forma del montículo
- \(h\): el ancho de banda; con kernel normal, su desviación estándar

???
No hay casillas, así que no hay origen. Queda el ancho. Transición: hagámoslo con cinco datos.

## ¿Cuál de los cinco pesos aporta menos a la curva en 3,1? {.pregunta etiqueta="R2 · Predice"}

Cinco pesos ilustrativos en kg: 2,6 · 3,0 · 3,2 · 3,3 · 4,0. Kernel normal, \(h=0{,}3\).

::: respuesta
El de 4,0: está a tres anchos de distancia y aporta 0,015, frente a 1,258 de los de 3,0 y 3,2.
:::

???
Pedir además cuál aporta más: hay empate, 3,0 y 3,2 están a la misma distancia.

## La curva en 3,1 es el promedio de cinco alturas {columnas=1:1}

| Dato | \(u=(3{,}1-X_i)/h\) | Aporte |
|---|---:|---:|
| 2,6 | 1,667 | 0,332 |
| 3,0 | 0,333 | 1,258 |
| 3,2 | −0,333 | 1,258 |
| 3,3 | −0,667 | 1,065 |
| 4,0 | −3,000 | 0,015 |

Promedio: **0,785 por kg**.

|||

```r La misma cuenta {resaltar=3}
x <- c(2.6, 3.0, 3.2, 3.3, 4.0)
h <- 0.3
aporte <- dnorm((3.1 - x) / h) / h
mean(aporte)
#> [1] 0.7854
```

???
Hacer una fila en el tablero. En gaussian_kde de SciPy el número que se pasa no es el ancho: es un factor que multiplica la desviación estándar de los datos.

## La suma de las campanas es la curva {.plena fuente="Datos ilustrativos"}

![Cinco campanas en gris y su suma en morado](../recursos/cap10/fig-mano.json){alto=440}

???
Señalar el dato de 4,0: queda como una joroba pequeña y aislada. Transición: otra forma de montículo.

## Con Epanechnikov y h = 0,5, ¿cuánto vale la curva en 3,0? {.pregunta etiqueta="R1 · Traza"}

\(K(u)=0{,}75(1-u^2)\) si \(|u|<1\), y cero fuera. Los mismos cinco pesos.

::: respuesta
Los \(K(u)\) suman 2,13. Dividido entre \(nh=2{,}5\): **0,852 por kg**. El dato de 4,0 no aporta.
:::

???
Es la traza R1 de la sección 1: que la llenen en el cuaderno o en el material. Aquí h es la mitad del ancho del montículo; en la sección 3 se ve que R usa otra escala.

## El kernel quita el origen, no el ancho {.idea}

Queda una decisión. La pregunta es cuánto pesa.

???
Remate de la sección: el origen ya no existe. Transición: ¿y si cambia la forma del montículo en vez del ancho?

# Sesgo y varianza {seccion=sec2}

> ¿Qué cambia más la conclusión: la forma del montículo o su ancho?

## Cambiar de kernel mueve menos área que cambiar de ancho {fuente="Cálculo del capítulo con la muestra simulada; Wasserman (2006), p. 132"}

| Cambio frente a la curva normal con h = 145,2 g | Área que cambia de sitio |
|---|---:|
| Kernel de Epanechnikov, mismo h | 0,9 % |
| Kernel rectangular, mismo h | 1,9 % |
| Kernel normal, h a la mitad | 3,9 % |
| Kernel normal, h al doble | 5,7 % |

???
Los tres kernels tienen la misma desviación estándar h, como los escala density() de R. El rectangular mueve poca área pero deja una curva escalonada. Transición: ¿por qué el ancho pesa tanto?

## Al duplicar h, ¿qué le pasa a la cima de un pico angosto? {.pregunta etiqueta="R2 · Predice"}

Piense en el promedio sobre muchas muestras.

- Sube y varía más
- Sube y varía menos
- Baja y varía más
- Baja y varía menos

::: respuesta
Baja y varía menos: se promedia una zona más ancha, con más datos en ella.
:::

???
Que respondan antes de ver las fórmulas. Transición: eso tiene nombre.

## Un h grande aplana; uno pequeño tiembla {fuente="Wasserman (2006), pp. 133-134"}

$$\text{sesgo}\approx\tfrac{1}{2}\sigma_K^2h^2f''(x)\qquad\text{varianza}\approx\frac{f(x)\int K^2}{nh}$$

- El sesgo sigue la curvatura: por debajo en los picos, por encima en los valles
- La varianza baja con \(nh\)

> Vale con n grande, h pequeño y densidad suave.

???
\(\sigma_K^2\) es la varianza del kernel y \(\int K^2\) una constante. Transición: para medir el sesgo hay que conocer la verdad. La podemos fabricar.

## El registro completo hace de verdad conocida

::: flujo
1. **Población** — 3 510 293 pesos del archivo de 2024
2. **Verdad** — su densidad, suavizada con 30 g
3. **Muestras** — 4 000 de tamaño 300
4. **Error** — área del cuadrado de la diferencia, para cada h
:::

???
El promedio del error sobre las muestras es la suma del sesgo al cuadrado y la varianza integrados. Semilla 2027.

## El error total es mínimo cerca de 160 g {.plena fuente="Simulación del capítulo: 4 000 muestras de 300, semilla 2027"}

![Sesgo al cuadrado, varianza y error total según h](../recursos/cap10/fig-sesgovar.json){alto=440}

???
Leer tres puntos: con 70 g la varianza es 11,6 y casi no hay sesgo; con 300 g la varianza baja a 1,5 pero el sesgo al cuadrado sube a 12,4; entre 140 y 190 g el fondo es plano. Unidades: millonésimas.

## Mueva h con la verdad a la vista, y después sin ella {.pregunta etiqueta="R9 · Laboratorio"}

¿El ancho que mejor le parece es el de menor error promedio?

::: respuesta
No tiene por qué: depende de los 300 pesos que salieron. Sin la curva del registro no se sabe qué jorobas son de la población.
:::

???
Abrir el laboratorio R9 de la sección 2 en vivo: probar 30, 70, 160 y 500 g. Dar unos minutos para que escriban su respuesta antes de revelar.

## Con una sola muestra no se sabe qué jorobas son reales {.idea}

Por eso hacen falta reglas, y por eso se declaran.

???
Enlazar con el laboratorio. Transición: en la práctica no hay curva gris; alguien tiene que elegir h.

# Elegir el ancho {seccion=sec3}

> Si nadie escribió el ancho de banda, ¿quién lo eligió?

## Suponer una normal da una primera regla {fuente="Wasserman (2006), p. 135; R 4.6.2, ayuda de bw.nrd0"}

$$h_{\text{nrd0}}=0{,}9\,\min\!\left(s,\frac{\text{RIC}}{1{,}34}\right)n^{-1/5}$$

- Referencia normal: constante 1,06, es `bw.nrd`
- Silverman baja la constante a 0,9: es `bw.nrd0`
- Con la muestra: \(0{,}9\times504{,}7\times0{,}3196=145{,}2\) g

???
RIC es el rango intercuartílico. Aquí s = 547,7 g y RIC/1,34 = 504,7 g, así que manda el segundo. La regla funciona bien si la densidad verdadera es muy suave.

## R y Python, sin tocar opciones, ¿dan la misma curva? {.pregunta etiqueta="R2 · Predice"}

`density(peso)` en R y `gaussian_kde(peso)` en SciPy, con los mismos datos en gramos.

::: respuesta
No. R usa 145,2 g y SciPy 175,0 g. Ninguno se equivocó: cada uno aplicó su regla.
:::

???
Pedir una apuesta antes de revelar. Transición: veamos cuatro funciones.

## Cada función trae su regla, y una no trae ninguna {fuente="R 4.6.2, SciPy 1.18.1, statsmodels 0.15.0 y scikit-learn 1.10.0, ejecutados en el capítulo"}

| Función | Regla por defecto | h con la muestra |
|---|---|---:|
| `density()` de R | nrd0 | 145,2 g |
| `gaussian_kde` de SciPy | Scott | 175,0 g |
| `KDEUnivariate` de statsmodels | Referencia normal | 169,7 g |
| `KernelDensity` de scikit-learn | Ninguna: usa 1 | 1 g |

> Declare la función, la regla y el valor de h.

???
R advierte que nrd0 se conserva por historia y no como recomendación. SciPy usa Scott sin mirar el rango intercuartílico, y su opción «silverman» no es la de R. Con otra versión puede cambiar.

## La IA debía usar la regla de Scott. ¿En qué línea falló? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
n <- length(peso)
# regla de Scott
h <- n^(-1/5)
d <- density(peso, bw = h)
```

::: respuesta
En la tercera: Scott es un factor por la dispersión. Faltó `sd(peso)`, y el ancho quedó en 0,32 g.
:::

???
El programa corre sin avisos y la curva sale con cientos de dientes. Tipo de error: prueba inadecuada, el ancho no corresponde a la escala de los datos. En Python el equivalente es KernelDensity(bandwidth="scott"), que también devuelve solo el factor en la versión 1.10.0.

## La validación cruzada no supone una forma {fuente="Wasserman (2006), p. 135"}

$$\hat J(h)=\int\hat f_h^{\,2}(x)\,dx-\frac{2}{n}\sum_{i=1}^{n}\hat f_{-i}(X_i)$$

- \(\hat f_{-i}\): la curva construida sin el dato \(i\)
- Se elige el \(h\) que minimiza \(\hat J\)

???
Se deja fuera el dato para que no se premie a sí mismo: si no, ganarían los anchos diminutos. Con la muestra da 160 g.

## Con la misma muestra, las reglas van de 145 a 171 g {columnas=1:1}

| Regla | h |
|---|---:|
| `bw.nrd0` | 145,2 g |
| `bw.SJ` | 148,1 g |
| `bw.ucv` | 160,4 g |
| `bw.nrd` | 171,0 g |

|||

- Sheather y Jones estima la curvatura con los datos
- `bw.ucv` divide entre n² y agrupa en casillas: da 160,4 y no 159,7
- SciPy 1.18.1 no trae SJ

???
El capítulo trae la validación cruzada escrita a mano en la sección 3. Para casa: la mezcla de tres grupos en la que nrd0 funde dos, y la tabla de error por regla.

## ¿Qué ancho usa cada llamada? {.pregunta etiqueta="R6 · Emparejar"}

::: tarjetas {columnas=2}
### `density(x)`
En R.
### `gaussian_kde(x)`
En SciPy.
### `KernelDensity().fit(X)`
En scikit-learn.
### `density(x, bw = "SJ")`
En R.
:::

::: respuesta
0,9 por el menor entre s y RIC/1,34 · factor de Scott por s · 1, en las unidades de los datos · estima la curvatura.
:::

???
Es el R6 de la sección 3 del material, que trae además un distractor.

## Declare h y la regla: sin eso la curva no se puede reproducir {.idea}

???
Regla de calificación en el taller. Transición: con h declarado, falta preguntar qué está dibujando la curva.

# Registro, muestra y bandas {seccion=sec4}

> ¿La curva describe a los recién nacidos o la manera de anotar su peso?

## Más de uno de cada dos pesos del registro termina en 0 {.dato cifra="56,1 %" fuente="NCHS, Natality public use file 2024. Registro de 3 510 293 nacidos"}

Los más repetidos son 3260, 3430, 3090 y 3600 g: libras y onzas convertidas.

???
Una onza son 28,35 g. El 23,3 % de los nacidos tiene un número entero de onzas redondeado a gramos, y esos valores son solo el 3,5 % de los posibles. La guía del archivo, p. 65, dice que unas áreas reportan en libras y onzas y otras en gramos.

## Con h = 5 g, la curva dibuja las onzas {.plena fuente="NCHS, Natality public use file 2024. Conteos por gramo entre 3150 y 3350 g"}

![Proporción por gramo y dos curvas](../recursos/cap10/fig-digitos.json){alto=440}

???
Con 5 g hay cuatro picos entre 3200 y 3300; con 20 g queda uno. Tener millones de datos no los quita: los hace más nítidos.

## La IA contó cuatro picos. ¿Qué frase no se sostiene? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA, final
d <- density(gramos, bw = 5, weights = casos / sum(casos))
pico <- d$x[which(diff(sign(diff(d$y))) == -2) + 1]
pico <- pico[pico > 3200 & pico < 3300]
cat("Hay", length(pico), "subpoblaciones de recién nacidos\n")
```

::: respuesta
La última. Un pico con h = 5 g no es una subpoblación: cae donde caen las conversiones de onzas.
:::

???
Tipo de error: interpretación indebida. La cuenta está bien hecha; la conclusión no sale de ella. En la muestra simulada el 58 % termina en 0: lo hereda de los conteos.

## La muestra de 300 sigue al registro, con una banda {.plena fuente="NCHS 2024 (registro) y muestra simulada de 300; h = 145,2 g, 4 000 remuestras, semilla 2027"}

![Banda bootstrap puntual y densidad del registro](../recursos/cap10/fig-banda.json){alto=440}

???
Bootstrap del capítulo 3: se remuestrean los pesos, se recalcula la curva y en cada punto se toman los percentiles 2,5 y 97,5. La banda es punto por punto. Entre 3050 y 3250 g el registro queda por encima; aplanado con el mismo ancho, vuelve a caber: es el sesgo del suavizado. En las colas no cabe ninguno, porque la muestra casi no tiene casos. La muestra se sorteó de los conteos del registro, con pesos de 500 a 6000 g.

## Banda y curva en dos puntos {columnas=1:1}

```r Cuatro mil remuestras {resaltar=3}
h <- bw.nrd0(peso)
aporte <- dnorm(3300, peso, h) * 1000
boot <- replicate(4000,
  mean(sample(aporte, replace = TRUE)))
quantile(boot, c(0.025, 0.975))
```

|||

| Peso | Densidad por kg | Banda del 95 % |
|---|---:|---:|
| 2500 g | 0,231 | 0,163 a 0,302 |
| 3300 g | 0,747 | 0,643 a 0,856 |

???
Las cifras son de R con semilla 2027; Python usa otro generador y difiere en la tercera cifra.

## Si h es 300 g, ¿cuántas bandas contienen la densidad real en 3300? {.pregunta etiqueta="R2 · Predice"}

Se repite 2 000 veces: muestra de 300 y banda del 95 %.

::: respuesta
Ninguna: 0 %. La banda es estrecha y está centrada en una curva ya aplanada.
:::

???
Casi todos dirán 95 %. Transición: la tabla muestra a qué apunta la banda.

## La banda apunta a la curva suavizada, no a la verdadera {fuente="Simulación del capítulo, 2 000 muestras y 999 remuestras, semilla 2027"}

| h y punto | Contiene f | Contiene f suavizada |
|---|---:|---:|
| 140 g, en 2500 | 93,5 % | 94,4 % |
| 140 g, en 3300 | 87,7 % | 94,3 % |
| 300 g, en 2500 | 18,5 % | 95,0 % |
| 300 g, en 3300 | 0 % | 94,2 % |

> Remuestrear mide la variación; no corrige el sesgo.

???
f suavizada es la curva que quedaría al promediar muchísimas muestras con ese h. Para histogramas, Wasserman (p. 130) hace las afirmaciones de confianza sobre la versión promediada.

## «La densidad verdadera está entre 0,64 y 0,86». Corríjalo en dos frases {.pregunta etiqueta="R7 · Interpretación"}

::: respuesta
La banda dice cuánto cambiaría la curva con h = 145,2 g al repetir el muestreo. No asegura que la densidad real esté dentro: el pico ya quedó aplanado.
:::

???
Dos minutos en parejas. En 3300 g con h = 140, solo el 87,7 % de las bandas contuvo la densidad real.

# Fronteras {seccion=sec5}

> ¿Puede una curva de tiempos de espera decir que alguien esperó menos de cero minutos?

## El kernel reparte área donde no puede haber datos {.plena fuente="200 tiempos ilustrativos repartidos como una exponencial"}

![Verdad, estimación directa, reflejada y con logaritmo](../recursos/cap10/fig-front.json){alto=440}

???
La estimación directa deja 8,7 % del área en los negativos. Cerca de cero marca 0,47 donde la verdad es 0,95. Wasserman, p. 137.

## Se refleja lo que sobra, o se estima en logaritmos {columnas=1:1}

$$\hat f_{\text{refl}}(x)=\hat f(x)+\hat f(-x)$$

Sube a 0,82. Llega plana al borde.

|||

$$\hat f_{\log}(x)=\hat g(\ln x)/x$$

Da 1,005. La división conserva el área en 1.

???
En x = 0,05, verdad 0,951. El logaritmo acierta en este caso, que le es favorable; no es una garantía. El peso al nacer está lejos del cero; el Apgar tiene tope, pero es discreto y ordinal: ahí se muestran frecuencias.

## Una proporción con muchos valores cerca de 1: ¿qué hace el kernel sin ajuste? {.pregunta etiqueta="R2 · Predice"}

::: respuesta
Pone área por encima de 1 y queda baja junto al borde.
:::

???
Pedir el arreglo: reflejar en 1. Transición: hasta aquí una variable.

# Dos variables {seccion=sec6}

> ¿Un recién nacido de 3300 gramos es común o raro? Depende de cuándo nació.

## El ancho se vuelve una matriz {fuente="SciPy 1.18.1, gaussian_kde; ks 1.15.3, Hpi"}

$$\hat f_H(\mathbf x)=\frac1n\sum_{i=1}^{n}\frac{\exp\left(-\frac12(\mathbf x-\mathbf X_i)^{\top}H^{-1}(\mathbf x-\mathbf X_i)\right)}{2\pi\sqrt{\det H}}$$

- \(H\) diagonal: campanas alineadas con los ejes
- \(H\) completa: se inclinan como los datos

???
SciPy usa la covarianza por n elevado a −1/3, la regla de Scott en dos dimensiones. En R, ks ofrece Hpi, que estima una matriz completa. Con la muestra: 0,58 semanas, 212 g y correlación del kernel 0,59.

## Semanas y peso, estimados juntos {.plena fuente="Muestra simulada de 300 a partir de tablas de NCHS 2024; matriz completa"}

![Contornos de la densidad conjunta](../recursos/cap10/fig-dos.json){alto=440}

???
Densidad por semana y kg. Las semanas vienen en enteros y aquí se tratan como continuas: la curva entre 38 y 39 no describe a nadie.

## A las 34 semanas, la matriz diagonal pone masa donde casi no hay datos {columnas=3:2}

| Punto | H completa | H diagonal |
|---|---:|---:|
| 39 sem, 3300 g | 0,2430 | 0,2287 |
| 34 sem, 2200 g | 0,0160 | 0,0133 |
| 34 sem, 3300 g | 0,0004 | 0,0008 |

|||

```r Scott en dos dimensiones
H <- var(X) * nrow(X)^(-1/3)
H_diagonal <- diag(diag(H))
```

???
34 semanas y 3300 g es una combinación rara: la diagonal le da el doble.

## ¿Qué se advierte a quien quiere una densidad conjunta de 8 variables con 500 pacientes? {.pregunta etiqueta="R2 · Predice"}

::: respuesta
Cada vecindad tendrá muy pocos datos y el error será grande.
:::

???
Transición: cuántos datos harían falta.

## Para igualar 300 datos en una variable harían falta millones en diez {fuente="Orden de error de Wasserman (2006), p. 58; cuenta del capítulo"}

| Variables | n aproximado |
|---|---:|
| 1 | 300 |
| 2 | 939 |
| 4 | 9 192 |
| 6 | 90 000 |
| 10 | 8 628 584 |

???
Se iguala n elevado a −4/(4+d) como si la constante no cambiara con d. No es exacto: sirve para ver la escala. Es la maldición de la dimensión.

# Anomalías {seccion=sec7}

> Una bomba trabaja cerca de 40 grados o cerca de 60. ¿Es normal una lectura de 50?

## Raro es caer donde la densidad es baja

::: tarjetas
### El ancho
Qué tan suave es la curva.
### El umbral
Un cuantil: fija de antemano cuántos se señalan.
### La referencia
Con qué datos se construyó la curva.
:::

???
Las tres cosas se declaran. Con un cuantil del 2 % siempre habrá cerca de 2 % señalado, haya o no algo malo.

## ¿Qué dato de 2,6 · 3,0 · 3,2 · 3,3 · 4,0 queda en cero si no cuenta su propio montículo? {.pregunta etiqueta="R1 · Traza"}

Kernel de Epanechnikov, \(h=0{,}5\).

::: respuesta
El de 4,0: no tiene vecinos a menos de 0,5. Con su propio montículo tendría 0,3; sin él, 0.
:::

???
Completar la traza R1 de la sección 7: 0,135, 0,69, 0,675, 0,6 y 0.

## El dato no puede calificarse a sí mismo

$$\hat f_{-i}(X_i)=\frac{1}{(n-1)h}\sum_{j\ne i}K\!\left(\frac{X_i-X_j}{h}\right)$$

```r Sin el propio dato
todos <- sapply(peso, function(a) mean(dnorm(a, peso, h)))
fuera <- (n * todos - dnorm(0, 0, h)) / (n - 1)
```

???
En la muestra, el peso mayor, 5225 g, tiene densidad 0,0092 por kg con su propio montículo y casi cero sin él: toda venía de él.

## En los pesos, el cuantil 2 % señala seis de 300 {.dato cifra="6 de 300" fuente="Muestra simulada. h = 145,2 g, umbral 0,0302 por kg"}

Cinco en la cola izquierda y uno en la derecha.

???
Son pesos poco frecuentes. Eso no los vuelve errores de digitación ni les asigna causa. Un peso muy bajo con pocas semanas es raro en la población y puede ser correcto. Los valores están en la sección 7 del material.

## La densidad baja encuentra el valle que tres desviaciones no ven {.plena fuente="Serie simulada del capítulo: 120 lecturas de referencia y 40 nuevas"}

![Lecturas nuevas sobre la densidad de referencia](../recursos/cap10/fig-sensor.json){alto=440}

???
Se señalan 8: las cinco sembradas y tres normales en la cola del régimen de carga. Precisión 0,62, exhaustividad 1. La regla de media ± 3 desviaciones no señala ninguna. En datos reales no se conoce la lista verdadera.

## Al subir h hasta 12 grados, ¿qué anomalías dejan de señalarse? {.pregunta etiqueta="R9 · Laboratorio"}

::: respuesta
46,0, 49,5 y 51,0, las del valle: los montículos anchos lo llenan. Siguen 33,0 y 69,5, en los extremos.
:::

???
Abrir el laboratorio R9 de la sección 7 con el umbral en 2 %. Con un ancho muy grande el método se parece a la regla de tres desviaciones.

## ¿Cuál de los dos informes se sostiene? {.pregunta etiqueta="R4 · Comparación"}

**A.** «6 de 300 pesos (2 %) son atípicos por densidad baja. Se excluyen del análisis».

**B.** «6 de 300 pesos quedan bajo el cuantil 2 % de densidad (h = 145 g). Se revisan».

::: respuesta
El B. Declara la regla y pide revisar; el método no autoriza a excluir.
:::

???
Que sean seis lo decidió el cuantil. Pedir el orden de trabajo del R5: referencia, ancho, densidad sin el propio dato, umbral y revisión.

## Densidad baja quiere decir raro, no erróneo {.idea}

???
Para casa quedan los retos R7 y R8 de la sección 7: la alarma que suena demasiado y elegir el ancho después de ver los avisos. Transición: volver a la pregunta del comienzo.

## No hay curva sin decisiones: declare h y vea qué sobrevive a otro ancho {.cierre}

- El histograma depende del ancho y del origen; el kernel solo quita el origen
- Cada función trae su regla, y alguna ninguna
- Un pico puede ser de la anotación o del azar
- La banda mide variación, no sesgo
- Para la próxima: Taller 10 y los apartados «Para la casa»

???
Volver a las respuestas del comienzo: ninguno de los dos histogramas era «el correcto». Cerca de un borde y en muchas variables el método pierde. El capítulo 11 compara los datos con un modelo.
