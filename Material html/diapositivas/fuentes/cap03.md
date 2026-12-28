---
modulo: ../../03_ENP_Bootstrap.html
salida: ../03_ENP_Bootstrap.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 140
---

<!--
  Capítulo 3 · Bootstrap. Clase de 3 horas, con el reparto de la portada del capítulo:
  sección 1 (30), 2 (25), 3 (20), 4 (40), 6 (20) y 7 (35), ejercicios y laboratorio incluidos.
  Fuera: secciones 5 y 8, cuestionario y lo marcado «para la casa» (filas en R, R4, traza de la
  aceleración, BCa de la mediana, el máximo y el reto R8).

  El arco:
  · La pregunta: la mediana de consultas fue 6. ¿Cuánto se movería con otras 60 madres, si no
    hay otras 60?
  · Lo que hace falta: poner la muestra en el lugar de la población (1), medir cuánto se mueve
    una cifra (2), convertirlo en un intervalo (3 y 4), ver qué pasa con la mediana (6) y saber
    cuándo el 95 % no es 95 (7).
  · La respuesta: entre 5,5 y 7 según el percentil exacto, que es discreto; 5 a 7 con
    estadísticos de orden.
-->

## La mediana fue de 6 consultas. ¿Cuánto se movería con otras 60 madres, si no hay otras 60? {.gancho etiqueta="La pregunta de hoy"}

Madres del régimen subsidiado. Hay un computador y 60 datos.

???
Pedir una respuesta escrita: un rango y cómo se obtendría. Guardarlas para el cierre. Nadie recuerda una fórmula de error estándar para la mediana. Transición: ¿de qué se puede muestrear si no hay más población?

# El principio de sustitución {seccion=sec1}

> Si no se puede volver a muestrear la población, ¿de qué se puede muestrear en su lugar?

## Lo que no se conoce se reemplaza por una estimación

- El error estándar de la media es \(\sigma/\sqrt n\); como σ no se conoce, se usa \(s\)
- El bootstrap sustituye la distribución entera

::: definicion Distribución empírica
Da probabilidad \(1/n\) a cada uno de los \(n\) datos observados.
:::

<small>Fuente: Hesterberg (2014), p. 15; Wasserman (2006), pp. 30-31.</small>

???
Muestrear de la empírica es sacar n datos de la muestra con reposición. Cada conjunto es una remuestra y el estadístico calculado en ella, una réplica. Transición: los dos mundos.

## El mundo bootstrap copia al mundo real, con la muestra como población

$$\begin{aligned}\text{Mundo real:}\quad & F\to X_1,\dots,X_n\to\hat\theta\\ \text{Mundo bootstrap:}\quad & \hat F_n\to X_1^*,\dots,X_n^*\to\hat\theta^*\end{aligned}$$

El asterisco marca lo que ocurre dentro del mundo bootstrap.

???
Escribirlo en el tablero y dejarlo: toda la clase se lee con esta pareja. Transición: hacerlo a mano con tres datos.

## Se saca con reposición, así que un dato puede salir dos veces {fuente="Datos ilustrativos del capítulo, sección 1. Tiempos de espera, en minutos"}

![](../recursos/cap03/anim-remuestra.svg){alto=450}

???
Seis clics. Sale el 4 y se devuelve; vuelve a salir el 4; sale el 9. Su media, 5,67, es una réplica. Después, otra remuestra entera, 2, 9 y 2, y su réplica, 4,33. Antes del segundo clic, preguntar si el 4 puede repetirse. Transición: ¿cuántas remuestras como estas hay?

## Con los tiempos 2, 4 y 9, ¿cuántas remuestras ordenadas hay? {.pregunta etiqueta="R1 · Traza"}

::: respuesta
\(3^3=27\), todas igual de probables. Sin contar el orden hay 10 muestras distintas.
:::

???
Pedir además cuántas de las 27 dan la muestra 2, 4, 9 (son 6). La traza completa está en la sección 1. Transición: en código.

## Las 27 remuestras se pueden escribir todas, sin azar

```r Las 27 remuestras {resaltar=2-4}
x <- c(2, 4, 9)
todas  <- expand.grid(x, x, x)
medias <- rowMeans(todas)
ee <- sqrt(mean((medias - mean(medias))^2))
cat(mean(medias), ee)
#> 5 1.699673
table(apply(todas, 1, median))
#>  2  4  9
#>  7 13  7
```

???
El divisor es 27 porque se tienen todas las remuestras, no una muestra de ellas. En la tabla, arriba la mediana y abajo cuántas veces sale; el programa completo y su versión en Python están en la sección 1. Transición: mirar la distribución.

## Las réplicas se centran en 5, la media observada {.plena fuente="Datos ilustrativos del capítulo, sección 1"}

![Distribución exacta de la media bootstrap de 2, 4 y 9](../recursos/cap03/fig-27.json){alto=430}

???
No se centran en la media de la población, que nadie conoce. Preguntar entonces para qué sirve. Transición: la regla.

## El bootstrap no mejora la estimación: dice qué tan precisa es {.idea}

No crea datos. Las 27 remuestras salen de tres números.

???
Hesterberg (2014), p. 18. Tampoco arregla una muestra pequeña o mal tomada. Transición: la medida de precisión.

## El error estándar bootstrap usa el divisor n, no n − 1

| Cálculo, con 2, 4 y 9 | Error estándar |
|---|---:|
| Desviación de las 27 medias | 1,70 |
| Fórmula usual \(s/\sqrt n\) | 2,08 |
| Con divisor \(n\) en la varianza | 1,70 |

> La distribución empírica calcula su varianza con divisor n. Con tres datos, pesa.

???
Con 60 datos la diferencia entre n y n − 1 casi no se nota. Transición: comprobar la idea central.

## ¿Qué pretende aproximar la dispersión de 10 000 réplicas? {.pregunta etiqueta="R2 · Comprensión"}

- La variación del estimador entre muestras
- La variación de los datos dentro de la muestra
- La distancia del estimador al valor verdadero
- La variación que habría bajo la hipótesis nula

::: respuesta
La primera. Las réplicas imitan repetir el muestreo, con la muestra en el lugar de la población.
:::

???
Quien marque la última está pensando en la permutación. Es justo la sección que sigue.

# Permutar o remuestrear {seccion=sec2}

> Si ambos barajan los mismos datos en un computador, ¿por qué responden preguntas distintas?

## Junto las 120 edades y remuestreo. ¿Dónde queda centrado el resultado? {.pregunta etiqueta="R2 · Predecir"}

Edad del padre, 60 por régimen. La diferencia observada fue 1,83 años.

::: respuesta
En cero, no en 1,83. Juntar los grupos imita un mundo sin diferencia: sirve para contrastar, no para rodear la estimación.
:::

???
Es la situación del capítulo 2 y del colega de la motivación. Transición: los dos métodos, lado a lado.

## Permutar impone la nula; el bootstrap imita el muestreo

| Aspecto | Permutación | Bootstrap |
|---|---|---|
| Pregunta | ¿Es raro sin diferencia? | ¿Cuánto puede variar? |
| Los grupos | Se juntan | Van por separado |
| Reposición | No | Sí |
| Centro | Valor de la nula | Valor observado |
| Se informa | Un p-valor | Un intervalo |

<small>Fuente: Hesterberg (2014), p. 9.</small>

???
Recorrer fila por fila con los ocho papelitos del capítulo 2. Transición: cómo se mide el «cuánto».

## El error estándar bootstrap es la desviación de las réplicas

$$\widehat{ee}_{boot}=\sqrt{\frac{1}{B-1}\sum_{b=1}^{B}\left(\hat\theta^*_b-\bar\theta^*\right)^2}$$

- \(B\): número de remuestras
- \(\hat\theta^*_b\): el estadístico en la remuestra \(b\)

???
Es una desviación estándar corriente, de una lista que se fabricó. Transición: con las edades.

## Cada grupo se remuestrea por separado, con reposición

```r Diferencia de edades medias {resaltar=3-4}
# contributivo y subsidiado: 60 edades cada uno
set.seed(2027)
dif <- replicate(9999, mean(sample(contributivo, replace = TRUE)) -
                       mean(sample(subsidiado,   replace = TRUE)))
sd(dif)
#> 1.45
```

<small>Fuente: DANE, Estadísticas Vitales 2024. Muestra de 60 edades por régimen.</small>

???
La carga de datos está en la sección 2. Python, con la misma semilla, da 1,47: otro generador, otras remuestras. Transición: la forma de esas réplicas.

## Las réplicas rodean el 1,83 observado, no el cero {.plena fuente="DANE, Estadísticas Vitales 2024. 9999 remuestras dentro de cada régimen, semilla 2027, R"}

![Réplicas de la diferencia de edades medias](../recursos/cap03/fig-dif.json){alto=430}

???
Volver a la predicción: con los grupos juntos este histograma se habría corrido hasta cero. Transición: de dónde viene su ancho.

## Hay dos errores, y aumentar B solo reduce uno {columnas=1:1}

### De muestreo
- Cerca de 1,5 años
- Depende de los 120 datos

|||

### De simulación
- Cerca de 0,01 años
- Depende de \(B\)

> Con B infinito, el error de muestreo seguiría igual.

???
El límite del error estándar al crecer B es 1,471: la fórmula con varianzas de divisor n. Para una media no haría falta simular; para la mediana o un cociente, sí. Transición: auditoría corta.

## Este programa da un intervalo centrado en cero. ¿En qué línea está el error? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de un modelo de lenguaje
set.seed(2027)
juntos <- c(contributivo, subsidiado)
dif <- replicate(9999, {
  m <- sample(juntos, replace = TRUE)
  mean(m[1:60]) - mean(m[61:120])
})
quantile(dif, c(0.025, 0.975))
```

::: respuesta
En `sample(juntos, ...)`: prueba inadecuada. Por separado, el intervalo va de cerca de −1,1 a 4,7 años.
:::

???
Dos minutos en parejas. El error no lo delata ningún aviso: lo delata el centro. Transición: ¿de dónde salió ese «de −1,1 a 4,7»?

# Intervalos percentil y básico {seccion=sec3}

> Con miles de réplicas, ¿cuáles marcan los extremos del intervalo?

## El percentil lee los cuantiles 0,025 y 0,975 de las réplicas

$$\left[\,q^*_{0{,}025},\;q^*_{0{,}975}\,\right]$$

- Es correcto si alguna transformación creciente vuelve normal al estimador, con varianza constante
- No hace falta conocerla, pero rara vez existe exactamente

<small>Fuente: Wasserman (2006), p. 34.</small>

???
Se ordenan las réplicas y se cuenta el 2,5 % desde cada extremo. Transición: verlo con las edades.

## El percentil deja fuera cerca de 250 réplicas por cada lado {.plena fuente="DANE, Estadísticas Vitales 2024. boot 1.3-32, 9999 remuestras, semilla 2027"}

![Réplicas de la diferencia de medias y límites del percentil](../recursos/cap03/fig-replicas.json){alto=430}

???
Son las réplicas de boot, el programa que viene enseguida, y no las de la sección 2: por eso las barras no son idénticas. El intervalo va de −1,13 a 4,70 y el cero queda dentro. En rosa, las casillas que quedan enteras por fuera. Transición: otra manera de usar los mismos cuantiles.

## El básico refleja el percentil alrededor de la estimación

$$\left[\,2\hat\theta-q^*_{0{,}975},\;2\hat\theta-q^*_{0{,}025}\,\right]$$

- Supone que \(\hat\theta^*-\hat\theta\) se comporta como \(\hat\theta-\theta\)
- El reflejo importa cuando las réplicas son asimétricas

<small>Fuente: Wasserman (2006), pp. 32-33.</small>

???
Derivarlo en el tablero despejando θ. Hacia qué lado alarga cada uno es el R4, para la casa. Transición: la librería hace los dos.

## boot.ci entrega los tres intervalos de una vez

```r Con los grupos como estratos {resaltar=7-8}
# datos: columnas edad y grupo (1 o 2), 60 filas cada uno
diferencia <- function(d, i) {
  r <- d[i, ]
  mean(r$edad[r$grupo == 1]) - mean(r$edad[r$grupo == 2])
}
set.seed(2027)
b <- boot(datos, diferencia, R = 9999, strata = datos$grupo)
ic <- boot.ci(b, type = c("perc", "basic", "bca"))
```

???
`strata` obliga a remuestrear dentro de cada grupo. En SciPy, `bootstrap` recibe cada grupo como una muestra aparte. Transición: los resultados.

## Los tres métodos y los dos lenguajes dicen lo mismo {.plena fuente="DANE, Estadísticas Vitales 2024. boot 1.3-32 y SciPy 1.18.1, 9999 remuestras, semilla 2027"}

![Seis intervalos del 95 % para la diferencia de edades medias](../recursos/cap03/fig-seis.json){alto=430}

???
El punto es la diferencia observada, 1,83 años; la línea oscura marca el cero. Welch, del capítulo 2, iba de −1,10 a 4,77. Las diferencias entre lenguajes están en el segundo decimal y son sobre todo simulación. BCa es la sección que sigue. Transición: cuántas remuestras.

## Con los seis intervalos, ¿qué puede decir de los dos regímenes? {.pregunta etiqueta="R7 · Interprete"}

::: respuesta
En el contributivo el padre puede ser, en media, cerca de un año menor o hasta casi cinco años mayor. No se puede afirmar que las edades sean iguales.
:::

???
Insistir: incluir el cero no demuestra igualdad. Del orden de 10 000 remuestras para uso corriente, y más si el resultado queda al borde (Hesterberg, p. 30); número y semilla se fijan antes de mirar.

# BCa: sesgo y aceleración {seccion=sec4}

> Si el 2,5 % y el 97,5 % no son los cuantiles correctos, ¿cuáles lo son?

## Con cola a la derecha, ¿qué lado del intervalo se queda corto? {.pregunta etiqueta="R2 · Predecir"}

A una muestra le faltaron, por azar, los padres mayores de 45.

::: respuesta
El de arriba. Sale a la vez una media baja y poca dispersión: el intervalo no sube lo suficiente.
:::

???
Las edades tienen varios mayores de 45 y casi ningún menor de 20. Transición: BCa corrige justamente eso.

## BCa lee las mismas réplicas en otros niveles

::: tarjetas
### \(z_0\): sesgo en mediana
Compara la estimación con sus réplicas. Si queda más de la mitad por debajo, es positivo.

### \(a\): aceleración
Mide cuánto cambia el error estándar cuando cambia el valor que se estima.
:::

> BCa: corregido por sesgo y acelerado.

<small>Fuente: Hesterberg (2014), p. 54.</small>

???
z0 positivo sube los dos niveles; negativo, los baja. Una a positiva, por cola derecha, también los sube. Transición: las fórmulas.

## z0 mide dónde cae la estimación entre sus réplicas

$$\hat z_0=\Phi^{-1}\!\left(\frac{\#\{\hat\theta^*_b<\hat\theta\}}{B}\right)$$

- Φ: distribución normal estándar
- Con la mitad exacta por debajo, \(z_0=0\)

???
En R es qnorm(mean(rep < estimación)). Transición: predigan el signo.

## El 60 % de las réplicas quedó por debajo. ¿Qué hacen los niveles? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
\(z_0\) es positivo y los dos niveles suben.
:::

???
Pedir que dibujen el histograma con la estimación marcada a la derecha del centro. Transición: la otra constante.

## La aceleración se estima quitando un dato cada vez

$$\hat a=\frac{\sum_i L_i^3}{6\left(\sum_i L_i^2\right)^{3/2}},\qquad L_i=(n-1)\left(\bar\theta_{(\cdot)}-\hat\theta_{(i)}\right)$$

- \(\hat\theta_{(i)}\): la estimación sin el dato \(i\) (navaja, *jackknife*)
- \(\bar\theta_{(\cdot)}\): el promedio de todas ellas
- En una media, \(L_i\) es el dato menos la media

???
La traza con 1, 2 y 9 es para la casa. No usa azar, así que R y Python coinciden en a. Transición: juntar las dos.

## Los niveles ajustados combinan z0 y a

$$\alpha_{ajust}=\Phi\!\left(\hat z_0+\frac{\hat z_0+z_\alpha}{1-\hat a\,(\hat z_0+z_\alpha)}\right)$$

- \(z_\alpha=-1{,}96\) para \(\alpha=0{,}025\) y \(1{,}96\) para \(0{,}975\)
- Con \(z_0=0\) y \(a=0\), los niveles vuelven a 0,025 y 0,975

???
Se calcula dos veces, una por extremo, y los niveles que salen son los cuantiles de las réplicas que se leen. Transición: en código.

## BCa paso a paso, con la media del subsidiado

```r La edad del padre, subsidiado {resaltar=3-7}
set.seed(2027)
rep_ <- replicate(9999, mean(sample(x, replace = TRUE)))
z0 <- qnorm(mean(rep_ < mean(x)))
L  <- x - mean(x)
a  <- sum(L^3) / (6 * sum(L^2)^1.5)
alfa <- pnorm(z0 + (z0 + qnorm(c(0.025, 0.975))) /
                   (1 - a * (z0 + qnorm(c(0.025, 0.975)))))
quantile(rep_, alfa)          # entre 28,58 y 32,87
```

???
x son las 60 edades del subsidiado, con media 30,53. z0 = 0,023 y a = 0,0201 en R. Transición: cuánto aporta cada una.

## Las dos correcciones empujan hacia arriba

| Se corrige | Nivel inferior | Nivel superior |
|---|---:|---:|
| Nada (percentil) | 0,025 | 0,975 |
| Solo \(z_0\) | 0,028 | 0,978 |
| Solo \(a\) | 0,030 | 0,979 |
| Las dos (BCa) | 0,033 | 0,982 |

> El intervalo pasa de 28,47 a 32,73 a 28,58 a 32,87.

<small>Fuente: DANE, Estadísticas Vitales 2024. Media de la edad del padre, subsidiado; R, semilla 2027.</small>

???
Se corre hacia arriba cerca de una décima de año, la dirección que pedía la cola larga. Python: 0,031 y 0,981. Transición: que lo calculen ellos.

## Con z0 = 0,10 y a = 0, ¿qué niveles se leen? {.pregunta etiqueta="R2 · Calcule"}

::: respuesta
\(\Phi(2z_0+z_\alpha)\): \(\Phi(-1{,}76)=0{,}039\) y \(\Phi(2{,}16)=0{,}985\). Los dos suben.
:::

???
Tres minutos, con la tabla normal o con pnorm. Error típico: sumar z0 una sola vez. Transición: qué se gana con todo esto.

## BCa es de segundo orden; eso no lo hace ganar siempre {.idea}

Su error de cobertura baja más rápido al crecer n. Con n pequeño puede quedar lejos del 95 %.

???
Wasserman (2006), p. 36: percentil y básico son de primer orden; estudentizado y BCa, de segundo. La sección 7 lo muestra. Transición: volver a la mediana de la pregunta inicial.

# La mediana a saltos {seccion=sec6}

> ¿Qué intervalo se puede sacar de una distribución que se concentra en muy pocos valores?

## ¿Cómo se verá el histograma de 9999 medianas de consultas? {.pregunta etiqueta="R2 · Predecir"}

Son conteos enteros, con muchos repetidos, de 60 madres.

::: respuesta
Unas pocas barras. Casi siete de cada diez réplicas valen exactamente 6.
:::

???
No es un error del programa: la mediana solo puede saltar entre valores observados o promedios de dos. Transición: la distribución, sin simular.

## La mediana bootstrap se concentra en el 6 {.plena fuente="DANE, Estadísticas Vitales 2024. Muestra de 60 madres del régimen subsidiado; distribución exacta"}

![Distribución bootstrap exacta de la mediana](../recursos/cap03/fig-med.json){alto=430}

???
La mediana de 60 datos es el promedio del 30.º y el 31.º, y la probabilidad de cada pareja sale de la binomial. El programa está en la sección 6. Transición: los extremos.

## El percentil exacto va de 5,5 a 7

| Método, mediana de consultas | Intervalo |
|---|---:|
| Percentil bootstrap exacto | 5,5 a 7 |
| Estadísticos de orden (capítulo 1) | 5 a 7 |

- El de orden tiene cobertura 97,3 %
- Con muestras pequeñas el bootstrap describe mal una mediana; su percentil no resulta malo

<small>Fuente: Hesterberg (2014), p. 24.</small>

???
Acumuladas: 0,024 en 5 y 0,044 en 5,5; por eso el extremo inferior es 5,5. Lo que hacen las librerías con esta mediana es para la casa. Transición: explicarlo sin fórmulas.

## La coordinadora dice que el método «salió mal». Respóndale en tres frases {.pregunta etiqueta="R7 · Reto"}

Diga por qué hay saltos, qué intervalo informaría y a qué población se refiere.

::: respuesta
Las consultas son enteras y muchas madres tienen 5, 6 o 7. Al repetir el sorteo, la mediana vuelve a ser 6 unas siete de cada diez veces. En la tabla de 2024 es compatible con valores entre 5 y 7.
:::

???
Escribirlo en parejas y leer dos o tres. Transición: falta saber cuánto creerle a cualquiera de estos intervalos.

# Límites y cobertura real {seccion=sec7}

> De cada cien intervalos del 95 % construidos así, ¿cuántos contienen el valor buscado?

## La cobertura solo se mide donde la respuesta se conoce

::: flujo
1. **Población** — conocida, simulada
2. **Muestras** — muchas
3. **Intervalo** — uno por muestra
4. **Conteo** — cuántos contienen el valor
:::

> El bootstrap necesita condiciones de regularidad.

<small>Fuente: Wasserman (2006), p. 35.</small>

???
Un equipo presenta un intervalo de costos como «del 95 %»: la etiqueta la puso la fórmula. Transición: el programa.

## Dos mil muestras de 20 datos lognormales

```r Cobertura del percentil {resaltar=6-8}
set.seed(2027)
verdad <- exp(1.5^2 / 2)         # media de la lognormal(0, 1.5)
cubre <- replicate(2000, {
  x <- rlnorm(20, 0, 1.5)
  rep_ <- rowMeans(matrix(sample(x, 20 * 999, replace = TRUE), 999))
  ic <- quantile(rep_, c(0.025, 0.975))
  ic[1] <= verdad && verdad <= ic[2]
})
mean(cubre)
#> 0.766
```

???
Antes de mostrar la salida, pedir un número. El error de simulación es 0,009. Transición: la cifra.

## Se anunció 95 y se cumple cerca de 76 {.dato cifra="76 %"}

Intervalo percentil para la media, lognormal, \(n=20\).

???
Con la simulación grande del laboratorio (10 000 muestras, 1999 remuestras) da 75,4 %. Transición: que exploren el laboratorio.

## En la lognormal, ¿hacia qué lado falla? En la serie, ¿ayuda pasar de 100 a 500? {.pregunta etiqueta="R9 · Laboratorio"}

::: respuesta
Casi siempre queda entero por debajo del valor. En la serie, el percentil se estanca cerca de 74 %.
:::

???
Cinco a diez minutos con el laboratorio de la sección 7. Además aparecen el t bootstrap (cada réplica dividida por su error estándar) y, en la serie, el remuestreo por bloques de datos seguidos. Transición: las curvas.

## Con cola pesada, BCa y t bootstrap mejoran sin llegar a 95 {.plena fuente="Simulación del curso: media lognormal, 10 000 muestras por punto, 1999 remuestras, semilla 2027, SciPy 1.18.1"}

![Cobertura por tamaño de muestra, lognormal](../recursos/cap03/fig-cob-lognormal.json){alto=430}

???
La muestra no alcanzó a traer los valores enormes y las remuestras no los inventan. Con Pareto de forma 1,5 la varianza es infinita y no hay garantía de llegar a 95. Transición: la otra causa.

## Con datos dependientes, aumentar n casi no ayuda {.plena fuente="Simulación del curso: autorregresiva de orden 1 con coeficiente 0,5; error de simulación a lo sumo 0,005"}

![Cobertura por tamaño de muestra, serie dependiente](../recursos/cap03/fig-cob-ar1.json){alto=430}

???
Remuestrear de uno en uno rompe la relación entre días vecinos. Los bloques conservan parte; en R, tsboot con sim = "fixed" y longitud l. Mejoran sin alcanzar el 95. Transición: juntar los límites.

## El 95 % anunciado puede quedarse lejos

| Situación | Percentil | BCa | Otra referencia |
|---|---:|---:|---:|
| Media, normal, n = 10 | 0,901 | 0,898 | t: 0,949 |
| Media, lognormal, n = 20 | 0,754 | 0,800 | t bootstrap: 0,878 |
| Media, Pareto, n = 500 | 0,772 | 0,816 | t bootstrap: 0,839 |
| Media, serie, n = 500 | 0,743 | 0,743 | bloques: 0,919 |

<small>Fuente: simulación del curso; Hesterberg (2014), pp. 27 y 46.</small>

???
La primera fila sorprende: incluso con normales, con n = 10 el percentil es angosto. El bootstrap no resuelve la debilidad de una muestra pequeña. Transición: emparejar.

## Empareje cada síntoma con su causa. Sobra una {.pregunta etiqueta="R6 · Emparejar"}

| Síntoma | Causa |
|---|---|
| Falla casi siempre por debajo | 1. Datos enteros repetidos |
| Más días no mejoran la cobertura | 2. Faltaron remuestras |
| La mediana sale en pocas barras | 3. No llegó la cola larga |
| | 4. Se rompe la dependencia |

::: respuesta
Por debajo: 3. Más días: 4. Pocas barras: 1. Sobra la 2.
:::

???
El cuarto síntoma del material, el del máximo, es para la casa. Transición: cerrar con la pregunta del comienzo.

## La mediana de 6 es compatible con valores entre 5 y 7 {.cierre}

- La muestra hace de población: el bootstrap mide precisión, no agrega datos
- El percentil lee cuantiles; BCa los mueve con z0 y la aceleración
- Con 60 conteos la mediana salta: percentil exacto de 5,5 a 7
- El 95 % falla con n pequeño, cola pesada o dependencia
- Para la próxima clase: Taller 3

???
Volver a las respuestas escritas al comienzo. El capítulo 4 trata medidas pareadas: allí la unidad que se remuestrea es la pareja.
