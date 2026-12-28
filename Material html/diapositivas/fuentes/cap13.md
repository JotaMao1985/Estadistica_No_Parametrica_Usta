---
modulo: ../../13_ENP_GAM_y_regresion_cuantil.html
salida: ../13_ENP_GAM_y_regresion_cuantil.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 270
---

<!--
  Capítulo 13 · GAM y regresión cuantil. Los 270 minutos que la portada marca «en clase»:
  secciones 1 (35 min), 2 (40), 3 (45), 4 (30), 5 (30), 6 (55) y 7 (35).
  El tiempo incluye trazas, programas, laboratorios y actividades del material.
  Fuera: lo marcado «Para la casa» (backfitting, R5, R7 de la sección 7, R8) y el cuestionario.

  El arco:
  · La pregunta: una coordinadora de control prenatal quiere el peso esperado según semanas,
    edad e IMC, y saber qué pasa con los que pesan poco. ¿Se contesta sin fijar la forma
    y sin quedarse en el promedio?
  · Lo que hace falta: una curva por tramos (1), que no persiga el ruido (2), varias
    variables (3), revisar lo que se eligió solo (4), pedir un percentil (5), decidir qué
    percentil (6) y comprobarlo en datos nuevos (7).
  · La respuesta: un GAM para el promedio y regresión cuantil para la cola, declarando
    qué se sabe al usarlos y dónde no confiar.
-->

## ¿Qué peso se espera al nacer, y qué pasa con los que pesan poco? {.gancho etiqueta="La pregunta de hoy"}

Dos encargos de una coordinadora de control prenatal. Una recta responde a medias el primero.

???
Leer los dos encargos. Pedir en voz alta qué modelo usaría cada uno y guardar las respuestas para el cierre. Transición: de dónde salen los datos.

## Los nacimientos son de Estados Unidos, no de Colombia {.arriba fuente="NCHS, Natality public use file, 2024. DANE, EEVV 2024, variable PESO_NAC"}

- Año 2024, un solo bebé, madres residentes
- En el DANE el peso viene en ocho intervalos, no en gramos
- «Fuma»: la madre declaró haber fumado en algún trimestre
- 2 000 casos para ajustar («entrena») y otros 2 000 para evaluar («prueba»)
- La muestra se entrega por el aula y no se publica

???
Decirlo una vez: lo estimado se refiere al registro de ese año y no identifica causas. Este capítulo se estudia sin IA. Transición: el primer problema de la recta.

# Splines: tramos y base {seccion=sec1}

> ¿Cómo se deja que una curva cambie de pendiente sin que se rompa en pedazos?

## La recta predice 3 948 g a las 42 semanas y el registro dice 3 765 g {.arriba fuente="NCHS 2024, muestra de 2 000 nacidos y registro"}

- El peso no crece al mismo ritmo al principio y al final
- Ajustar una recta suelta por tramo daría saltos en las uniones
- Nadie cree que un bebé salte de peso al cumplir 38 semanas

> Se necesitan tramos que se unan.

???
Preguntar dónde esperan que cambie el ritmo. Transición: el nombre de los tramos unidos.

## Un spline es un polinomio por tramos sin saltos {fuente="Wasserman (2006), p. 81"}

::: definicion [Spline]
Polinomio por tramos cuyos pedazos se unen sin saltos. Los puntos de unión se llaman **nodos**.
:::

El más usado es el cúbico: en los nodos coinciden la curva y sus dos primeras derivadas.

???
El lineal es el que se calcula a mano; el cúbico es el de los programas. Transición: el caso más simple.

## ¿Dónde pondría el punto de unión en el peso según las semanas? {.pregunta etiqueta="Pregunta para la clase"}

::: respuesta
Donde se espera que cambie el ritmo de aumento. El ejemplo que sigue lo pone en la semana 38.
:::

???
Aceptar varias respuestas: más adelante se ponen muchos nodos y se penaliza. Transición: un solo nodo.

## Con un nodo en la semana 38 bastan tres columnas

$$f(t)=\beta_0+\beta_1 t+b\,(t)_+,\qquad (t)_+=\max(t,0)$$

- \(t\) = semanas − 38
- Antes del nodo la pendiente es \(\beta_1\); después, \(\beta_1+b\)
- Las tres columnas forman la **base**: con ella fijada, ajustar es una regresión lineal

???
El coeficiente b es el quiebre. Como la pieza vale cero en el nodo, no hay salto. Transición: cinco semanas.

## Tres coeficientes reproducen los cinco puntos {fuente="Datos ilustrativos"}

![Recta y spline lineal en cinco semanas](../recursos/cap13/fig-quiebre.json){alto=390}

???
La recta es 3,08 + 0,20 t; con dos tramos 3,20 + 0,30 t − 0,20 (t)+. Transición: el mismo ajuste en código.

## La recta deja residuos y el quiebre los anula {fuente="Datos ilustrativos"}

| Semana | 36 | 37 | 38 | 39 | 40 |
|---|---:|---:|---:|---:|---:|
| Peso (kg) | 2,6 | 2,9 | 3,2 | 3,3 | 3,4 |
| Residuo de la recta | −0,08 | 0,02 | 0,12 | 0,02 | −0,08 |
| Residuo con quiebre | 0 | 0 | 0 | 0 | 0 |

???
El patrón de los residuos de la recta, abajo, arriba, abajo, delata la forma. Transición: el mismo ajuste en código.

## En código, el quiebre es una columna más

```r Cinco semanas {resaltar=3-4}
semanas <- c(36, 37, 38, 39, 40)
peso    <- c(2.6, 2.9, 3.2, 3.3, 3.4)   # kg
t <- semanas - 38
h <- pmax(t, 0)
coef(lm(peso ~ t))        # 3.08  0.20
coef(lm(peso ~ t + h))    # 3.20  0.30 -0.20
```

???
En Python se usa np.linalg.lstsq con las mismas columnas. Transición: que lo evalúen ellos.

## Evalúe el spline con β₀ = 3,0, β₁ = 0,2 y b = 0,1 {.pregunta etiqueta="R1 · Traza"}

Complete (t)+ y f(t) para las semanas 36 a 40, con t = semana − 38.

::: respuesta
(t)+ = 0, 0, 0, 1, 2. f(t) = 2,6; 2,8; 3,0; 3,3; 3,6.
:::

???
Tres minutos en el cuaderno. La tercera columna solo se enciende a la derecha del nodo. Transición: otra base.

## Otra base para las mismas curvas: los B-splines {.plena fuente="Wasserman (2006), p. 83"}

![Doce B-splines cúbicos](../recursos/cap13/fig-base.json){alto=400}

Cada función es distinta de cero solo en un trozo del rango.

???
Nodos cada dos semanas, de la 18 a la 48; se ven de la 24 a la 42. Cada coeficiente mueve la curva solo donde su función no es cero. Transición: leer un quiebre.

## Un analista obtiene b muy cercano a cero. ¿Cómo se lee la curva? {.pregunta etiqueta="R2 · Lee"}

- Casi la misma pendiente antes y después del nodo
- Casi horizontal en todo el tramo posterior al nodo
- Con un salto pequeño justo encima del nodo
- Casi nula antes de llegar a la semana del nodo

::: respuesta
La primera: la pendiente posterior es β₁ + b.
:::

???
Las otras confunden quiebre con pendiente o con nivel. Transición: con muchos nodos aparece otro problema.

# Penalización y grados de libertad {seccion=sec2}

> ¿Cómo se evita que una base muy flexible persiga el ruido?

## ¿Qué pasa con una curva de doce coeficientes donde hay un solo caso? {.pregunta etiqueta="Pregunta para la clase"}

::: respuesta
Se mueve detrás de ese caso: hay flexibilidad de sobra y casi ningún dato que la sujete.
:::

???
Recoger dos o tres respuestas. Transición: es lo que pasa antes de la semana 32.

## Antes de la semana 32 hay unos veinte nacimientos {.arriba fuente="NCHS 2024, muestra de 2 000 nacidos"}

- Con nodos cada dos semanas hay doce coeficientes
- Donde casi no hay datos, la curva se mueve detrás de cada caso
- Quitar nodos la calma, pero obliga a decidir dónde dejarlos
- Otra salida: dejar muchos y cobrar un precio por cada quiebre

???
Pedir que propongan cuántos nodos usar. Transición: el precio.

## Se le suma a la suma de cuadrados un castigo por doblarse {fuente="Wasserman (2006), pp. 81 y 84"}

$$\sum_i \big(y_i-r(x_i)\big)^2+\lambda\int r''(x)^2\,dx$$

- \(\lambda=0\): la curva persigue los datos
- \(\lambda\) muy grande: la recta de mínimos cuadrados

???
La integral de la segunda derivada mide rugosidad: una recta no paga. Transición: con una base, la solución es directa.

## Los grados de libertad efectivos son una traza {fuente="Wasserman (2006), p. 84"}

$$\hat\beta=(B^\top B+\lambda\,\Omega)^{-1}B^\top y,\qquad L=B\,(B^\top B+\lambda\,\Omega)^{-1}B^\top$$

::: definicion [Grados de libertad efectivos (gle)]
Traza de \(L\), la matriz que convierte los datos observados en valores ajustados. Mide cuánta flexibilidad usa la curva.
:::

???
Es la misma idea del suavizador lineal del capítulo 12. Transición: verlo con un solo quiebre.

## Se castiga solo lo que la recta no puede imitar {fuente="Datos ilustrativos"}

- \(h=(0,0,0,1,2)\) y su recta es \(0{,}6+0{,}5\,t\)
- \(h^*=h-\)recta \(=(0{,}4;\,-0{,}1;\,-0{,}6;\,-0{,}1;\,0{,}4)\)
- \(\sum h^{*2}=0{,}70\) y \(\sum h^*y=-0{,}14\)

???
Ω es una matriz de ceros con un uno en la posición de b: el castigo es λb². Transición: la fórmula que queda.

## La penalización agranda el denominador y acerca b a cero

$$b_\lambda=\frac{-0{,}14}{0{,}70+\lambda},\qquad \text{gle}=2+\frac{0{,}70}{0{,}70+\lambda}$$

::: revelar
| λ | 0 | 0,7 | 7 | muy grande |
|---|---:|---:|---:|---:|
| Quiebre | −0,200 | −0,100 | −0,018 | 0 |
| gle | 3,0 | 2,5 | 2,09 | 2 |
:::

???
La constante y la pendiente no se castigan: aportan 1 cada una. El quiebre aporta una fracción. Transición: predecir antes de mover el laboratorio.

## Con λ = 14, ¿cuánto vale el quiebre? ¿Algún λ lo anula? {.pregunta etiqueta="R9 · Laboratorio"}

::: respuesta
−0,14/14,7 = −0,010. El numerador no depende de λ: ningún valor finito lo vuelve cero.
:::

???
Abrir el laboratorio R9 de la sección 2: que predigan, mover λ y revelar. Transición: una cuenta sin laboratorio.

## Calcule el quiebre y los gle con λ = 2,1 {.pregunta etiqueta="R7 · Calcula"}

::: respuesta
b = −0,14/2,80 = −0,05 y gle = 2 + 0,70/2,80 = 2,25. Queda la cuarta parte del quiebre y de su grado de libertad.
:::

???
Dos minutos. Transición: la misma cuenta con matrices y luego con los nacimientos.

## La penalización no quita el quiebre: regula cuánto se usa {.idea}

Por eso se puede dejar una base amplia y decidir después con \(\lambda\).

???
Es la diferencia con quitar nodos. Transición: la misma cuenta en el programa.

## La misma cuenta con matrices {columnas=3:2}

```r El quiebre penalizado {resaltar=3-6}
X <- cbind(1, t, pmax(t, 0))
D <- diag(c(0, 0, 1))        # solo el quiebre
A <- solve(t(X) %*% X +
           lambda * D, t(X))
b   <- A %*% peso
edf <- sum(diag(X %*% A))    # traza
```

|||

- El castigo vive en `D`
- `edf` es la traza
- Cambie `lambda` y reproduzca la tabla

???
En Python es np.linalg.solve y np.trace. Transición: la base de doce.

## Con doce B-splines el castigo recae en las segundas diferencias {fuente="mgcv 1.9-4, smooth.construct.ps.smooth.spec; Wasserman (2006), p. 84"}

- Cuánto cambia la diferencia entre un coeficiente y el siguiente
- Un B-spline con castigo discreto se llama **P-spline**
- Con nodos a igual distancia, un λ enorme lleva a la recta
- λ se puede escoger por validación cruzada generalizada (GCV)

???
Los nodos siguen a igual distancia más allá de los datos. Transición: el programa completo.

## El P-spline cabe en una función {columnas=3:2}

```r Ajusta y puntúa {resaltar=4-6}
base <- function(x)
  splineDesign(seq(18, 48, 2), x, ord = 4)
B <- base(e$semanas)
D <- diff(diag(ncol(B)), differences = 2)
A <- solve(crossprod(B) +
           lambda * crossprod(D), t(B))
b <- A %*% e$peso
edf <- sum(diag(A %*% B))
gcv <- nrow(B) * sum((e$peso - B %*% b)^2) /
       (nrow(B) - edf)^2
```

|||

| λ | gle |
|---:|---:|
| 0,001 | 11,59 |
| 10 | 4,98 |
| 1 000 | 2,39 |

???
La rejilla de GCV va de 10⁻² a 10⁵ y escoge λ = 10. Transición: verlas contra el registro.

## Tres penalizaciones con la misma base y los mismos casos {.plena fuente="NCHS 2024. Muestra de 2 000 casos; puntos: media del registro"}

![Tres valores de lambda y el registro](../recursos/cap13/fig-lambda.json){alto=420}

???
Preguntar cuál entregarían antes de decir nada. Antes de la 32 discrepan mucho: allí manda la penalización. Transición: medir la distancia.

## GCV escogió λ = 10 sin ver el registro {.dato cifra="37 g" fuente="Raíz del error cuadrático medio frente al registro, semanas 32 a 42"}

Con λ = 0,001 son 65 g y con λ = 1 000, 86 g.

???
El registro sirve de contraste, no se usó para escoger. Transición: ya hay una curva; faltan las demás variables.

# GAM: una curva por variable {seccion=sec3}

> ¿Cómo se suavizan varias variables a la vez sin necesitar datos en cada combinación?

## Con 2 000 casos, ¿habrá vecinos parecidos en tres variables a la vez? {.pregunta etiqueta="Pregunta para la clase"}

::: respuesta
Muy pocos en las combinaciones raras: un prematuro de madre joven con IMC alto casi no tiene con quién promediarse.
:::

???
Dejar que propongan cómo salir del problema. Transición: la suposición aditiva.

## Suavizar tres variables juntas pediría vecinos parecidos en todo {.arriba}

- Semanas, edad de la madre e IMC antes del embarazo
- Casi no hay nacidos que se parezcan en las tres a la vez
- Se supone que cada variable aporta su curva y que los aportes se suman

???
Es la maldición de la dimensión en lenguaje corriente. Transición: la ecuación.

## Un modelo aditivo suma funciones suaves {fuente="Wasserman (2006), p. 103; mgcv 1.9-4, gam.models"}

$$\text{peso}=\alpha+s_1(\text{semanas})+s_2(\text{edad})+s_3(\text{IMC})+\text{lineales}+\varepsilon$$

- Las variables de dos categorías entran como en una regresión
- Cada curva se centra: su promedio sobre los datos es cero
- No hay interacciones que no se pongan

???
GAM admite además respuestas de otro tipo, como sí o no. La curva de las semanas es la misma para quien fuma y quien no. Transición: el programa.

## Un GAM es una línea de mgcv

```r El GAM del peso al nacer {resaltar=1-2}
g <- gam(peso ~ s(semanas) + s(edad_madre) + s(imc) +
           sexo + fuma + hipertension + primero,
         data = e, method = "REML")
summary(g)
#> s(semanas)     gle 4.35  F 272.7  p aprox. <1e-04
#> s(edad_madre)  gle 1.00  F   3.5  p aprox. 0.0622
#> s(imc)         gle 2.27  F  20.4  p aprox. <1e-04
```

???
R2 ajustado 0,443 y desviación residual 407 g. En Python se usa GLMGam, con otra base y otro criterio (sección 4). Transición: cómo se leen los gle.

## Los gle dicen la forma de cada curva, no su tamaño {fuente="mgcv 1.9-4, summary.gam"}

| Término | gle | Lectura |
|---|---:|---|
| Semanas | 4,35 | Lejos de ser una recta |
| Edad | 1,00 | La penalización la dejó en una línea |
| IMC | 2,27 | Algo curvada |

> Los p-valores de los términos suaves son aproximados y pueden quedar algo bajos.

???
Se calculan sin considerar que λ también se estimó. Transición: la curva de las semanas.

## El eje vertical no es un peso: es cuánto sube o baja {.plena fuente="NCHS 2024. Banda de ±1,96 errores estándar"}

![Curva parcial de las semanas](../recursos/cap13/fig-s-sem.json){alto=410}

???
Respecto del promedio y con lo demás fijo. Entre la 38 y la 40: 266,8 − (−52,4) = 319 g. Transición: dos lecturas.

## En la semana 34 la curva vale −1 021 g. ¿Qué lectura es correcta? {.pregunta etiqueta="R4 · Comparación"}

**A.** «A las 34 semanas el peso estimado es 1 021 g menor que a las 40».

**B.** «A las 34 semanas lo estimado está 1 021 g bajo el promedio».

::: respuesta
La B. Cada curva tiene promedio cero; el nivel lo pone la constante. Para comparar dos semanas se restan sus alturas.
:::

???
Pedir voto antes de revelar. Transición: edad de la madre.

## La edad quedó en una recta y su banda admite que sea cero {fuente="NCHS 2024, muestra de 2 000 nacidos"}

![Curva parcial de la edad](../recursos/cap13/fig-s-edad.json){alto=390}

???
Diez años más van con unos 31 g; p aproximado 0,062. La banda se estrecha cerca de la edad media porque la curva está centrada. Transición: el IMC.

## El IMC sube con menor pendiente y su banda se abre donde hay pocos {fuente="NCHS 2024, muestra de 2 000 nacidos"}

![Curva parcial del IMC](../recursos/cap13/fig-s-imc.json){alto=390}

???
Entre un IMC de 21 y uno de 31 hay 126 g. Son diferencias entre nacimientos distintos, no lo que pasaría si una madre cambiara su IMC. Transición: los términos lineales.

## Fumar va con 186 g menos, a igualdad de las demás variables {fuente="NCHS 2024, muestra de 2 000 nacidos; mgcv"}

| Término lineal | Coeficiente (g) | Error estándar |
|---|---:|---:|
| Sexo niño | 142,3 | 18,3 |
| Fuma | −185,6 | 66,2 |
| Hipertensión | 32,4 | 31,3 |
| Primer hijo | −63,1 | 20,0 |

> Fuma: intervalo del 95 % de −315 a −56 g.

???
Es una asociación en un registro, no un efecto causal. Transición: comparar el modelo con el registro.

## Contra el registro, el modelo queda por debajo entre la 32 y la 36 {.plena fuente="NCHS 2024. GAM con 2 000 casos; registro de niñas sin tabaco"}

![GAM para un perfil fijo y el registro](../recursos/cap13/fig-perfil.json){alto=400}

???
Perfil: niña, madre que no fumó, 30 años, IMC 26,4, sin hipertensión, con hijo anterior. Desde la 37 difieren en menos de 35 g; entre la 32 y la 36, de 38 a 94 g por debajo. Transición: qué dicen las barras.

## Las barras hablan de la media, no del peso de un bebé {.idea}

No dicen entre qué pesos caerá un nacido. Para eso se necesitan cuantiles.

???
El registro da la media sin fijar lo demás, así que la comparación es aproximada. Transición: quién eligió los valores del programa.

# Revisar el GAM {seccion=sec4}

> ¿Qué hay que mirar antes de creerle a una curva estimada?

## El modelo corrió a la primera y nadie eligió nada {.arriba}

- El tamaño de la base venía puesto
- El criterio para λ venía puesto
- El tipo de base venía puesto

> Si un valor está mal, la curva sale igual de limpia.

???
Preguntar cuál de los tres revisarían primero. Transición: la base.

## k fija el techo de flexibilidad: k − 1 grados de libertad {fuente="mgcv 1.9-4, choose.k y k.check"}

- No hace falta acertarlo: basta con que sobre
- Las semanas tienen 19 valores distintos: con `k = 20`, `gam` se detiene
- Un *k-index* bastante menor que 1 sugiere un patrón sin recoger
- Otra revisión: subir `k` y ver si algo cambia

???
El problema importa sobre todo si los gle están cerca del máximo. Transición: la salida.

## Aquí la base alcanza: los gle quedan lejos de 9 {columnas=3:2}

```r ¿Alcanza la base?
m10 <- modelo(10); m18 <- modelo(18)
set.seed(2027)
k.check(m10)
#> s(semanas)     4.35  k-index 0.98
#> s(edad_madre)  1.00  k-index 1.06
#> s(imc)         2.27  k-index 1.03
max(abs(fitted(m18) - fitted(m10)))
#> 7.6
```

|||

- Agrandar la base mueve las predicciones a lo sumo 7,6 g en R
- En Python, con 16, 11,2 g

???
`modelo(k)` es el ajuste del GAM con esa k; está en la sección 4. El p-valor de k.check se calcula barajando y cambia con la semilla. Transición: un caso dudoso.

## Con k = 10 quedan 8,9 gle y k-index 0,75. ¿Qué conviene? {.pregunta etiqueta="R2 · Decide"}

- Subir k, volver a ajustar y comparar las curvas
- Bajar k, para que la curva no use tanta flexibilidad
- Quitar el término, pues la base elegida no alcanzó
- Dejar el modelo, porque k apenas fija un máximo

::: respuesta
Subir k y comparar: la curva está contra el techo y quedan patrones en los residuos.
:::

???
Transición: el segundo valor que venía puesto.

## El criterio para λ también es parte del modelo {fuente="mgcv 1.9-4, gam, argumento method"}

- `gam` usa GCV si no se dice otra cosa; aquí se pidió REML
- Con GCV las semanas quedan en 3,95 gle en vez de 4,35

> El criterio se declara.

???
REML es una forma de verosimilitud restringida. Transición: por qué Python no coincide.

## Python da 3,27 gle en las semanas y casi el mismo tabaco {fuente="statsmodels 0.15.0, GLMGam; mgcv 1.9-4"}

| | R (`gam`) | Python (`GLMGam`) |
|---|---|---|
| Base | la de `s()` | B-splines, nodos a igual distancia |
| Criterio | REML | GCV con rejilla gruesa |
| gle semanas | 4,35 | 3,27 |
| Fuma (g) | −186 | −188 |

???
La rejilla explica cerca de 0,4 de la diferencia de gle. Las dos extrapolan sin avisar; en «prueba» hay un IMC apenas fuera del rango. Transición: auditar una conclusión.

## «La edad de la madre no influye». ¿Dónde nace el error? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
m <- gam(peso ~ s(semanas) + s(edad_madre) + s(imc) + sexo +
           fuma + hipertension + primero, data = e, method = "REML")
gle <- summary(m)$s.table["s(edad_madre)", "edf"]
if (gle < 1.5) cat("Conclusión: la edad no influye en el peso\n")
```

::: respuesta
Interpretación indebida, en la última línea: los gle describen la forma, no el tamaño. Una recta puede tener mucha pendiente.
:::

???
Lo que se puede decir: diez años más van con unos 31 g más y los datos también son compatibles con ninguna diferencia. Transición: del promedio a la cola.

# La pérdida pinball {seccion=sec5}

> ¿Qué hay que minimizar para que la respuesta sea un percentil y no un promedio?

## Para dejar pocos casos abajo, los dos errores no pueden costar igual {.arriba}

- La media hace mínima la suma de errores al cuadrado
- Ese castigo trata igual pasarse y quedarse corto
- Pediatría pregunta por el 10 % más liviano

???
τ es la fracción que se quiere dejar por debajo: 0,1 para el percentil 10. Transición: la pérdida inclinada.

## La pérdida pinball cobra τ arriba y 1 − τ abajo

$$\rho_\tau(u)=\begin{cases}\tau\,u & u\ge 0\\ (\tau-1)\,u & u<0\end{cases}\qquad u=y-q$$

- \(q\) es el valor propuesto
- Cada dato por encima cuesta τ por unidad; por debajo, 1 − τ

???
Dibujar la V inclinada en el tablero. Transición: con cinco pesos.

## Con τ = 0,3 y q = 2,9, la pérdida es 0,75 {fuente="Datos ilustrativos: 2,6; 2,9; 3,2; 3,4 y 3,9 kg"}

| Lado | Distancias | Costo |
|---|---|---:|
| Arriba de q | 0,3 + 0,5 + 1,0 = 1,8 | 0,3 × 1,8 = 0,54 |
| Abajo de q | 0,3 | 0,7 × 0,3 = 0,21 |
| Total | | 0,75 |

???
Que lo repitan con q = 3,2: da 0,90. Transición: por qué el mínimo es un percentil.

## ¿Cuánto vale la pérdida en q = 3,2 con los mismos cinco pesos? {.pregunta etiqueta="R1 · Calcula"}

τ = 0,3 y pesos 2,6; 2,9; 3,2; 3,4 y 3,9 kg.

::: respuesta
Arriba: 0,3 × (0,2 + 0,7) = 0,27. Abajo: 0,7 × (0,6 + 0,3) = 0,63. Total 0,90, más que en 2,9.
:::

???
Dos minutos. Transición: qué entregan las funciones de cuantil.


## Subir q ayuda mientras queden menos de τ casos abajo

::: revelar
$$\text{Entre 2,6 y 2,9: }\;1\times0{,}7-4\times0{,}3=-0{,}5$$
:::

::: revelar
$$\text{Entre 2,9 y 3,2: }\;2\times0{,}7-3\times0{,}3=+0{,}5$$
:::

::: revelar
$$\text{El cambio es cero si }\;\frac{\#\{y<q\}}{n}=\tau$$
:::

???
Cada dato que queda abajo suma 1 − τ y cada uno que queda arriba resta τ. Si nτ es entero, la pérdida es plana y el mínimo no es único. Transición: la figura.

## El mínimo cae en un dato, o en todo un tramo {.plena fuente="Datos ilustrativos: cinco pesos"}

![Pérdida según q para dos valores de tau](../recursos/cap13/fig-pinball.json){alto=400}

???
Con τ = 0,3 hay un mínimo en 2,9. Preguntar qué pasa con 0,4 antes de explicarlo. Transición: el laboratorio.

## Con τ = 0,4, ¿qué forma toma el fondo y por qué? {.pregunta etiqueta="R9 · Laboratorio"}

::: respuesta
Plano entre 2,9 y 3,2: nτ = 2 es entero, y dos abajo con tres arriba dan 2 × 0,6 − 3 × 0,4 = 0.
:::

???
Abrir el laboratorio R9 de la sección 5 y mover q. Transición: otro percentil.

## Complete los costos con 2,4; 3,0; 3,1; 3,6 y 4,3 kg y τ = 0,7 {.pregunta etiqueta="R1 · Traza"}

Costo de arriba, de abajo y total en q = 3,0; 3,1 y 3,6.

::: respuesta
3,0: 1,40 + 0,18 = 1,58. 3,1: 1,19 + 0,24 = 1,43. 3,6: 0,49 + 0,69 = 1,18.
:::

???
Sume primero las distancias de cada lado y después multiplique. Transición: lo que hacen las funciones de cuantil.

## La función de cuantil interpola: 2,96 en vez de 2,9 {columnas=3:2}

```r Los mismos cinco pesos
perdida <- function(q, tau)
  sum(pmax(tau * (peso - q),
           (tau - 1) * (peso - q)))
quantile(peso, 0.3)            # 2.96
quantile(peso, 0.3, type = 1)  # 2.9
```

|||

- El mínimo de la pérdida es 2,9
- El tipo por defecto no es el que la minimiza

???
En NumPy, method="inverted_cdf" da 2,9. Transición: del número a una función.

# Regresión cuantil: dos preguntas {seccion=sec6}

> Cuando alguien dice «el percentil 10 del peso», ¿de cuál de dos percentiles habla?

## Un neonatólogo y una secretaría dicen «percentil 10» y no hablan de lo mismo {columnas=1:1}

### Neonatólogo
Marca como pequeño a un bebé de 2 700 g nacido a las 40 semanas: compara con los de su semana.

|||

### Secretaría de salud
Cuenta a los que pesan poco, nazcan cuando nazcan: compara con todos.

???
La misma variable puede pesar mucho en una respuesta y poco en la otra. Transición: el modelo.

## La regresión cuantil cambia el número q por una función {fuente="Koenker y Bassett (1978); el capítulo usa quantreg y statsmodels"}

- Se minimiza la suma de pérdidas pinball
- Cada τ se ajusta por separado y tiene sus coeficientes
- Semanas en base spline: grado 3 y nodos en 37 y 39, donde se concentran los datos
- Aquí no hay penalización: la flexibilidad la fija la base

???
Contrastar con el GAM: allá λ, aquí la base. Transición: el código.

## Tres percentiles, tres ajustes

```r El tabaco en p10, p50 y p90 {resaltar=4-5}
formula <- peso ~ bs(semanas, knots = c(37, 39),
                     Boundary.knots = c(24, 42)) +
  edad_madre + imc + sexo + fuma + hipertension + primero
for (tau in c(0.1, 0.5, 0.9)) {
  m <- rq(formula, tau = tau, data = e)
  print(coef(m)[grep("fuma", names(coef(m)))])
}
```

???
En statsmodels es smf.quantreg(...).fit(q=tau). En p90 difieren en 1,2 g porque statsmodels para en su tope de iteraciones y avisa. Transición: las cifras.

## La diferencia estimada es mayor abajo, con intervalos anchos {fuente="NCHS 2024, muestra de 2 000 casos, 39 fumadoras; bootstrap en R"}

| Percentil | Coeficiente «fuma» (g) | IC 95 % bootstrap |
|---:|---:|---|
| 10 | −268 | −426 a −109 |
| 50 | −229 | −391 a −67 |
| 90 | −68 | −352 a 215 |

> Es una diferencia en un percentil, no lo que habría pesado un bebé concreto.

???
Los tres intervalos se solapan. Preguntar si permiten decir que p10 y p90 difieren. Transición: de dónde sale el error estándar.

## Con esos intervalos, ¿diría que fumar pesa más abajo que arriba? {.pregunta etiqueta="Pregunta para la clase"}

p10: −268 g (−426 a −109). p90: −68 g (−352 a 215).

::: respuesta
La muestra lo sugiere, pero los intervalos son anchos y se solapan. Se contrasta con el registro.
:::

???
El solapamiento no es una prueba de la diferencia. Transición: además, el error estándar depende del método.

## Hay tres errores estándar para el mismo −268 {fuente="quantreg 6.1, summary.rq; statsmodels, QuantReg.fit"}

| Método | Qué hace | Error estándar en p10 (g) |
|---|---|---:|
| «nid» (R) | Supone cuantiles lineales para τ cercanos | 70,5 |
| Fórmula robusta (statsmodels) | Densidad estimada por kernel | 105,9 |
| Bootstrap | Reajusta en muestras de casos | 80,9 (R) · 78,4 (Python) |

???
Con más de 1 000 casos summary usa «nid» por defecto. Transición: en cuál confiar.

## Tres respuestas distintas. ¿Cómo sabría en cuál confiar? {.pregunta etiqueta="Pregunta para la clase"}

::: respuesta
Simulando un caso donde se conozca la verdad y contando cuántos intervalos la contienen.
:::

???
Es la idea de cobertura. Transición: la simulación del capítulo.

## Se simuló un caso con respuesta conocida: −150 g en todo percentil {fuente="Simulación del capítulo: 2 000 muestras de 2 000 casos; 1 000 para statsmodels"}

| Error estándar | Cobertura del IC 95 % en p10 |
|---|---:|
| «nid» (R) | 77,5 % |
| Bootstrap, 400 remuestreos | 94,2 % |
| Fórmula robusta (statsmodels) | 94,4 % |

???
La simulación toma los residuos con reemplazo: vale para este diseño con pocas fumadoras. Con 20 % de fumadoras, «nid» sube a 92 %. Transición: la cifra que importa.

## Con «nid», más de un intervalo de cada cinco deja por fuera el valor {.dato cifra="77,5 %" fuente="Cobertura de un intervalo que anuncia 95 %"}

El capítulo informa el bootstrap, que quedó cerca y existe en los dos lenguajes.

???
No es una regla general contra «nid»: es lo que pasó en este diseño. Transición: las curvas completas.

## Las curvas de percentiles sobre las semanas {.plena fuente="NCHS 2024. Niña de madre que no fumó; puntos: registro"}

![Percentiles 10, 50 y 90 por semana](../recursos/cap13/fig-cuantiles.json){alto=430}

???
Línea continua, spline; punteada, recta. El registro incluye a todas las niñas sin tabaco. Transición: mirar el extremo izquierdo.

## ¿Qué le pasa a la recta del percentil 10 a las 24 semanas? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Da −99 g, un peso imposible. El spline lo evita aquí, pero antes de la semana 30 tampoco merece confianza: su percentil 90 baja entre la 24 y la 26.
:::

???
Hay muy pocos casos. Transición: la otra pregunta, sin las semanas.

## Sin las semanas la cifra es −713 g; con ellas, −268 g {columnas=3:2 fuente="NCHS 2024, muestra de 2 000 casos, percentil 10"}

```r El tabaco, sin y con las semanas {resaltar=3-4}
sin <- peso ~ edad_madre + imc + sexo + fuma +
  hipertension + primero
con <- update(sin, . ~ . + bs(semanas,
  knots = c(37, 39), Boundary.knots = c(24, 42)))
rq(sin, tau = 0.1, data = e)
rq(con, tau = 0.1, data = e)
```

|||

| Modelo | IC 95 % (g) |
|---|---|
| Sin semanas | −1 386 a −41 |
| Con semanas | −426 a −109 |

> La cifra sin semanas es muy frágil.

???
En Python el intervalo sin semanas va de −1 429 a 3; la diferencia es el azar del remuestreo. Transición: qué mezcla la cifra sin semanas.

## Entre las fumadoras hubo más partos antes de la semana 37 {fuente="NCHS 2024: muestra y casillas del registro"}

| | Fumadoras | Resto |
|---|---:|---:|
| Muestra (5 de 39 frente al resto) | 12,8 % | 8,6 % |
| Registro resumido | 13,5 % | 8,3 % |

- Sin semanas se mezclan nacer antes y pesar menos para la semana
- Con semanas queda fuera la primera parte

???
Si el tabaco acorta el embarazo, al fijar las semanas se pierde parte de lo que le interesa a la secretaría; estos datos observados no permiten decidirlo. Transición: cuánto sostiene el −713.

## El −713 es muy frágil: lo deciden unos pocos partos {fuente="NCHS 2024, muestra de 2 000 casos"}

- Quitar **uno** de tres partos prematuros de fumadoras lo lleva a unos −210 g
- Sin prematuros en ningún grupo queda en −153 g
- El percentil 10 de 39 personas descansa en muy pocos datos
- Los percentiles del mismo bootstrap darían de −919 a 56 g

> No es una base firme.

???
Decirlo sin rodeos: no se entrega ese número como hallazgo. Transición: el registro, con muchos más casos.

## A término, el registro muestra un desplazamiento parecido {.plena fuente="Registro de 2024, sin ajustar por otras variables"}

![Con tabaco menos sin tabaco por semana y percentil](../recursos/cap13/fig-dif.json){alto=390}

Semanas 37 a 41: entre −128 y −147 g en p10, p50 y p90.

???
No se ve que el percentil 90 se salve. Las barras son intervalos del 95 % por bootstrap. Antes de la 34 hay entre 280 y 861 fumadoras por semana y 10 de los 12 intervalos contienen el cero: ahí no se ve la brecha de término, aunque tampoco se puede dar por nula. La comparación orienta, no cierra. Transición: una lectura.

## En p10, «hipertensión» vale −400 g sin semanas y −90 g con ellas {.pregunta etiqueta="R2 · Lee" fuente="Caso ilustrativo"}

- Buena parte de la brecha se liga a nacer antes
- El coeficiente con semanas mide mejor la brecha total
- Buena parte de la brecha es pesar menos en cada semana
- La diferencia muestra que las semanas no influyen

::: respuesta
La primera. Al comparar dentro de la misma semana desaparece lo que pasa por la duración del embarazo.
:::

???
Transición: la regla que decide si las semanas entran.

## Primero se fija qué se sabe al usar el percentil {.idea}

Tamaño para la edad gestacional: las semanas entran. Previsión antes del parto: no se conocen.

???
El R8 para la casa lo practica. Transición: falta comprobar si el percentil cumple.

# Evaluar y redactar {seccion=sec7}

> ¿Cómo se sabe si un percentil estimado hace lo que promete?

## Un percentil 10 es una promesa: uno de cada diez queda debajo {.arriba}

- Se revisa en nacimientos nuevos, los de «prueba»
- Pérdida pinball media, para comparar modelos
- **Cobertura**: proporción que queda bajo la curva
- Cumplir en total no basta: puede fallar en los prematuros

???
Los prematuros son pocos y no mueven el promedio. Transición: el programa.

## La evaluación son dos cuentas sobre datos nuevos

```r Recta contra spline en «prueba» {resaltar=4-5}
pinball <- function(y, q, tau)
  mean(pmax(tau * (y - q), (tau - 1) * (y - q)))
q <- predict(rq(curvo, tau = 0.1, data = e), p)
pinball(p$peso, q, 0.1)
mean(p$peso < q)
```

???
`curvo` es la fórmula con la base spline de las semanas. Transición: los resultados.

## Por grupos, la recta deja 11,9 % de prematuros bajo su p10 {fuente="NCHS 2024, 2 000 casos de «prueba»"}

| Semanas | Menos de 37 | 37 y 38 | 39 | 40 o más | Total |
|---|---:|---:|---:|---:|---:|
| Recta | 11,9 % | 7,8 % | 7,7 % | 11,5 % | 9,0 % |
| Spline | 9,5 % | 8,8 % | 10,4 % | 9,6 % | 9,7 % |

> Con 168 prematuros, 11,9 % todavía es compatible con 10 %.

???
Recordar el intervalo antes de decretar fallas en un grupo. Transición: un problema propio de ajustar por separado.

## El percentil 30 puede salir mayor que el 35 {fuente="NCHS 2024, 19 percentiles, 2 000 casos de «prueba»"}

- Cada τ se ajusta solo
- Recta: algún cruce en 7 casos
- Spline: en 104 (106 en Python)
- Pasa más con bases flexibles y donde hay pocos datos

???
Ante un cruce se revisa la región, se simplifica la base o se ajustan los percentiles en conjunto; no se ordenan en silencio. Transición: preguntar qué harían.

## Salen dos percentiles cruzados para una madre. ¿Qué hace? {.pregunta etiqueta="Pregunta para la clase"}

::: respuesta
Revisar esa región, simplificar la base o ajustar en conjunto. No ordenar los valores sin decirlo.
:::

???
Relacionar con el extremo de las 24 semanas. Transición: el otro camino, sin cuantiles.

## El atajo normal resta 1,28 desviaciones a la media del GAM

```r GAM con error normal
g <- gam(peso ~ s(semanas) + s(edad_madre) + s(imc) + sexo +
           fuma + hipertension + primero, data = e, method = "REML")
q_gam <- predict(g, p) + qnorm(0.1) * sqrt(g$sig2)
```

- Supone errores normales y con la misma dispersión en todas partes

???
qnorm(0,1) es −1,28. Se compara caso a caso con la regresión cuantil. Transición: las diferencias.

## Las diferencias de pérdida incluyen el cero {fuente="Bootstrap de los casos de «prueba», 10 000 remuestras"}

| Comparación | Diferencia (g) | IC 95 % |
|---|---:|---|
| Recta − spline | 0,14 | −0,53 a 0,80 |
| GAM normal − spline | 0,05 | −0,72 a 0,78 |

Pérdidas: 66,54 (recta), 66,41 (spline) y 66,46 (GAM normal).

???
Positiva quiere decir que gana el spline. El GAM normal deja 8,5 % por debajo; el spline 9,7 %, con intervalo de 8,4 a 11,0 %. Transición: la conclusión.

## Recta menos spline: 0,14 g, IC −0,53 a 0,80. ¿Cómo se informa? {.pregunta etiqueta="Pregunta para la clase"}

::: respuesta
Estos datos no permiten separar los dos métodos en el percentil 10.
:::

???
El intervalo admite diferencias a favor de cualquiera de los dos. Transición: cuándo vale la pena cada uno.

## La regresión cuantil no gana por principio {.idea}

Se justifica cuando la dispersión o la forma cambian con las variables, o no se quiere suponerlas.

???
En p10 estos datos no separan los tres métodos. Transición: auditar.

## Este programa dice «a igual edad gestacional». ¿Lo es? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Respuesta de la IA
# Efecto del tabaco en el peso PARA LA EDAD GESTACIONAL
m <- rq(peso ~ edad_madre + imc + sexo + fuma +
          hipertension + primero, tau = 0.1, data = e)
i <- grep("fuma", names(coef(m)))
cat("Fumar resta", round(-coef(m)[i]), "g a igual edad gestacional\n")
```

::: respuesta
No: la fórmula no tiene las semanas. Prueba inadecuada. Además «resta» afirma causa y falta el intervalo.
:::

???
Sin semanas salen 713 g, que además es muy frágil; con semanas, 268. Aquí «prueba inadecuada» quiere decir que el cálculo no corresponde a la pregunta. Transición: emparejar.

## ¿Qué herramienta responde cada pregunta? {.pregunta etiqueta="R6 · Emparejar"}

1. ¿Desde qué semana se frena el aumento del peso medio?
2. ¿Qué peso deja debajo a 1 de cada 10 nacidos de cada semana?
3. ¿Qué fracción de los nacidos pesó menos de 2 500 g?
4. ¿Cuánto cambia el peso medio por año de edad, supuesta una recta?

**A.** Cuantil sin semanas · **B.** Regresión lineal · **C.** GAM con curva de semanas · **D.** Proporción con su intervalo · **E.** Cuantil con semanas

::: respuesta
1, C. 2, E. 3, D. 4, B. Sobra A, cuantil sin semanas.
:::

???
Transición: cerrar.

## El promedio va con un GAM; la cola, con cuantiles {.cierre}

- La penalización decide cuánta flexibilidad se usa; los gle la miden
- Un GAM suma curvas centradas y no inventa interacciones
- El percentil con semanas y sin ellas responden preguntas distintas
- Se comprueba en datos nuevos, por grupos, y se revisan los cruces
- Para la próxima clase: Taller 13

???
Volver a las respuestas del comienzo. Lo del tabaco es asociación en un registro de Estados Unidos. El capítulo 14 pregunta si otros estimadores predicen mejor este mismo peso.
