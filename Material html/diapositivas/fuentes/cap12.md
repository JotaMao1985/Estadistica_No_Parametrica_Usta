---
modulo: ../../12_ENP_Asociacion_y_suavizado.html
salida: ../12_ENP_Asociacion_y_suavizado.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 235
---

<!--
  Capítulo 12 · Asociación y suavizado. Los 235 minutos que la portada marca «en clase»:
  secciones 1 (25 min), 2 (40), 3 (20), 4 (20), 5 (45), 6 (55) y 7 (30).
  El tiempo incluye trazas, programas, laboratorio y actividades del material.
  Fuera: lo marcado «Para la casa», el cuestionario y lo plegado en el material.

  El arco:
  · La pregunta: una unidad neonatal quiere saber cuánto pesa un recién nacido según sus
    semanas. ¿Qué parte de la curva es dato y qué parte es supuesto?
  · Lo que hace falta: medir el orden (1), compararlo con el azar (2), tratar empates (3),
    leer las cifras del registro (4), construir la curva (5), decidir cuánto suavizar (6)
    y ponerle incertidumbre (7).
  · La respuesta: donde hay muchos casos la curva la sostienen los datos; en las puntas
    pesa el método, y la banda no incluye su error.
-->

## La recta promete pesos que nadie ha visto. ¿Qué parte de la curva es dato? {.gancho etiqueta="La pregunta de hoy"}

2000 nacidos, sus semanas de gestación y su peso.

???
Contar la escena: una residente traza una recta y reporta una correlación; la jefa de enfermería mira los extremos. Pedir una respuesta en una línea y guardarla: el cierre vuelve. Transición: de dónde salen los datos.

## Los datos son de Estados Unidos, no de Colombia {.arriba fuente="NCHS, Natality public use file, 2024. DANE, EEVV 2024, variables PESO_NAC y T_GES"}

- Nacimientos de 2024, de un solo bebé y de madres residentes, entre 24 y 42 semanas
- Los microdatos del DANE dan peso y semanas solo por intervalos
- La muestra de registros se entrega por el aula y no se publica
- Se infiere al registro de 2024, no a otros países ni años

???
Decirlo una vez y sostenerlo. Para estudiar, primero solo y después con tutor; en el taller vale lo que diga el taller. Transición: primero, medir cuánto van juntas dos variables.

# Spearman: comparar puestos {seccion=sec1}

> Si en lugar de los gramos se usa su logaritmo, ¿debe cambiar la medida de la relación?

## Dos personas, los mismos cinco pares, dos números distintos {columnas=1:1}

- Uno calcula la correlación con los gramos
- Otro prefiere el logaritmo del peso
- Ninguno se equivocó al teclear

|||

- Ambos usaron una medida que mira distancias entre valores
- Hay otra que solo pregunta quién va primero, segundo y tercero

???
Preguntar qué medida usaron. La respuesta es Pearson. Transición: qué mide cada una.

## Cinco nacidos, a mano: la suma de d² es 4 {fuente="Datos ilustrativos"}

| Semanas | Peso (g) | Rango x | Rango y | d | d² |
|---:|---:|---:|---:|---:|---:|
| 30 | 1600 | 1 | 2 | −1 | 1 |
| 31 | 1450 | 2 | 1 | 1 | 1 |
| 37 | 3100 | 3 | 4 | −1 | 1 |
| 38 | 2950 | 4 | 3 | 1 | 1 |
| 40 | 3500 | 5 | 5 | 0 | 0 |

> Dos filas: por semanas y por peso. d es la diferencia de puestos; la suma de d² es 4.

???
Que dicten los rangos antes de mostrar la columna. Transición: ¿4 es mucho o poco?

## Filas iguales suman 0; filas al revés, 40 {.arriba fuente="Datos ilustrativos"}

- Filas iguales: la suma de d² es 0 y la medida debe valer 1
- Filas al revés: 16 + 4 + 0 + 4 + 16 = 40 y debe valer −1

> 1 − 2 × 4/40 = 0,80

???
Construir la escala con ellos antes de dar nombre. Transición: el nombre.

## Pearson mide rectas; Spearman, el orden {fuente="Kloke y McKean (2014), p. 109; Conover (1999), pp. 314-315"}

::: definicion [Coeficiente de Spearman]
La correlación de Pearson calculada sobre los **rangos** de cada variable, con rangos promedio si hay repetidos.
:::

Vale 1 cuando al subir una variable la otra sube siempre, aunque no en línea recta: una relación **monótona**.

???
Pearson vale 1 o −1 cuando los puntos están sobre una recta. Insistir en «monótona». Transición: el atajo.

## Sin repetidos hay un atajo con las diferencias de rangos {fuente="Conover (1999), p. 315"}

$$\rho_S=1-\frac{6\sum d_i^2}{n(n^2-1)}$$

\(d_i\): diferencia entre los dos rangos de cada individuo.

???
Con n = 5 es la misma cuenta: 6/120 = 2/40. No vale con repetidos. Transición: comparar con Pearson.

## Pearson da 0,981 y Spearman 0,80 {fuente="Datos ilustrativos"}

```r Con gramos y con su logaritmo
cor(semanas, peso)                              # 0.981
cor(semanas, peso, method = "spearman")         # 0.800
cor(semanas, log(peso))                         # 0.975
cor(semanas, log(peso), method = "spearman")    # 0.800
```

> Al pasar a logaritmo, Pearson cambia y Spearman no.

???
Pearson es alto porque los dos grupos, hacia 30 y 39 semanas, quedan muy separados; Spearman baja por dos parejas en desorden. Transición: la traza.

## Complete la traza de otros cinco nacidos {.pregunta etiqueta="R1 · Traza"}

Semanas 32, 34, 36, 39 y 41; pesos 1700, 2900, 3000, 2500 y 3600 g. ¿Cuánto suman los d²? ¿Cuánto vale Spearman?

::: respuesta
Rangos del peso: 1, 3, 4, 2, 5. Suma de d² = 6. Spearman = 1 − 36/120 = 0,70.
:::

???
Dos minutos en el cuaderno; es el R1 del material. Transición: un dato se corrige.

## El peso de 3500 g se corrige a 6000 g. ¿Qué pasa con las dos medidas? {.pregunta etiqueta="R2 · Predecir"}

Son los primeros cinco nacidos.

::: respuesta
Spearman queda igual y Pearson se mueve: el nacido más pesado sigue siendo el quinto y ningún rango cambia.
:::

???
Pedir voto antes de revelar. Transición: 0,80 suena alto; ¿lo es con cinco datos?

# Kendall: contar parejas {seccion=sec2}

> Si el peso no tuviera nada que ver con las semanas, ¿con qué frecuencia saldrían cinco pares tan ordenados?

## Con 10 parejas, ¿cuáles van al revés? {.pregunta etiqueta="R1 · Traza"}

Concordante: quien tiene más semanas también pesa más. Semanas 30, 31, 37, 38 y 40; pesos 1600, 1450, 3100, 2950 y 3500 g.

::: respuesta
Dos: 30 con 31 semanas y 37 con 38. Quedan \(N_c=8\), \(N_d=2\) y \(\tau=0{,}60\): 80 % concuerdan y 20 % no.
:::

???
Que las enumeren en parejas de estudiantes. Transición: verlo en una figura.

## Cada cruce de líneas es una pareja discordante {.plena fuente="Datos ilustrativos"}

![Puesto de cada bebé por semanas y por peso](../recursos/cap12/fig-puestos.json){alto=420}

???
Dos cruces, dos parejas discordantes. Transición: la fórmula.

## Kendall resta discordantes de concordantes y divide {fuente="Conover (1999), p. 319"}

$$\tau=\frac{N_c-N_d}{n(n-1)/2}$$

???
Sin repetidos. Se lee como resta de proporciones de parejas. Transición: ¿cuál de los dos coeficientes se informa?

## Por defecto, Spearman; Kendall para hablar de parejas

| | Spearman | Kendall |
|---|---|---|
| Qué hace | Compara puestos | Cuenta parejas |
| Se lee | Como una correlación | Resta de proporciones |
| Cuándo | Por defecto | Si quiere hablar de parejas, o el otro informe usa tau |

???
Es la elección del curso. Se escoge antes de mirar. Transición: tau menor que Spearman no quiere decir menos relación.

## Tau y Spearman no se comparan entre sí {.idea}

Miden cosas distintas: que aquí τ sea menor no significa que vea menos relación.

???
Es el error frecuente en informes. Transición: la pregunta del azar.

## Si son independientes, los 120 órdenes son igual de probables {fuente="Conover (1999), p. 314"}

::: flujo {.paso}
1. **Fijar** — las semanas en su orden
2. **Listar** — los 120 órdenes de los rangos del peso
3. **Calcular** — el coeficiente en cada uno
4. **Contar** — los tan lejanos de cero como el observado
:::

Vale si los pares son una muestra aleatoria y no hay repetidos.

???
Es el argumento de permutación del capítulo 2. La nula no depende de la forma de las variables, si son continuas. Transición: la distribución completa.

## En rosa, los 16 órdenes con |ρ| de 0,80 o más {.plena}

![Los 120 órdenes según su Spearman](../recursos/cap12/fig-nula.json){alto=420}

???
Leer la figura: no es una campana lisa. Preguntar qué proporción son los rosados. Transición: enumerarlos con código.

## Antes de usar la tabla: qué contrasta y qué supone {fuente="Conover (1999), pp. 314-321"}

| | |
|---|---|
| Hipótesis nula | Las dos variables son independientes |
| Alternativa | Los grandes van con los grandes, o con los pequeños |
| Escala | Ordinal, por lo menos |
| Supuestos | Pares de una muestra aleatoria; tabla exacta sin repetidos |
| Efecto | El propio coeficiente, con su intervalo |

???
Es la ficha de la sección 2. Recordar: un individuo no informa sobre otro. Transición: cómo se obtiene el p.

## El p exacto sale de enumerar {columnas=3:2}

```r Los 120 órdenes {resaltar=1-3}
P   <- permutar(1:5)
rho <- sapply(P, function(p) cor(1:5, p, method = "spearman"))
tau <- sapply(P, function(p) cor(1:5, p, method = "kendall"))
obs <- c(2, 1, 4, 3, 5)
```

|||

| Coeficiente | p exacto |
|---|---:|
| Spearman | 16/120 = 0,1333 |
| Kendall | 28/120 = 0,2333 |

???
`permutar` está definida en la sección 2 del material. Si preguntan por el 0,1041 de Python: `spearmanr` aproxima. Ninguno rechaza al 5 %; la prueba que se reporta se escoge antes de mirar. Transición: ¿qué dice SciPy?

## Ordene el p-valor exacto de Kendall con seis pares {.pregunta etiqueta="R5 · Secuencia"}

- A. Contar los órdenes con \(|\tau|\) igual o mayor que el observado
- B. Calcular tau con los datos observados
- C. Dividir por el número total de órdenes
- D. Dejar fijas las x y listar los órdenes de las y
- E. Calcular tau en cada orden

::: respuesta
B, D, E, A, C. Primero se necesita el valor contra el que se compara.
:::

???
Preguntar cuántos órdenes hay con seis pares: 720. Transición: ¿y si hay repetidos?

# Empates y relaciones ocultas {seccion=sec3}

> Cuando muchos datos comparten el mismo valor, ¿qué quiere decir que una pareja vaya en orden?

## Las semanas se anotan enteras y casi todo empata {columnas=1:1}

| Semanas | y |
|---:|---:|
| 39 | 5 |
| 39 | 4 |
| 39 | 3 |
| 39 | 2 |
| 40 | 1 |

|||

- Entre los cuatro de 39 semanas no hay quién tenga más
- No concuerdan ni discuerdan
- Con el de 40 semanas hay 4 parejas, todas discordantes

???
y es el rango del peso: el de 40 semanas es el más liviano. De 10 parejas, 6 empatan. Preguntar por cuánto dividir −4. Transición: dos respuestas.

## R y SciPy dividen por las parejas sin empate en cada variable {fuente="R, ayuda de cor"}

$$\tau_b=\frac{N_c-N_d}{\sqrt{(n_0-n_x)(n_0-n_y)}}$$

- \(n_0\): total de parejas; \(n_x, n_y\): las empatadas en cada variable
- R y SciPy reportan **tau-b**

???
Aquí −4/√40 = −0,632. El atajo de Spearman también falla: da −0,25 y Spearman es −0,707. Transición: las dos divisiones.

## Hay otra división, y da otro número {columnas=1:1 fuente="R, ayuda de cor; Conover (1999), p. 320"}

### tau-b
La resta se divide por la media geométrica de las parejas sin empate en x y sin empate en y.

|||

### Versión de Conover
\((N_c-N_d)/(N_c+N_d)\): deja fuera las empatadas en x y da media a cada lado a las empatadas en y.

???
Transición: con los números.

## El mismo dato es −0,63 o −1, según la versión

```r Cuatro empates en x
x <- c(39, 39, 39, 39, 40)
y <- c(5, 4, 3, 2, 1)
cor(x, y, method = "kendall")      # tau-b: -0.632
# concordantes 0, discordantes 4, empatados en x 6
(C - D) / (C + D)                  # versión de Conover: -1.000
```

> Antes de comparar dos informes hay que saber cuál usó cada uno.

???
Transición: ¿cuál informe entregaría?

## ¿Cuál de los dos informes entregaría? {.pregunta etiqueta="R4 · Comparación"}

**A.** «tau-b = −0,63; p exacto = 0,4. Cinco casos: no se descarta el azar».

**B.** «(C − D)/(C + D) = −1. Relación inversa perfecta entre semanas y peso».

::: respuesta
El A. El −1 sale de solo cuatro parejas útiles, todas con el mismo nacido.
:::

???
Los programas dan p cercano a 0,16 o 0,18; contando todos los repartos es 0,4. Transición: la cifra que importa.

## El p exacto es más del doble del aproximado {.dato cifra="p = 0,4" fuente="Datos ilustrativos, cinco pares"}

`cor.test` da 0,182 (Spearman) y 0,157 (Kendall).

???
Con cinco datos y tantos empates la aproximación no sirve: se enumera o se sortean permutaciones. Transición: ¿y un coeficiente en cero?

## Los tres coeficientes valen 0 y y queda determinada por x {.plena fuente="Datos ilustrativos; Conover (1999), p. 317"}

![Cinco puntos en forma de U](../recursos/cap12/fig-u.json){alto=420}

???
Preguntar antes: ¿qué darán Pearson, Spearman y Kendall? Buscan tendencia monótona. Primero se grafica, después se resume. Transición: edad de la madre.

## Con edad de la madre y peso, Spearman de 0,01. ¿Qué frase se sostiene? {.pregunta etiqueta="R2 · Predecir"}

- No se ve una tendencia monótona apreciable
- La edad y el peso son independientes
- La edad de la madre no influye sobre el peso
- La relación es débil en todas las edades

::: respuesta
La primera. Una relación que sube y luego baja puede dar un coeficiente cercano a cero.
:::

???
Ligar con la U. Transición: los 2000 nacidos de verdad.

# Semanas y peso al nacer {seccion=sec4}

> Con los mismos 2000 nacidos, ¿por qué una correlación vale 0,62, otra 0,47 y otra 0,36?

## El comité recibe tres cifras para la misma pregunta {.arriba}

::: tarjetas
### 0,62
Pearson: usa las distancias en gramos.
### 0,47
Spearman: usa el puesto de cada bebé.
### 0,36
Kendall (tau-b): compara bebés de dos en dos.
:::

???
Alguien propone quedarse con la mayor. Recoger argumentos antes de recalcular. Transición: quitar a los prematuros.

## Sin los 173 prematuros, ¿cuál de las tres cambia más? {.pregunta etiqueta="R2 · Predecir"}

Son menos del 9 % de los 2000.

::: respuesta
Pearson: cae de 0,62 a 0,35. Están lejos del resto en las dos variables y pesan mucho en una medida hecha con distancias.
:::

???
Voto a mano alzada antes de revelar. Transición: la tabla completa.

## A término, las tres bajan {fuente="NCHS 2024, muestra «entrena» de 2000 nacidos"}

| Grupo | n | Pearson | Spearman | Kendall |
|---|---:|---:|---:|---:|
| Todos | 2000 | 0,624 | 0,469 | 0,361 |
| 37 semanas o más | 1827 | 0,352 | 0,341 | 0,260 |

- Restringir las semanas estrecha el rango de x, y eso suele bajar una correlación
- No es que la relación desaparezca a término

???
Spearman cambia menos: de 0,47 a 0,34. Transición: por qué Kendall está en otra escala.

## Kendall está en otra escala: el 23 % de las parejas empata en semanas {columnas=1:1}

### Parejas sin empate
- 71 % concuerdan y 29 % no
- La resta da 0,41

|||

### tau-b
- Es menor: 0,36
- Su denominador cuenta también parejas empatadas en semanas

???
Volver a la definición de la sección 3. Transición: con qué precisión se sabe.

## El intervalo sale de remuestrear nacidos completos {columnas=3:2 fuente="Kloke y McKean (2014), p. 115"}

```r Bootstrap por casos {resaltar=4-5}
set.seed(2027)
B <- 999
sim <- replicate(B, {
  i <- sample(nrow(d), replace = TRUE)
  x <- d$semanas[i]; y <- d$peso[i]
  cor(x, y, method = "spearman")
})
quantile(sim, c(0.025, 0.975))
```

|||

| Coeficiente | IC 95 % |
|---|---|
| Pearson | 0,58 a 0,66 |
| Spearman | 0,43 a 0,51 |
| Kendall | 0,33 a 0,39 |

???
El programa del material calcula los tres a la vez. Cada nacido entra con sus semanas y su peso. Transición: redactar la frase.

## «El peso tiende a ser mayor con más semanas» {.dato cifra="0,47" fuente="NCHS 2024, muestra de 2000 nacidos"}

Entre los nacidos de 2024: Spearman 0,47; IC 95 %: 0,43 a 0,51.

???
Frase modelo del informe: dirección, coeficiente e intervalo. Transición: lo que esa frase no dice.

## Asociación no es causa {.idea}

Ningún coeficiente dice qué pasaría si se cambiaran las semanas de un embarazo.

???
Las semanas van con la salud de la madre, el motivo de un parto adelantado y el propio crecimiento. Transición: auditemos a un modelo.

## «p muy pequeño, muy significativo». ¿Qué le falta? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
k <- cor.test(d$semanas, d$peso,
              method = "spearman", exact = FALSE)
cat(sprintf("Resultado: p = %.1e, muy significativo\n", k$p.value))
```

::: respuesta
Resultado incompleto: falta cuánto van juntas y con qué precisión. Spearman 0,47; IC 95 %: 0,43 a 0,51.
:::

???
El programa corre; el problema está en lo que informa. Transición: un número no es una curva.

# Promedio local y recta local {seccion=sec5}

> Para decir cuánto pesa en promedio un nacido de 34 semanas, ¿a quiénes más se debe escuchar?

## Hay 19 nacidos de 34 semanas y uno solo de 24 {fuente="NCHS 2024, muestra de 2000 nacidos"}

- Promediar solo los de la semana pedida es frágil donde hay un caso
- Se puede pedir ayuda a las semanas vecinas, dando más voz a las cercanas
- El precio aparece en los extremos: los vecinos quedan de un solo lado

???
Preguntar qué harían con la semana 24. Transición: el promedio ponderado.

## Los tres vecinos de x0 = 1 promedian 4,333 {.arriba fuente="Datos ilustrativos"}

- Cinco datos: x = 1 a 5; y = 3, 4, 6, 9, 9
- Escuchar a x = 1, 2 y 3: (3 + 4 + 6)/3
- Siguiente paso: más voz al más cercano

???
Que lo calculen. Preguntar quién debería pesar más. Transición: los pesos.

## En x0 = 1, con h = 3, pesan tres datos {fuente="Datos ilustrativos; Epanechnikov"}

| x | y | d = x − 1 | w = 9(1 − u²) | w × y |
|---:|---:|---:|---:|---:|
| 1 | 3 | 0 | 9 | 27 |
| 2 | 4 | 1 | 8 | 32 |
| 3 | 6 | 2 | 5 | 30 |
| 4 | 9 | 3 | 0 | 0 |
| 5 | 9 | 4 | 0 | 0 |

> Promedio local: 89/22 = 4,045

???
u = (xi − x0)/3 y el peso es cero si |u| ≥ 1. El 0,75 se cancela. Transición: el dato vale 3.

## Nadaraya-Watson: un promedio con pesos de cercanía {fuente="Wasserman (2006), p. 71"}

$$\hat r(x_0)=\frac{\sum_i K\!\left(\frac{x_i-x_0}{h}\right)y_i}{\sum_i K\!\left(\frac{x_i-x_0}{h}\right)}$$

K es un kernel y h el ancho, los del capítulo 10. No se supone que la media sea una recta.

???
Es lo que acaban de hacer. No confundir r(x0) con la r de Pearson. Transición: el dato vale 3.

## El dato en x = 1 vale 3. ¿Por qué el promedio dice 4,05? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Todos los vecinos están a la derecha, donde y es mayor, y lo arrastran hacia arriba: el **sesgo de frontera** (Wasserman, 2006, p. 73).
:::

???
Es pariente del que se vio con las densidades. Transición: corregirlo con una recta.

## El promedio 4,045 corresponde a x = 1,818, no a x = 1 {.plena fuente="Datos ilustrativos"}

![Promedio local y recta local en el borde](../recursos/cap12/fig-vecinos.json){alto=400}

???
(9·1 + 8·2 + 5·3)/22 = 1,818. Una recta por los vecinos, con pendiente 1,445, baja hasta x = 1: 4,045 − 1,445 × 0,818 = 2,863. Transición: el nombre.

## La recta local ajusta una recta con los mismos pesos {fuente="Wasserman (2006), p. 76"}

$$\begin{gathered}S_k=\sum w_i d_i^{\,k},\qquad T_k=\sum w_i d_i^{\,k}y_i\\ \hat r(x_0)=\frac{S_2T_0-S_1T_1}{S_0S_2-S_1^2}\end{gathered}$$

Se lee solo su altura en \(x_0\), con \(d=x-x_0\).

???
Wasserman la recomienda como punto de partida. Las sumas dan la misma altura sin calcular la pendiente aparte. Transición: los números.

## De la tabla salen cinco sumas {fuente="Datos ilustrativos, x0 = 1"}

| Suma | Cuenta | Valor |
|---|---|---:|
| S0 | 9 + 8 + 5 | 22 |
| S1 | 8 + 2·5 | 18 |
| S2 | 8 + 4·5 | 28 |
| T0 | 27 + 32 + 30 | 89 |
| T1 | 1·32 + 2·30 | 92 |

???
Que las calculen antes de mostrar la columna de valores. Transición: a la fórmula.

## En el borde, la recta local da 2,863 y queda junto al dato {columnas=1:1}

- La recta sigue la pendiente
- \((28\cdot89-18\cdot92)/(22\cdot28-18^2)\)
- \(=836/292=2{,}863\)

|||

| En x0 | Promedio | Recta |
|---|---:|---:|
| 1 (borde) | 4,045 | 2,863 |
| 3 (centro) | 6,229 | 6,229 |

???
En el centro los pesos son simétricos, S1 = 0 y coinciden. Transición: en código.

## En código, la recta local es una regresión ponderada

```r Las dos estimaciones {resaltar=5}
epa <- function(u) ifelse(abs(u) < 1, 0.75 * (1 - u^2), 0)
local <- function(x0, h = 3) {
  w <- epa((x - x0) / h)
  c(promedio = weighted.mean(y, w),
    recta = unname(coef(lm(y ~ I(x - x0), weights = w))[1]))
}
```

???
En Python, np.polyfit recibe la raíz del peso. Transición: ahora el otro borde.

## Otro borde: calcule el promedio local en x0 = 5 {.pregunta etiqueta="R1 · Traza"}

x = 1 a 5; y = 10, 12, 15, 19, 20; h = 3; pesos 9(1 − u²).

::: respuesta
Pesos 0, 0, 5, 8 y 9. Promedio = 407/22 = 18,50, por debajo del dato, 20.
:::

???
Es la traza del material. Quien termine, que siga con la recta local. Transición: la recta en ese borde.

## En x0 = 5 la recta local queda más cerca del dato {.dato cifra="20,41" fuente="Datos ilustrativos"}

El promedio local daba 18,50 y el dato es 20: \(5960/292\).

???
S1 = −18, T1 = −302. Transición: emparejar.

## ¿Qué herramienta atiende cada necesidad? {.pregunta etiqueta="R6 · Emparejar"}

1. Tendencia monótona, como resta de proporciones de parejas
2. Tendencia monótona, como correlación de puestos
3. La media de y según x, con menos sesgo en los extremos
4. La media de y según x, como promedio de los vecinos

::: respuesta
1, Kendall. 2, Spearman. 3, recta local. 4, Nadaraya-Watson. Sobra Pearson.
:::

???
Preguntar por qué sobra Pearson. Transición: falta decidir h.

# Cuánto suavizar {seccion=sec6}

> Si dos programas dibujan curvas distintas sobre los mismos datos, ¿cuál de las dos está mal?

## A las 24 semanas, una función dice 660 g y otra 380 g {.arriba}

- Los datos son idénticos
- Las dos funciones hacen lo que dicen sus manuales
- Cambian las decisiones que cada una trae puestas y nadie escribió en el informe

???
Dejar la pregunta abierta; se responde al final de la sección. Transición: primero, escoger h.

## Un h chico copia el dato; uno enorme da la media general {fuente="Datos ilustrativos, x0 = 1"}

| h | Quién vota | Promedio local |
|---:|---|---:|
| 1 | solo x = 1 | 3,000 |
| 3 | x = 1, 2 y 3 | 4,045 |
| 1000 | todos, casi por igual | 6,200 |

???
Que predigan las dos puntas antes de mostrarlas. Transición: con los 2000 nacidos.

## Con el promedio local y h = 4, ¿hacia dónde se va el extremo izquierdo? {.pregunta etiqueta="R9 · Laboratorio"}

::: respuesta
Sube: los vecinos están todos a la derecha y pesan más; 973 g sobre el registro en la semana 24. La recta local, con ese h, nunca se aleja más de 260 g.
:::

???
Abrir el laboratorio R9 de la sección 6 del material: predecir, mover h y luego revelar. Transición: escoger h sin registro.

## Dejando uno fuera: se predice sin ver el dato {.arriba fuente="Datos ilustrativos, h = 3"}

- Sin x = 1: (32 + 30)/13 = 4,769 y el error es −1,769
- Atajo: residuo −1,045 dividido por 1 − 9/22
- Da lo mismo: −1,769

???
Que hagan la primera cuenta. Transición: la definición.

## Se repite con cada dato y se promedia {fuente="Wasserman (2006), pp. 69-70"}

::: definicion [Validación cruzada dejando uno fuera]
Se predice cada dato con un ajuste que no lo incluye y se promedian los errores al cuadrado.
:::

No hace falta reajustar n veces: cada residuo se divide por 1 menos el peso que el dato tiene en su propio ajuste.

???
Kernel normal y h en semanas. Transición: los resultados.

## Se calcula el error para cada h y cada estimador

```r Dejando uno fuera, sin reajustar n veces {resaltar=6-7}
for (x0 in unique(x)) {
  w <- dnorm(x, x0, h); X <- outer(x - x0, 0:grado, "^")
  A <- solve(crossprod(X, w * X))     # mínimos cuadrados ponderados
  i <- x == x0
  yhat[i] <- (A %*% crossprod(X, w * y))[1]
  L[i] <- A[1, 1] * dnorm(0, 0, h)    # peso de cada dato en su ajuste
}
sqrt(mean(((y - yhat) / (1 - L))^2))
```

???
grado = 0 es el promedio local y grado = 1 la recta. Transición: los resultados.

## La recta local casi no se mueve entre 0,5 y 3 semanas {fuente="Raíz del error cuadrático medio, en gramos; 2000 nacidos"}

| h (semanas) | Promedio local | Recta local |
|---|---:|---:|
| 0,5 | 424,3 | 423,8 |
| 0,75 | 426,3 | 423,3 |
| 1 | 430,5 | 423,2 |
| 1,25 | 436,6 | 423,1 |
| 1,5 | 444,0 | 423,1 |
| 2 | 459,8 | 423,4 |
| 3 | 486,3 | 424,1 |

???
El promedio prefiere el ancho más pequeño y empeora deprisa. La recta cambia 1 g sobre 423. Transición: ¿por qué?

## 1827 de los 2000 nacidos tienen 37 semanas o más {fuente="NCHS 2024, muestra de 2000 nacidos"}

- De la 37 a la 41, las rectas con h entre 0,5 y 3 difieren en menos de 65 g
- El error lo domina la variación entre bebés de la misma semana

> La validación cruzada no decide la forma de la curva donde hay pocos datos.

???
Es la frase central de la sección. Transición: LOESS.

## Por defecto, la recta local {.idea}

El ancho, por validación cruzada y mirando las puntas. En el informe: estimador, ancho y programa.

???
El promedio local sirve para entender la idea, pero se desvía en los extremos. Transición: fijar cuántos vecinos.

## LOESS fija el ancho como una fracción de vecinos {fuente="R, ayuda de loess y lowess; statsmodels, lowess"}

| De fábrica | `loess` | `lowess` |
|---|---|---|
| Polinomio | parábola (grado 2) | recta |
| Fracción | 0,75 | 2/3 |
| Iteraciones robustas | ninguna | 3 |

???
Con 0,6 y cinco datos, cada punto escucha a sus 3 más cercanos. Las rarezas de cada programa están plegadas en el material. Transición: predecir.

## ¿Cuál quedará más lejos del registro en la semana 24? {.pregunta etiqueta="R2 · Predecir"}

Registro: 714 g. Recta local (h = 1,25), `loess` y `lowess`.

::: respuesta
`lowess`: 378 g, 336 g por debajo. `loess` da 663 g y la recta local 729 g.
:::

???
Voto antes de revelar. Transición: la figura.

## Las tres curvas se separan en la cola de prematuros {.plena fuente="NCHS 2024. Registro: casillas con 100 casos o más"}

![Tres curvas y la media del registro](../recursos/cap12/fig-curvas.json){alto=430}

???
Antes de la semana 30 y en la 42 la media del registro solo incluye madres que no fumaron. Transición: la explicación.

## Todo sale del grado: recta 378 g, parábola 663 g {fuente="NCHS 2024, semana 24"}

| Curva | Grado | Fracción | Robustas | g |
|---|---|---|---:|---:|
| `lowess` de fábrica | recta | 2/3 | 3 | 378 |
| sin robustez | recta | 2/3 | 0 | 378 |
| con parábola | parábola | 2/3 | 0 | 663 |
| `loess` de fábrica | parábola | 0,75 | 0 | 663 |

???
Con 2/3 o 0,75 el vecino más lejano está en la semana 39. Una sola recta no sigue una curva que se dobla. Los dos tercios son un ancho muy grande: no contradice la elección de la recta local. Transición: qué escribir.

## Lo que se escribe junto a la curva {.arriba}

::: tarjetas
### El método
Recta local o `loess`, con su grado y su ancho o fracción.
### Los valores de fábrica
Robustez e interpolación: cambian la curva.
### Los casos
Cuántos sostienen cada tramo, sobre todo en las puntas.
:::

???
Responde la pregunta del divisor: ninguna curva está mal por ser distinta; falta decir cómo se hizo. Transición: auditar una extrapolación.

## ¿Qué está mal en «peso esperado a las 20 semanas: 238 g»? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
s <- 20
w <- dnorm(d$semanas, s, 1.25)
m <- lm(peso ~ I(semanas - s), data = d, weights = w)
cat("Peso esperado:", round(coef(m)[1]), "g\n")
```

::: respuesta
Interpretación indebida: a las 20 semanas no hay ningún dato. El número solo prolonga la recta de las semanas vecinas.
:::

???
Los datos van de la 24 a la 42. La lista de errores no tiene «extrapolación»: se escoge el más cercano. Transición: la incertidumbre.

# Incertidumbre y límites {seccion=sec7}

> Una banda estrecha, ¿quiere decir que la curva está cerca de la verdad?

## La banda responde una pregunta y no las otras {.arriba}

| Pregunta | ¿La responde? |
|---|---|
| ¿Cuánto cambiaría la curva con otra muestra? | Sí |
| ¿Cuánto se equivoca el método? | No |
| ¿Cuánto pesará un bebé concreto? | No: es de la media |
| ¿Está toda la curva dentro a la vez? | No: es punto por punto |

???
En la semana 39 la banda mide unos 40 g; el error al predecir un nacido es de unos 423 g. Transición: cómo se calcula.

## La banda remuestrea nacidos completos {columnas=3:2}

```r Recta local con h = 1,25 {resaltar=3-4}
set.seed(2027)
B <- 2000
sim <- replicate(B, { i <- sample(nrow(d), replace = TRUE)
  recta(d$semanas[i], d$peso[i]) })
ic <- apply(sim, 1, quantile, c(0.025, 0.975))
```

|||

| Semana | IC 95 % (g) |
|---:|---|
| 24 | 256 a 886 |
| 32 | 1793 a 1969 |
| 39 | 3366 a 3406 |

???
h fijo en 1,25, uno de los dos con menor error. Los extremos difieren entre R y Python por el sorteo, sobre todo donde hay pocos datos. Transición: la figura.

## En la semana 24 el intervalo va de unos 250 a 880 g {fuente="NCHS 2024, muestra de 2000 nacidos"}

- Hay un solo nacido de 24 semanas
- Cuando no sale en una remuestra, la recta se prolonga desde las semanas vecinas
- La banda es punto por punto, semana por semana

???
En la muestra hay 7 nacidos antes de la semana 28. Transición: la figura completa.

## En tres semanas el registro queda fuera de la banda {.plena fuente="NCHS 2024. 10 000 remuestras, h = 1,25"}

![Recta local, banda del 95 % y media del registro](../recursos/cap12/fig-banda.json){alto=430}

???
En la figura casi no se nota: son las semanas 34, 35 y 39. En la 24 hay un solo nacido: la franja va de unos 250 a 880 g. Transición: las cifras.

## Las semanas 34, 35 y 39 quedan fuera. ¿Es la misma razón? {.pregunta etiqueta="Pregunta para la clase" fuente="NCHS 2024"}

| Semana | Registro (g) | Banda (g) |
|---:|---:|---|
| 34 | 2321 | 2160 a 2296 |
| 35 | 2587 | 2430 a 2557 |
| 39 | 3415 | 3365 a 3406 |

::: respuesta
No. En la 39 pesa el error sistemático; en la 34 y la 35 fue esta muestra la que salió baja.
:::

???
Preguntar cómo se podría separar una cosa de la otra: aplicar la misma recta a todo el registro. Transición: esa cuenta.

## La recta aplicada a todo el registro separa las dos razones {fuente="NCHS 2024"}

- **Semana 39:** la recta da 3392 g y la media es 3415 g: error del método
- **Semanas 34 y 35:** da casi la media; la muestra salió baja (en la 34, 2161 g en promedio)
- Una banda del 95 % a veces falla

???
La banda describe cuánto cambiaría la curva con otra muestra. Transición: lo que no describe.

## La banda no incluye el error del suavizado {.idea}

Rodea a la curva promedio que produce el método, no necesariamente a la verdadera. Y es punto por punto.

???
Wasserman (2006), p. 89. No promete contener la curva entera. Transición: más datos.

## Con diez veces más nacidos y el mismo h, ¿qué pasa? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
La banda se angosta y el sesgo sigue: depende del ancho y de la curvatura, que no cambiaron.
:::

???
Ligar con la semana 39. Transición: dónde no usar la curva.

## Fuera de 24 a 42 no hay nada que promediar {fuente="Guía de NCHS 2024, p. 65; R, ayuda de predict.loess"}

- En la muestra hay 7 nacidos antes de la semana 28 y 18 antes de la 32
- `predict` de una loess devuelve NA fuera del rango observado
- Otras funciones entregan un número sin avisar

> Junto a la curva van siempre los casos.

???
Las semanas son la estimación obstétrica al momento del parto. Transición: dos sentidos de una palabra.

## «No paramétrico» tiene dos sentidos {columnas=1:1}

### Contrastar
Sin suponer la forma de la distribución: Spearman y Kendall.

|||

### Estimar
Una función sin suponer su forma: recta local y LOESS.

???
Ninguno está libre de supuestos: aquí, que la media cambia suavemente y que los casos son intercambiables. Transición: cerrar.

## Donde hay casos manda el dato; en las puntas, también el método {.cierre}

- Spearman y Kendall miden tendencia monótona: un cero no prueba independencia
- Con muestras pequeñas se enumera; con empates, se declara la versión
- La recta local reduce el sesgo de frontera; los valores de fábrica se escriben
- Una banda bootstrap no corrige el sesgo ni autoriza a extrapolar
- Para la próxima clase: Taller 12

???
Volver a las respuestas del comienzo. El capítulo 13 suaviza con varias variables y describe algo más que la media.
