---
modulo: ../../01_ENP_Escalas_rangos_y_supuestos.html
salida: ../01_ENP_Escalas_rangos_y_supuestos.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 90
---

<!--
  Capítulo 1 · Escalas, rangos y supuestos. Solo lo que el capítulo marca «en clase»:
  secciones 1 a 5, sin laboratorios, retos R7 ni la comparación de funciones.
  90 minutos de exposición de las 3 horas.

  El arco:
  · La pregunta: la hoja de cálculo promedia cualquier columna. ¿Qué se puede afirmar de verdad?
  · Lo que hace falta: la escala (1), lo que aún se supone (2), los rangos (3), contar éxitos (4)
    y contar signos (5).
  · La respuesta: lo que la escala y el diseño permiten, con tamaño, incertidumbre y población.
-->

## ¿Tiene sentido todo lo que se puede calcular con un número? {.gancho etiqueta="La pregunta de hoy"}

El sexo como 1 y 2, el dolor como 1, 2 y 3: el programa promedia y no protesta.

???
Pedir un ejemplo de promedio sin sentido y anotarlo en el tablero; el cierre vuelve a él. Transición: un caso donde el promedio decide quién está peor.

# Escalas de medida {seccion=sec1}

> ¿Qué cuentas sobreviven si alguien cambia los números sin cambiar lo que significan?

## Grupo A: tres dolores moderados. Grupo B: dos leves y uno intenso. ¿Quién está peor? {.pregunta etiqueta="Antes de calcular"}

Dos salas codifican leve, moderado e intenso como **1, 2, 3** y como **1, 2, 10**.

::: respuesta
Con medias, depende del código. Con medianas, A queda por encima con los dos.
:::

???
Datos ilustrativos. Que voten antes de revelar. Transición: se comprueba con seis líneas.

## Cambiar el código invierte las medias y deja las medianas

```r El mismo dolor, dos maneras de numerarlo {resaltar=4-5}
a <- c("moderado", "moderado", "moderado")
b <- c("leve", "leve", "intenso")

codigo1 <- c(leve = 1, moderado = 2, intenso = 3)
codigo2 <- c(leve = 1, moderado = 2, intenso = 10)
for (codigo in list(codigo1, codigo2)) {
  x <- codigo[a]; y <- codigo[b]
  cat(sprintf("medias: %.2f y %.2f   medianas: %g y %g\n",
              mean(x), mean(y), median(x), median(y)))
}
#> medias: 2.00 y 1.67   medianas: 2 y 1
#> medias: 2.00 y 4.00   medianas: 2 y 1
```

<small>Datos ilustrativos.</small>

???
Las medias se invierten. Con tres casos la mediana es el dato central y renumerar no lo mueve. Con tamaño par la mediana promedia los dos centrales y sí usa distancias. Transición: esto tiene nombre.

## Cada escala admite unas comparaciones y no otras {fuente="Conover (1999), pp. 73-75; las columnas del medio son la regla del curso"}

| Escala | Vale comparar | Resumen natural | Ejemplo |
|---|---|---|---|
| Nominal | Igual o distinto | Proporciones y moda | Departamento |
| Ordinal | Antes o después | Mediana y cuantiles | Dolor |
| Intervalo | Diferencias | Media y desviación | Año calendario |
| Razón | Cocientes | Coef. de variación | Minutos de espera |

> La escala no se ve en los números: se sabe por lo que se midió.

???
Cada escala admite también lo de las de arriba. No hay acuerdo universal sobre las cuatro (Conover, p. 75). Transición: clasifiquen ustedes.

## ¿Cuál es la escala más exigente que admite cada variable? {.pregunta etiqueta="R6 · Empareje"}

- Sexo registrado del recién nacido
- Puntaje Apgar al minuto
- Temperatura corporal en grados Celsius
- Número de consultas prenatales

::: respuesta
Nominal, ordinal, intervalo y razón, en ese orden.
:::

???
El Apgar suele generar discusión. Transición: es una decisión y hay que decirla.

## En este curso el Apgar es ordinal {fuente="AAP y ACOG (2015); DANE, variables APGAR1 y APGAR2"}

::: definicion Decisión del curso
Un 9 está mejor que un 7. Nada garantiza que pasar de 3 a 5 valga lo mismo que pasar de 7 a 9.
:::

Quien quiera **promediarlo** debe decir que está suponiendo esa igualdad.

???
El Apgar informa el estado del recién nacido. Transición: si no se promedia, ¿qué métodos sirven y qué exigen?

# Supuestos y población {seccion=sec2}

> Si no se supone normalidad, ¿qué se sigue suponiendo?

## No paramétrico: sin suponer una familia de pocos parámetros {fuente="Conover (1999), pp. 116 y 118; Wasserman (2006), p. 1"}

::: definicion
Sirve para datos nominales u ordinales, o para datos numéricos sin suponer que su distribución es de una familia como la normal.
:::

- Se siguen pidiendo otras cosas, como una muestra aleatoria.
- La idea: inferir suponiendo lo menos posible.

???
Advertir que una definición precisa es difícil. «Libre de distribución» se refiere al estadístico bajo la nula. Transición: qué pide cada prueba.

## Todas piden observaciones independientes {fuente="Conover (1999), pp. 124, 157-158, 353 y 272-276"}

| Prueba | ¿Normal? | Escala | Además |
|---|---|---|---|
| t, una muestra | Sí, o muestra grande | Intervalo | Interés en la media |
| Binomial | No | Nominal | Misma probabilidad |
| Signo | No | Ordinal | Una misma población |
| Rangos con signo (cap. 4) | No | Intervalo | Simetría |
| Mann-Whitney (cap. 5) | No | Ordinal | Igual forma, para medianas |

???
Las dos últimas filas son un adelanto. No pedir normalidad no garantiza ganar: con colas livianas la t suele tener igual o mayor potencia (capítulo 6). Transición: un caso.

## No paramétrico supone menos, no nada {.idea}

El diseño y la independencia siguen ahí.

???
Regla para todo el semestre. Transición: un caso donde se olvida.

## 300 calificaciones voluntarias de 80 pacientes. ¿Basta con la prueba del signo? {.pregunta etiqueta="R8 · Juzgue"}

La clínica pregunta por la mediana de «sus pacientes». Alguien dice que la prueba «no supone nada».

::: respuesta
No. Los voluntarios pueden no parecerse a los pacientes y las respuestas repetidas no son independientes.
:::

???
Salida posible: una respuesta por persona y conclusión limitada a quienes responden. Transición: a quién se generaliza.

## La conclusión vale para la población de la que salió el sorteo {fuente="Conover (1999), p. 70"}

::: tarjetas {columnas=3}
### Muestra sorteada
La población es la tabla de 2024 de la que se sorteó.

### Tabla completa
Describir no pide p-valor. Si se calcula, se supone que el año es una muestra.

### Causas
El registro, por sí solo, no permite hablar de ellas.
:::

???
Población objetivo frente a muestreada. Los datos del curso son el registro de 2024: 453 901 nacidos vivos. Esta declaración vale para todo el semestre.

# Rangos {seccion=sec3}

> Si cada dato se cambia por su puesto, ¿qué se conserva y qué se pierde?

## Alguien esperó 21 minutos y se anotó 210. ¿Qué cambia: la media, la mediana o su puesto? {.pregunta etiqueta="R2 · Predecir"}

Son siete personas que esperaron entre 12 y 21 minutos.

::: respuesta
La media pasa de 17 a 44 minutos. El puesto no cambia: sigue siendo el último.
:::

???
El laboratorio R9 del material deja mover el dato. Transición: ese puesto es el rango.

## El rango es el puesto, y los empates se promedian {fuente="Conover (1999), p. 272"}

Tiempos **3, 7, 7, 9, 12, 12, 12, 30**: los sietes reciben 2,5 y los doces, 6.

$$\sum_{i=1}^{n}R_i=\frac{n(n+1)}{2}$$

???
Hacerlo en el tablero: puestos 2 y 3 para los sietes; 5, 6 y 7 para los doces. La suma no cambia al promediar. Transición: en R.

## En R y en Python, los empates salen promediados

```r Rangos con empates {resaltar=4,7}
x <- c(9, 3, 12, 7, 30, 12, 7, 12)     # minutos de espera
cat("Ordenados:", sort(x), "\n")
#> Ordenados: 3 7 7 9 12 12 12 30
cat("Rangos:   ", rank(sort(x)), "\n")
#> Rangos:    1 2.5 2.5 4 6 6 6 8
cambian <- !identical(rank(x), rank(log(x)))
cat("¿Cambian al tomar logaritmos?", cambian, "\n")
#> ¿Cambian al tomar logaritmos? FALSE
```

<small>Datos ilustrativos.</small>

???
En Python es scipy.stats.rankdata. Transición: ahora a mano, ustedes.

## ¿Qué rangos tienen 5, 8, 8, 8, 11 y 40, y cuánto suman? {.pregunta etiqueta="R1 · Traza"}

Escriba los seis rangos antes de ver la respuesta.

::: respuesta
1, 3, 3, 3, 5 y 6. Suman 21, que es 6 · 7 / 2.
:::

???
Los tres ochos ocupan los puestos 2, 3 y 4. Transición: qué se ganó y qué se perdió.

## Los rangos guardan el orden y pierden la distancia

::: tarjetas {columnas=2}
### Se conserva
El orden y los empates. No cambian con logaritmo, raíz ni cambio de unidades.

### Se pierde
La distancia: esperar 30 o 300 minutos da el mismo rango al último.
:::

> Es una pérdida cuando la distancia es la pregunta.

???
Ejemplo de pérdida: el total de minutos que costó el turno. Preguntar qué transformación sí cambia los rangos: 1/x con valores positivos. Transición: antes de rangos, contemos.

# La prueba binomial {seccion=sec4}

> ¿Puede una diferencia de poco más de un punto ser a la vez segura y pequeña?

## Bajo la hipótesis nula, el número de éxitos es binomial {fuente="Conover (1999), pp. 124-125"}

$$P(S=k)=\binom{n}{k}p_0^{\,k}(1-p_0)^{n-k}$$

- Casos independientes, con la misma probabilidad de éxito
- p bilateral: el doble de la menor de las dos colas

???
El valor p₀ se fija antes de mirar. Con p₀ = 1/2 la distribución es simétrica y coincide con lo que imprimen R y SciPy; el capítulo 2 vuelve sobre esto. Transición: a mano.

## Ocho éxitos en diez intentos dan p = 0,109 {columnas=1:1}

- Cola de 8 o más: 45 + 10 + 1 = 56
- Secuencias posibles: 1024
- Dos colas: 112 / 1024 = **0,109**

|||

```r Ocho de diez
n <- 10; exitos <- 8
cola <- sum(choose(n, exitos:n)) / 2^n
2 * cola
#> [1] 0.109375
binom.test(exitos, n, p = 0.5)$p.value
#> [1] 0.109375
```

???
Datos ilustrativos. Transición: la misma función con 453 879 casos.

## En 2024, el 51,29 % de los nacidos fueron varones {fuente="DANE, Estadísticas Vitales 2024; sin los 22 casos indeterminados"}

```r Prueba binomial con intervalo {resaltar=5-7}
prueba <- binom.test(232784, 453879, p = 0.5)
cat(sprintf("Proporción: %.2f %%\n", 100 * prueba$estimate))
#> Proporción: 51.29 %
ic <- 100 * prueba$conf.int
cat(sprintf("IC 95 %%: %.2f a %.2f\n", ic[1], ic[2]))
#> IC 95 %: 51.14 a 51.43
cat(sprintf("p = %.2g\n", prueba$p.value))
#> p = 2e-67
```

???
El intervalo es el de Clopper-Pearson. Se trata el año como muestra, según la declaración de la sección 2; los partos múltiples (cerca del 2 %) rompen un poco la independencia. Transición: ¿cuánto es eso?

## puntos sobre 50 %: ese es el tamaño del efecto {.dato cifra="1,29" fuente="DANE, Estadísticas Vitales 2024"}

El p-valor de 2·10⁻⁶⁷ no agranda la diferencia.

???
El p-valor dice que un resultado así sería rarísimo si p fuera 1/2. Transición: cómo se redacta.

## ¿Cuál de las dos frases deja juzgar el tamaño de la diferencia? {.pregunta etiqueta="R4 · Compare"}

- A: «Muy distinta de 50 % (p < 0,001)»
- B: «51,29 % (IC 95 %: 51,14 a 51,43), 1,3 puntos sobre 50 %»

::: respuesta
La B, que da la cifra y su margen. «Muy» traduce un p-valor pequeño y el lector entiende «grande».
:::

???
Volver a la periodista y su editor. Transición: ¿y si los casos no son independientes?

## 40 pacientes califican 5 sesiones cada uno. ¿Sirve binom.test con 128 de 200? {.pregunta etiqueta="R3 · Audite a la IA"}

```r Lo que escribió la IA
exitos <- sum(mejoro)         # 128
sesiones <- length(mejoro)    # 200
prueba <- binom.test(exitos, sesiones, p = 0.5)
```

::: respuesta
No: dependencia ignorada. Las 200 sesiones vienen de 40 personas; habría que definir un resultado por paciente.
:::

???
El intervalo sale más estrecho y el p-valor más pequeño de lo que justifican 40 personas. Transición: la binomial también sirve para una mediana.

# La prueba del signo {seccion=sec5}

> ¿Se puede decir algo sobre la mediana usando solo quién quedó arriba y quién abajo?

## La prueba del signo es la binomial con probabilidad 1/2 {fuente="Conover (1999), pp. 157-159"}

$$S=\#\{x_i>m_0\}\sim\text{Bin}(n,\tfrac12),\qquad n=\#\{x_i\neq m_0\}$$

- Cada dato se anota como más, menos o empate frente a \(m_0\)
- Los empates se descartan y se informa cuántos fueron

???
Pide observaciones independientes, de una misma población, y la referencia fijada antes de mirar. Transición: a mano con doce casos.

## Doce madres contra 8 consultas: ¿qué n usa la binomial y cuánto vale p? {.pregunta etiqueta="R1 · Calcule"}

4, 5, 5, 6, 6, 7, 7, 8, 8, 5, 6, 10

::: respuesta
Un «más», nueve «menos» y dos empates: n = 10. p = 2 · 11/1024 = 0,0215.
:::

???
Datos ilustrativos. Transición: ahora 60 madres reales.

## La mayoría de las 60 madres quedó por debajo de ocho {.plena fuente="DANE, Estadísticas Vitales 2024; muestra de 60 madres, régimen subsidiado"}

![Consultas prenatales; la línea punteada marca 8 y en gris están los empates](../recursos/cap01/fig-consultas.json){alto=440}

???
La OMS recomienda un mínimo de ocho contactos; no se afirma que consulta y contacto sean lo mismo. Cada fila del registro es un nacido vivo. Transición: la prueba.

## 41 por debajo, 9 en 8 y 10 por encima: p = 0,000015

```r Prueba del signo y su efecto {resaltar=3}
# x: consultas de las 60 madres
arriba <- sum(x > 8); abajo <- sum(x < 8)
prueba <- binom.test(arriba, arriba + abajo)
cat(sprintf("p = %.2g\n", prueba$p.value))
#> p = 1.5e-05
ic <- 100 * prueba$conf.int
cat(sprintf("Sin empates, por encima: %.1f %% (IC 95 %%: %.1f a %.1f)\n",
            100 * prueba$estimate, ic[1], ic[2]))
#> Sin empates, por encima: 19.6 % (IC 95 %: 9.8 a 33.1)
```

???
El programa completo, con la creación de x, está en la sección 5. De 51 madres que no están en 8, solo 10 la superan. Transición: ¿es esto una prueba sobre la mediana?

## ¿Cuál es la mediana de estos 100 datos y qué ve la prueba del signo? {.pregunta etiqueta="Pregunta para la clase"}

Contra 8: 45 datos menores, 50 iguales y 5 mayores.

::: respuesta
La mediana es 8, pero los «menos» son nueve veces los «más». La prueba compara los dos lados.
:::

???
Para contrastar la mediana contando los empates está la prueba de cuantiles (Conover, pp. 136-137). Transición: la mediana también lleva intervalo.

## La mediana fue 6, con intervalo de 5 a 7 {fuente="Conover (1999), p. 143"}

- Se ordenan los 60 datos
- Extremos: los puestos 22 y 39, según Bin(60, 1/2)
- Cobertura de al menos **97,3 %**: con puestos enteros no sale 95 % justo

???
Los datos en esos puestos son 5 y 7. La cobertura es la probabilidad de que un intervalo así contenga la mediana de la población. Transición: armar la frase completa.

## La frase completa lleva efecto, incertidumbre y población

> La mediana de consultas en la muestra fue 6 (de 5 a 7, nivel 97,3 %). Por debajo de 8 quedó el 68 % de las madres, en 8 el 15 % y por encima el 17 % (prueba del signo, p = 0,000015).

Habla de las madres subsidiadas del registro de 2024, de donde salió el sorteo.

???
En la tabla completa la mediana es 6 y, sin empates, supera 8 el 14,6 %, dentro del intervalo 9,8 a 33,1. Transición: una última trampa.

## Si se agregan 20 madres con exactamente 8, ¿qué le pasa al p-valor? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Queda igual: los empates no entran en n ni en S. Sí cambian los porcentajes, que por eso se informan.
:::

???
Transición: el orden de trabajo.

## Primero lo que no depende de ver los datos {fuente="Capítulo 1, sección 5"}

::: flujo
1. **Pregunta** — y valor de referencia
2. **Supuestos** — escala e independencia
3. **Conteo** — más, menos y empates
4. **Cálculo** — p-valor e intervalo
5. **Conclusión** — y su población
:::

???
Es el ejercicio R5. Transición: volver a la pregunta del principio.

## Lo que se llevan hoy {.cierre}

- No todo lo que se calcula significa algo: manda la escala
- No paramétrico supone menos, no nada
- Los rangos guardan el orden y pierden la distancia
- Binomial para una proporción; signo para quién queda arriba y abajo
- Toda conclusión dice tamaño, incertidumbre y población

???
Volver al ejemplo anotado al principio y preguntar qué lo arreglaría. Trabajo independiente: laboratorios, retos R7, comparación de funciones, sección 6 sobre uso de IA, cuestionario y taller 1.
