---
modulo: ../../02_ENP_Permutacion_y_tablas.html
salida: ../02_ENP_Permutacion_y_tablas.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 120
---

<!--
  Capítulo 2 · Permutación y tablas. 120 minutos, con el reparto de la portada del capítulo:
  sección 1 (30), 2 (15), 3 con laboratorio (15), 4 (25), 5 (25) y una auditoría de la 6 (10).
  Fuera: trazas R1, retos R7 y R8, lo plegado (de dónde sale el uno, las dos estimaciones de la
  razón de momios), las dos reglas del bilateral, programa de la sección 3, resto de la 6 y
  cuestionario.

  El arco:
  · La pregunta: ocho personas, 6 minutos de diferencia. ¿Alcanza para decir algo?
  · Lo que hace falta: barajar etiquetas (1), sortear repartos cuando son demasiados (2), saber
    cuándo no se puede barajar (3), tablas 2×2 (4 y 5) y no mirar hasta que salga (6).
  · La respuesta: 4 de 70 repartos, p = 0,057. La evidencia es débil y la magnitud, incierta.
-->

## Ocho personas, dos formularios, 6 minutos de diferencia. ¿Alcanza para decir algo? {.gancho etiqueta="La pregunta de hoy"}

Cuatro usan el formulario nuevo y cuatro el actual. No hay razón para suponer que los minutos sean normales.

???
Datos ilustrativos. Pedir una respuesta escrita: «sí», «no» o «depende de qué». Guardarlas para el cierre. Transición: primero, los ocho tiempos.

# Etiquetas intercambiables {seccion=sec1}

> ¿Qué autoriza a cambiar de grupo a una persona después de haberla medido?

## Empiece con cuatro personas: si el formulario no hace nada, ¿qué pudo salir?

| Grupo A | Grupo B | A − B |
|---|---|---:|
| **12, 14** (observado) | 17, 25 | **−8** |
| 12, 17 | 14, 25 | −5 |
| 12, 25 | 14, 17 | 3 |
| 14, 17 | 12, 25 | −3 |
| 14, 25 | 12, 17 | 5 |
| 17, 25 | 12, 14 | 8 |

> Dos de seis repartos quedan a 8 o más de cero: p = 2/6 = 0,33.

<small>Fuente: datos ilustrativos del capítulo, sección 1.</small>

???
Antes de mostrar la última línea, preguntar cuántos quedan tan lejos de cero como el observado. Con la nula, cada persona habría tardado lo mismo con cualquier formulario; solo cambia quién lleva la etiqueta. Transición: ahora las ocho.

## Los cuatro del formulario nuevo tardaron menos en promedio

| Formulario | Minutos | Media |
|---|---|---:|
| Nuevo (A) | 12, 14, 15, 18 | 14,75 |
| Actual (B) | 17, 19, 22, 25 | 20,75 |

La diferencia observada es A − B = −6 minutos.

<small>Fuente: datos ilustrativos del capítulo, sección 1.</small>

???
Las mismas preguntas con ocho personas: ¿cuántos repartos hay y cuántos quedan a 6 o más de cero? Transición: la idea, con su nombre.

## Si la nula es cierta, la etiqueta no informa nada del tiempo

::: definicion Intercambiables
Observaciones cuya distribución conjunta no cambia al permutarlas. Lo cumplen, por ejemplo, las independientes con la misma distribución.
:::

- Hipótesis nula: los dos grupos vienen de la **misma distribución**
- Entonces cada manera de elegir cuatro tiempos para A es igual de probable
- En un experimento, el sorteo es lo que respalda la idea

<small>Fuente: Chung y Romano (2013), sec. 1; Conover (1999), p. 409.</small>

???
Mezclar ocho papelitos en una bolsa y sacar cuatro: no se inventan tiempos, solo cambia quién lleva cuál etiqueta. Transición: ¿de cuántas maneras puede salir?

## El p-valor es la fracción de repartos tan extremos como el observado

$$p=\frac{\#\{\text{repartos con }|T^*|\ge|t_{obs}|\}}{\dbinom{N}{m}}$$

- \(T\): el estadístico, aquí la diferencia de medias
- \(m\): tamaño del primer grupo; \(N\): total; \(T^*\): un reparto mezclado
- La diferencia de medias usa distancias: pide escala al menos de intervalo

???
Es la misma cuenta del caso de cuatro personas, escrita en general. Decir en voz alta la regla: se cuenta con |T*| ≥ |t|, en toda la clase. La otra regla bilateral queda como trabajo independiente. Para escalas ordinales se permutan rangos, capítulo 5. Transición: antes de contar, predigan.

## Con dos grupos de cuatro, ¿cuál es el menor p-valor que se podría obtener? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Hay \(\binom{8}{4}=70\) repartos. El más extremo y su espejo, con las etiquetas cambiadas: \(2/70=0{,}029\).
:::

???
Dejar un minuto. Error típico: responder 1/70. Abrir después el laboratorio R9 de la sección 1 y repartir unas cuantas veces. Transición: ahora los 70 de una vez.

## Solo 4 de los 70 repartos quedan tan lejos de cero como el observado {.plena fuente="Datos ilustrativos del capítulo, sección 1"}

![Distribución nula de la diferencia de medias](../recursos/cap02/fig-nula.json){alto=440}

???
Señalar las dos colas: el observado está en la izquierda, y a la derecha está lo mismo con signo contrario. Transición: así se calcula.

## La enumeración cabe en cuatro líneas

```r Los 70 repartos {resaltar=4}
z   <- c(12, 14, 15, 18, 17, 19, 22, 25)
obs <- mean(z[1:4]) - mean(z[5:8])
# todos los repartos
nula <- combn(8, 4, function(i) mean(z[i]) - mean(z[-i]))
extremos <- sum(abs(nula) >= abs(obs) - 1e-9)
cat(extremos, "de", length(nula), "\n")
#> 4 de 70
```

???
El 1e-9 protege de errores de redondeo al comparar decimales. En Python es itertools.combinations o scipy.stats.permutation_test (sección 1). Transición: ¿y cuánto es 4 de 70?

## Cuatro repartos de setenta: la evidencia es débil {.dato cifra="0,057"}

\(p = 4/70\), bilateral con la regla \(|T^*|\ge|t|\).

???
Preguntar si «no es significativo» quiere decir «no hay diferencia». No: falta el tamaño y su incertidumbre. Transición: el efecto con su intervalo.

## La permutación y el intervalo de Welch no tienen por qué coincidir {columnas=1:1}

### Permutación
- p = 0,057, un poco por encima de 0,05
- No supone normalidad

|||

### Intervalo de Welch
- El nuevo tarda entre 0,6 y 11,4 minutos menos
- Supone normalidad, que con ocho datos no se puede revisar

???
Cómo se redacta: «en esta prueba, el formulario nuevo tardó 6 minutos menos; la evidencia es débil y la magnitud, muy incierta». El intervalo de Welch es la prueba t sin suponer varianzas iguales. Transición: ¿cuándo era legítimo mezclar?

## ¿En cuál estudio se justifica mezclar las etiquetas? {.pregunta etiqueta="R2 · Predecir"}

1. Estudiantes sorteados a uno de los dos formularios
2. Los mismos estudiantes medidos con ambos formularios
3. Muchas visitas hechas por unos pocos estudiantes
4. Parejas de gemelos separados, uno en cada formulario

::: respuesta
La 1. Si el formulario no influye, el sorteo pudo haber asignado cualquier otro reparto. En las demás hay medidas ligadas entre sí.
:::

???
Pedir voto a mano alzada antes de revelar. La 3 vuelve en la auditoría de la sección 6. Transición: con ocho datos se enumera; ¿y con 120?

# Permutación por Montecarlo {seccion=sec2}

> Si no se pueden mirar todos los repartos, ¿qué p-valor se informa con unos cuantos miles?

## Con 999 repartos ninguno llegó a la diferencia observada. ¿Se informa p = 0? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
No. Los repartos que no se miraron siguen ahí. Se informa \((0+1)/(999+1)=0{,}001\).
:::

???
Con 60 casos por grupo los repartos posibles son un número de 35 cifras. Transición: la fórmula.

## Se cuenta el observado como un reparto más

Sortee solo 9 de los 70 y que ninguno llegue: con el observado quedan **1 de 10**.

$$p=\frac{b+1}{M+1}$$

- \(M\): repartos sorteados; \(b\): los al menos tan extremos como el observado
- Enumerando todos, el p-valor nunca es cero
- Este p-valor es válido: no rechaza de más si la nula es cierta

<small>Fuente: Phipson y Smyth (2010), secs. 1, 5 y 6.1.</small>

???
Válido no quiere decir igual al de enumerar todo. La derivación y los casos con y sin repetición quedan para estudiar, en el desplegable de la sección 2. Transición: datos reales.

## Sortear repartos cambia el p-valor un poco, y eso se puede medir

- Se sortean \(M\) de los repartos posibles, no todos
- El p-valor es la proporción estimada con \(M\) ensayos
- Su error de simulación es \(\sqrt{p(1-p)/M}\)
- Se fijan antes la semilla y \(M\)

???
Con 9999 repartos el error es cercano a 0,004. No se cambia la semilla hasta que salga lo que conviene. Transición: datos reales.

## La edad del padre, según el régimen de la madre

```r 60 casos por régimen, 9999 repartos {resaltar=4-6}
# z: las 120 edades; las 60 primeras, contributivo
obs <- mean(z[1:60]) - mean(z[61:120])
set.seed(2027); M <- 9999
sim <- replicate(M, { i <- sample(120, 60)
                      mean(z[i]) - mean(z[-i]) })
b <- sum(abs(sim) >= abs(obs) - 1e-9)
cat(obs, (b + 1) / (M + 1))
#> 1.833333 0.2231
```

<small>Fuente: DANE, Estadísticas Vitales 2024. Muestra aleatoria de 60 edades por régimen.</small>

???
Medias: 32,37 en el contributivo y 30,53 en el subsidiado. El código completo, con la carga de los datos, está en la sección 2. Transición: el resultado.

## Una diferencia de 1,8 años no es rara si el régimen no dice nada de la edad {.dato cifra="p = 0,22"}

\((2230+1)/10000\), con semilla 2027. Python, con otro generador, da 0,225.

???
El error de simulación es cercano a 0,004: se informa 0,22. Transición: cómo se escribe.

## Más repartos afinan el p-valor, no los datos {columnas=1:1}

### Error de simulación
$$\sqrt{p(1-p)/M}$$
- Cercano a 0,004 con 9999 repartos
- Baja al aumentar \(M\)

|||

### Error de muestreo
- IC 95 % de Welch: −1,1 a 4,8 años
- Solo baja con más casos

> Se informa efecto, intervalo, M, semilla y p.

???
Frase modelo: «la edad media del padre fue 1,8 años mayor en el régimen contributivo (IC 95 % de Welch: −1,1 a 4,8); permutación con 9999 repartos, semilla 2027, p = 0,22». No rechazar no demuestra igualdad. Transición: hasta aquí barajar era legítimo. ¿Siempre lo es?

# Qué supone y cuándo falla {seccion=sec3}

> ¿Sirve la permutación para comparar medias si un grupo es mucho más disperso que el otro?

## Exacta si las distribuciones son iguales, no solo las medias {columnas=1:1}

### Lo que la permutación contrasta con exactitud
Las dos distribuciones son la misma.

|||

### Lo que suele querer preguntarse
Las medias son iguales. Es una hipótesis **más amplia**.

???
Con varianzas y tamaños distintos, la probabilidad de rechazar puede quedar muy por encima del nivel fijado (Chung y Romano, 2013, sec. 1). El caso: 10 usuarios de un piloto muy irregular contra 40 parejos. Transición: predigan.

## Antes de permutar, tres condiciones

- Observaciones intercambiables bajo la hipótesis nula
- Sin medidas repetidas ni ligadas entre grupos
- Para hablar de medias: igual dispersión, o estadístico estandarizado y muestras grandes

<small>Fuente: Chung y Romano (2013), sec. 1.</small>

???
Son los supuestos de la ficha de la sección 3. La tercera es la que falla en el caso del piloto. Transición: por qué falla, con dos cuentas.

## Al barajar, la dispersión de un grupo se mezcla con la del otro

A: 10 casos, desviación 4. B: 40 casos, desviación 1. Medias iguales.

| La diferencia de medias se mueve | Cuenta | Desviación |
|---|---|---:|
| En la realidad | \(\sqrt{16/10+1/40}\) | **1,27** |
| Al barajar (varianza mezclada: 4) | \(\sqrt{4/10+4/40}\) | **0,71** |

> La prueba cree que las diferencias se mueven casi la mitad: rechaza de más.

<small>Fuente: datos ilustrativos del capítulo, sección 3.</small>

???
La varianza mezclada es (10·16 + 40·1)/50 = 4. Pedir que hagan las dos cuentas con 40 en A y 10 en B antes del laboratorio: salen invertidas. Transición: predigan.

## Medias iguales y A cuatro veces más disperso. ¿Con qué tamaños rechaza de más? {.pregunta etiqueta="R9 · Laboratorio"}

- A tiene 10 casos y B, 40
- Los dos tienen 25 casos
- A tiene 40 casos y B, 10

::: respuesta
Cuando el grupo pequeño es el más disperso: 10 y 40. Con 40 y 10 casi nunca rechaza, y con 25 y 25 queda cerca de lo justo.
:::

???
Hacerlo en vivo en el laboratorio de la sección 3: dejar la razón en 4 y mover los tamaños. Transición: las cifras.

## El nivel era 0,05 y la diferencia de medias llega a 0,29 {.plena fuente="Simulación del capítulo: 20 000 experimentos normales por punto, 999 permutaciones, semilla 2027"}

![Proporción de rechazos cuando las medias son iguales](../recursos/cap02/fig-rechazos.json){alto=430}

???
La línea punteada es el nivel. Con 40 y 10 la prueba sin estandarizar pierde potencia: le cuesta detectar diferencias que sí existen. Transición: la salida.

## Dividir por el error estándar devuelve la validez aproximada

$$T=\frac{\bar x-\bar y}{\sqrt{s_x^2/m+s_y^2/n}}$$

- Sigue siendo exacta si las distribuciones son iguales
- Si solo lo son las medias, el error se acerca al 5 % en muestras grandes
- En muestras pequeñas no hay garantía

<small>Fuente: Chung y Romano (2013), sec. 1.</small>

???
En la figura queda entre 0,04 y 0,06. El programa de la simulación es trabajo independiente. Transición: ¿y si los datos no son minutos sino conteos?

# Tablas 2×2: Fisher {seccion=sec4}

> Con 50 nacimientos en cuatro casillas, ¿qué repartos pudieron haber ocurrido?

## Dos cesáreas más en el contributivo, en 25 nacimientos por régimen

| Régimen | Cesárea | Espontáneo | Total |
|---|---:|---:|---:|
| Contributivo | 16 | 9 | 25 |
| Subsidiado | 14 | 11 | 25 |
| Total | 30 | 20 | 50 |

<small>Fuente: DANE, Estadísticas Vitales 2024. Muestra sorteada de los registros.</small>

???
El titular pedido es «hay más cesáreas en el contributivo». En la muestra es cierto. La pregunta es por los demás nacimientos. Transición: se barajan las etiquetas de régimen.

## Con ocho nacimientos se cuentan los 70 repartos

| Cesáreas en el contributivo | 0 | 1 | 2 | **3** (observado) | 4 |
|---|---:|---:|---:|---:|---:|
| Repartos de 70 | 1 | 16 | 36 | **16** | 1 |

- 4 nacimientos por régimen, 4 cesáreas; observado: 3 y 1
- Tan raras como la observada o más: (1 + 16 + 16 + 1)/70 = **0,49**

<small>Fuente: datos ilustrativos del capítulo, sección 4.</small>

???
Escoger 4 de 8 para llamarlos contributivo: 70, como en la sección 1. Para 3 cesáreas: 4 maneras de tomar 3 de las 4, por 4 de tomar 1 espontáneo. Transición: con 50 la cuenta es la misma y la fórmula la resume.

## Con los totales fijos, la primera casilla sube en uno. ¿Qué pasa con las otras tres? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Las dos vecinas bajan en uno y la opuesta sube en uno. Por eso basta una casilla para saber la tabla entera.
:::

???
Hacerlo sobre la tabla de los 50 en el tablero: 17, 8, 13, 12. Transición: esa casilla tiene distribución conocida.

## Esa casilla sigue una distribución hipergeométrica

$$P(X=x)=\frac{\dbinom{30}{x}\dbinom{20}{25-x}}{\dbinom{50}{25}}$$

- \(X\): cesáreas del contributivo
- Se barajan las etiquetas de régimen; los totales no cambian
- Bilateral del programa: suma las tablas tan poco probables como la observada o menos

<small>Fuente: Conover (1999), p. 188; ayuda de fisher.test (R 4.6.2).</small>

???
En el muestreo se fijaron las filas; el total de 30 cesáreas salió al azar. La prueba lo toma como dado y sigue siendo válida, con menos potencia (Conover, p. 189). Transición: en código.

## A mano y con la función, el mismo número

```r Fisher en los 50 nacimientos {resaltar=4-7}
tabla <- matrix(c(16, 9,
                  14, 11), nrow = 2, byrow = TRUE)

prob <- dhyper(0:25, 30, 20, 25)
corte <- dhyper(16, 30, 20, 25) * (1 + 1e-7)
round(sum(prob[prob <= corte]), 4)
round(fisher.test(tabla)$p.value, 4)
#> [1] 0.7733
#> [1] 0.7733
```

???
En Python: hypergeom y fisher_exact (sección 4). Transición: falta el efecto.

## p = 0,77, y la diferencia queda muy mal precisada

| Medida | Valor |
|---|---:|
| Cesáreas, contributivo | 64 % |
| Cesáreas, subsidiado | 56 % |
| Diferencia | 8 puntos |
| IC 95 % de la diferencia | −19 a 35 |

> Con 50 nacimientos no se sabe. No es lo mismo que decir que los regímenes son iguales.

???
El intervalo admite diferencias grandes en los dos sentidos. Transición: el remate de la sección.

## Fisher es una permutación con los totales fijos {.idea}

Se barajan las etiquetas de una clasificación y se cuentan las tablas.

???
La regla bilateral se declara siempre; las dos reglas de la sección 4 quedan para estudiar. Transición: la aproximación que casi todos usan.

# Ji-cuadrado y razón de momios {seccion=sec5}

> Con cientos de miles de nacimientos y un p-valor que se imprime como cero, ¿qué queda por averiguar?

## Sin asociación se esperarían 15 cesáreas en cada régimen

| Régimen | Cesárea: O (E) | Espontáneo: O (E) |
|---|---:|---:|
| Contributivo | 16 (15) | 9 (10) |
| Subsidiado | 14 (15) | 11 (10) |

- 30 de 50 son cesáreas, el 60 %: en cada fila de 25 se esperan 15
- Cada casilla se aparta en 1

???
Calcular el esperado en voz alta antes de mostrar la tabla. Todos los esperados pasan de 5. Transición: cómo se resumen las cuatro distancias.

## Ji-cuadrado resume las cuatro distancias

$$X^2=\sum_{i,j}\frac{(O_{ij}-E_{ij})^2}{E_{ij}}=\tfrac{1}{15}+\tfrac{1}{10}+\tfrac{1}{15}+\tfrac{1}{10}=0{,}333$$

- Dividir por \(E\): apartarse en 1 pesa más si se esperaban 10 que si se esperaban 15
- En una tabla 2×2 se compara con una ji-cuadrado de 1 grado de libertad
- Es una aproximación al conteo de tablas

???
Sin corrección, p = 0,5637. Transición: la función no devuelve ese número por defecto.

## La misma tabla da 0,56 o 0,77 según la corrección de Yates

```r Con y sin corrección {resaltar=3}
round(chisq.test(tabla)$p.value, 4)         # por defecto
#> [1] 0.7728
round(chisq.test(tabla, correct = FALSE)$p.value, 4)
#> [1] 0.5637
```

- Yates resta medio conteo a cada desviación
- En tablas 2×2, R y SciPy la aplican por defecto: declare si la usó

<small>Fuente: ayuda de chisq.test (R 4.6.2).</small>

???
La conclusión no cambia con 50 nacimientos: no se detecta asociación. Transición: ¿cuándo creerle a la aproximación?

## Fila 1: 9 éxitos y 1 fracaso. Fila 2: 6 y 4. ¿Ji-cuadrado o Fisher? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Fisher. Los esperados son 7,5 y 2,5 en cada fila: hay esperados menores que 5.
:::

???
La regla del curso mira los esperados, no los observados. Para tablas más grandes hay reglas menos estrictas (Conover, 1999, pp. 201-202). Transición: ahora, el tamaño.

## La razón de momios compara cesáreas por cada parto espontáneo

$$\widehat{OR}=\frac{a/b}{c/d}=\frac{16/9}{14/11}=1{,}40$$

- Momios del contributivo: 1,78; del subsidiado: 1,27
- Vale 1 cuando no hay asociación
- No significa que la **proporción** de cesáreas sea 1,4 veces mayor
- IC 95 %: 0,45 a 4,35, calculado en logaritmos

???
La proporción es 64 % contra 56 %: el cociente de proporciones es 1,14. El intervalo, por logaritmos, va de 0,45 a 4,35 y contiene el 1. Si alguien ve 1,39 en fisher.test: es otra estimación, en el desplegable de la sección 5. Transición: la tabla del país.

## En el país hay más de 400 000 nacimientos

| Régimen | Cesárea | Espontáneo | % cesárea |
|---|---:|---:|---:|
| Contributivo | 97 204 | 74 254 | 56,7 |
| Subsidiado | 123 997 | 123 865 | 50,0 |

- \(X^2 = 1807\): la cola es tan pequeña que no aporta escribirla
- Razón de momios 1,31 (IC 95 %: 1,29 a 1,32)
- \(\varphi=\sqrt{X^2/N}=0{,}066\), de 0 a 1: asociación débil

<small>Fuente: DANE, Estadísticas Vitales 2024. Sin parto instrumentado ni registros sin información.</small>

???
La tabla es casi un censo: los intervalos solo tienen sentido si se declara una población más amplia que el año observado. Transición: ¿qué se le dice al director?

## La tabla completa estrecha el intervalo, no agranda la diferencia {.plena fuente="DANE, Estadísticas Vitales 2024. Muestra de 50 nacimientos y tabla completa"}

![Proporción de cesáreas y diferencia entre regímenes, con su intervalo](../recursos/cap02/fig-cesareas.json){alto=460}

???
Arriba, las proporciones; abajo, la diferencia con su intervalo. En el país es tan corto que casi lo tapa el punto, y queda dentro del intervalo de la muestra. El director quiere decir que el régimen «dispara» las cesáreas. No: nadie sorteó el régimen. Transición: la regla que queda.

## Con mucho n, el p-valor no dice de qué tamaño es la diferencia {.idea}

Informe la diferencia de proporciones o la razón de momios, con su intervalo.

???
El reto R7 del director queda como trabajo independiente. Transición: lo mismo en un experimento en línea.

# Pruebas A/B {seccion=sec6}

> Si cada mañana se mira el p-valor y se para cuando baja de 0,05, ¿con qué frecuencia se anuncia una mejora que no existe?

## Primero el efecto: 3,6 puntos, con intervalo de −0,1 a 7,3

| Versión | Terminan | No terminan | % |
|---|---:|---:|---:|
| B | 58 | 442 | 11,6 |
| A | 40 | 460 | 8,0 |

- Fisher: p = 0,070
- Compatible con ninguna mejora y con casi el doble de matrículas

<small>Fuente: datos ilustrativos del capítulo, sección 6. 500 usuarios por versión.</small>

???
Una prueba A/B reparte por sorteo a los usuarios. El equipo mira el tablero cada noche y quiere parar apenas baje de 0,05. Transición: ese es el programa que van a auditar.

## Un asistente de IA escribió este tablero. ¿Qué línea invalida la conclusión? {.pregunta etiqueta="R3 · Audita a la IA"}

```r El tablero diario
# conversiones acumuladas al cierre de cada día
for (dia in 1:nrow(conteos)) {
  tabla <- acumulado(conteos, hasta = dia)
  p <- fisher.test(tabla)$p.value
  if (p < 0.05) break   # ya es significativo
}
cat("Se detiene el día", dia, "con p =", p, "\n")
```

::: respuesta
El `break`. Cada día es un contraste más y el ciclo se detiene en el primero que favorece: multiplicidad omitida.
:::

???
Cada p-valor está bien calculado; el problema es el procedimiento. Transición: verlo en veinte experimentos.

## Sin diferencia real, dos de veinte experimentos bajan de 0,05 alguna noche {.plena fuente="Simulación del capítulo en R: los 20 primeros experimentos A/A, semilla 2027"}

![p-valor de cada noche en veinte experimentos sin diferencia](../recursos/cap02/fig-miradas.json){alto=440}

???
En un experimento A/A las dos versiones son la misma. En rosa, los dos que cruzan: uno el día 3 y otro el día 6. El círculo relleno marca las noches por debajo de 0,05. El día 10 los dos están otra vez por encima. Quien paraba esa noche anunciaba una mejora que no existe. Transición: con 20 000 experimentos, ¿qué proporción?

## Parar al primer p < 0,05 multiplica los falsos positivos {.dato cifra="19–20 %"}

Diez miradas en experimentos A/A. Con una sola mirada, al final, cerca del 5 %.

<small>Fuente: simulación del capítulo, 20 000 experimentos, semilla 2027: 0,197 en R y 0,191 en Python.</small>

???
Todo rechazo aquí es un error, porque no hay diferencia. Los dos de veinte de la figura eran una muestra pequeña; esta es la cifra estable. Transición: el orden de trabajo.

## El tamaño de la muestra se fija antes de ver resultados

::: flujo
1. **Métrica** — y la mejora mínima que importa
2. **Sorteo** — unidad y número de usuarios
3. **Datos** — se recogen todos
4. **Estimar** — diferencia, intervalo y p-valor
5. **Decidir** — el intervalo frente a lo que importa
:::

???
La otra auditoría, visitas y usuarios, y el ejercicio de emparejar quedan para estudiar. Transición: volvamos a los ocho.

## Ocho personas alcanzan para decir algo, y es poco {.cierre}

- 4 de 70 repartos son tan extremos: p = 0,057
- El intervalo de Welch, que supone normalidad, va de 0,6 a 11,4 minutos menos
- Se baraja lo que se sorteó, y con dispersiones parecidas o el estadístico estandarizado
- En tablas 2×2: Fisher con esperados menores que 5; el efecto, siempre
- Para el taller: su propia muestra del registro de 2024

???
Volver a las respuestas del principio. La frase completa: «el formulario nuevo tardó 6 minutos menos; la evidencia es débil y la magnitud, muy incierta». El capítulo 3 remuestrea con reposición: el bootstrap.
