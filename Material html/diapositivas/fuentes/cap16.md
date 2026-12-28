---
modulo: ../../16_ENP_Informe_reproducible_y_defensa.html
salida: ../16_ENP_Informe_reproducible_y_defensa.html
agenda: si
asignatura: Estadística No Paramétrica
duracion: 165
---

<!--
  Capítulo 16 · Informe reproducible y defensa. 3 horas de clase: 165 minutos de exposición
  (35, 30, 35, 30, 20 y 15, como reparte la portada) y 15 para preguntas. Las otras 3 horas
  son las sustentaciones. Queda fuera lo marcado «Para la casa» (entornos en Python y conda).

  El arco:
  · La pregunta: dentro de un año, otra persona abre su carpeta. ¿Obtiene las mismas cifras y
    entiende qué decidió usted y qué hizo la IA?
  · Lo que hace falta: cifras que salgan del código (1), azar y versiones registrados (2), una
    carpeta con historia y sin datos que sobren (3), el orden de las decisiones (4), la IA
    declarada (5) y alguien que pueda explicarlo (6).
  · La respuesta: sí, si cada cifra se puede volver a producir, cada decisión está escrita y
    una persona responde por ella.
-->

## Dentro de un año alguien abre su carpeta en otro computador. ¿Obtiene las mismas cifras? {.gancho etiqueta="La pregunta de hoy"}

Y además: ¿entiende qué decidió usted y qué hizo la IA?

???
El caso de la portada: una secretaría de salud pide actualizar un informe, el autor ya no está, hay tres archivos «final» y la cifra del texto no sale de ningún programa. Pedir a cada equipo que anote hoy qué fallaría en su carpeta. Transición: empecemos por las palabras.

# La misma cifra en otra máquina {seccion=sec1}

> Un programa funcionó ayer en su computador y hoy falla en otro. ¿Qué cambió?

## Reproducir es obtener las mismas cifras; replicar es repetir el estudio {fuente="Plesser (2018)"}

::: tarjetas {columnas=2}
### Reproducir
Los mismos programas sobre los mismos datos dan las mismas cifras.
### Replicar
Otro estudio, con datos nuevos, llega a una conclusión compatible.
:::

> Un error escrito en el código se reproduce igual de bien.

???
Advertir que otras tradiciones usan las dos palabras al revés; aquí se toma el sentido de Claerbout. Transición: lo primero que se puede exigir es que nadie teclee las cifras.

## La cifra la escribe el programa, no la persona {columnas=3:2 fuente="Quarto (2026), Inline Code"}

```r Un .qmd mínimo, recortado {resaltar=5,7}
---
title: "Nacidos por sexo"
---
d <- read.csv("datos/sexo_2024.csv")
prop <- d$casos[d$sexo == "masculino"] /
  sum(d$casos)
El `r sprintf("%.1f", 100 * prop)` % ...
```

|||

- El código en línea se reemplaza por su resultado al compilar
- El documento compilado dice 51,3 %
- `embed-resources: true` deja un solo archivo HTML

???
El bloque está recortado: falta la cerca del código y el formato. El completo, en R y en Python, está en la sección 1. Compilar en vivo con Render. Fuente de los datos: DANE, www.dane.gov.co. Transición: ¿y si alguien teclea la cifra?

## Compilar es ejecutar el documento de principio a fin {columnas=1:1}

- En RStudio: el botón **Render**
- En una terminal situada en la carpeta: `quarto render archivo.qmd`
- Con código de R trabaja knitr; con Python, Jupyter

|||

::: info Si la terminal no lo encuentra
«command not found» indica que Quarto no está en la ruta del sistema: use el botón o instálelo desde quarto.org.
:::

???
Compilar en vivo de las dos maneras. Los dos archivos mínimos de la sección 1, en R y en Python, dieron 51,3 %. Transición: la cifra que no sale del código envejece.

## El programa se actualizó; la frase tecleada, no {fuente="DANE, Estadísticas Vitales 2024, agregados propios · www.dane.gov.co"}

| Cesáreas en el régimen contributivo | Porcentaje |
|---|---:|
| Frase escrita a mano | 56,7 |
| Calculado con todo el país | 56,7 |
| Calculado con los 25 departamentos | 56,8 |

> Una décima basta para que nadie sepa cuál frase describe el análisis.

???
El equipo decidió usar solo los departamentos con casos suficientes. Conectar cada afirmación con su resultado y evitar pasos manuales son reglas de Sandve y colaboradores. Transición: hay errores que no se ven en la cifra, sino en la memoria.

## El objeto fantasma vive en la sesión y no en el archivo {columnas=3:2}

```shell Falla al compilar {resaltar=2,5-6}
# En la sesión, alguien definió corte antes:
Rscript -e 'corte <- 3.2; ...; sum(pesos < corte)'
#> [1] 2
# En f.qmd no está la línea de corte
quarto render f.qmd
#> ! objeto 'corte' no encontrado
```

|||

- Lo ejecutado queda en memoria aunque se borre la línea
- A eso se le llama **estado oculto**
- El error es buena noticia: apareció

???
Compilar usa un proceso nuevo de R. En la línea recortada solo se quitó la definición de pesos. Transición: con un cuaderno el estado oculto se ve en el orden de las celdas.

## Se corren las celdas 1, 3, 2 y 3. ¿Cuánto vale total? {.pregunta etiqueta="R1 · Traza"}

```r Tres celdas
datos <- c(8, 3, 5); total <- 0                 # celda 1
datos <- datos[datos > 7]                       # celda 2
total <- sum(datos); datos <- datos * 2         # celda 3
```

::: respuesta
**26.** Las sumas de `datos` van 16, 32, 26 y 52; `total` va 0, 16, 16 y 26.
:::

???
Cinco minutos en parejas, con la tabla en el cuaderno. Cada celda parte de lo que dejó la última ejecutada, no de la que está encima. Transición: ¿qué da de arriba abajo?

## De arriba abajo, total vale 8 y la sesión mostraba 26 {.dato cifra="8 ≠ 26"}

El archivo no permite saber de dónde salió el 26.

???
Regla práctica: reiniciar y correr todo antes de entregar. Transición: en Python hay un matiz que sorprende.

## Con Python, el kernel puede quedar vivo entre dos compilaciones {fuente="Quarto (2026), Python, Kernel Daemon"}

```shell Antes y después de borrar la línea {resaltar=4,8}
quarto render k.qmd        # con set_printoptions(precision=2)
#>     46166 [0.33 0.67]
quarto render k.qmd        # la línea ya se borró
#>     46166 [0.33 0.67]
quarto render k.qmd --no-execute-daemon    # con la línea
#>     46299 [0.33 0.67]
quarto render k.qmd --no-execute-daemon    # ya borrada
#>     46355 [0.33333333 0.66666667]
```

???
El primer número es el del proceso: cuando se repite, el ajuste borrado sigue actuando. Pasa al compilar desde una terminal; según la documentación, no sin terminal ni en la compilación por lotes. En un cuaderno .ipynb hay que compilar con --execute o se muestran las salidas guardadas. Transición: hay otra memoria, la caché.

## Un bloque con caché lee un archivo. Usted cambia el archivo, no el código. ¿Qué sale? {.pregunta etiqueta="R2 · Predecir"}

- La cifra calculada con el archivo anterior
- La cifra nueva, ya que se vuelve a leer
- Un error que avisa del cambio

::: respuesta
La anterior, sin aviso. La caché se invalida cuando cambia el código del bloque.
:::

???
Pedir voto a mano alzada antes de revelar. Transición: veamos la salida.

## La caché mira el código, no el archivo {columnas=1:1 fuente="Quarto (2026), Code Execution, cache"}

```shell c.qmd lee x.csv (2, 4, 9)
#> Media: 5
# cambiar el 9 por 90 y compilar
#> Media: 5
quarto render c.qmd --cache-refresh
#> Media: 32
```

|||

- Antes de entregar, compile sin caché o con `--cache-refresh`
- En R, un bloque en caché tampoco se entera de otro del que depende, salvo `dependson`

???
La media nueva es 32 porque (2+4+90)/3. Transición: el archivo ya produce sus cifras. Falta el azar.

# Semilla y versiones {seccion=sec2}

> Cambia la semilla y cambia la conclusión. ¿Cuál informa?

## La semilla fija los números solo si nada más cambia {fuente="Sandve et al. (2013), regla 6"}

::: flujo
1. **Generador** — el mismo
2. **Función** — la misma
3. **Orden** — las mismas llamadas, en el mismo turno
:::

> Regístrela junto al resultado.

???
Si cambia cualquiera de las tres cosas, la misma semilla da otros números. Transición: predigan qué pasa si se mueve un sorteo.

## Se sortea primero a y después b. Si b pasa antes, ¿qué cambia? {.pregunta etiqueta="R2 · Predecir"}

::: respuesta
Cada variable recibe los números que antes tenía la otra: el número pertenece al turno, no al nombre.
:::

???
Muchos dirán que nada. Transición: la salida de los dos lenguajes.

## La misma semilla 2027 da números distintos en R y en NumPy {columnas=1:1 fuente="R Core Team (2026), ayuda de set.seed, sample.kind"}

```r En R
set.seed(2027); sample(100, 5)
#> 72 71 91 56 15
set.seed(2027, sample.kind = "Rounding")
sample(100, 5)
#> 18 40 24 69 29
```

|||

```python En Python
g = np.random.default_rng(2027)
g.choice(np.arange(1, 101), 5, replace=False)
#> [29 15 39  1 61]
v = np.random.RandomState(2027)
v.choice(np.arange(1, 101), 5, replace=False)
#> [61 26 35  6 72]
```

???
«Rounding» era el muestreo por defecto antes de R 3.6.0; R avisa al usarlo. NumPy conserva el flujo de RandomState y admite, con cautela, que el de Generator cambie entre versiones (NEP 19). Código recortado de la sección 2. Transición: ¿cuánto pesa la semilla en un p-valor?

## Dos grupos de 10: aquí el p exacto se puede calcular

- Datos ilustrativos; las medias difieren en 8 unidades
- Hay 184 756 repartos: p exacto bilateral = 0,0486
- Lo usual es Montecarlo: \(p=(b+1)/(M+1)\)
- Se repite con mil semillas y M = 999

???
Como en el capítulo 2. Pedir que apuesten en qué rango caerán los mil p. Transición: miren el resultado.

## La mitad de las semillas queda a cada lado de 0,05 {.plena}

![Modelo binomial del p de Montecarlo, p exacto 0,0486 y M = 999](recursos/cap16/fig-semillas.json){alto=430}

???
Son las barras del modelo binomial del laboratorio R9. En la corrida del capítulo, los mil p en R fueron de 0,027 a 0,073 y el 52,5 % quedó bajo 0,05; la binomial predice 50,6 %. Transición: y las dos primeras semillas ya se contradicen.

## La semilla 1 dice que no y la semilla 2 dice que sí {.dato cifra="52,5 %"}

Semillas con p < 0,05, de mil. Buscar la que conviene es escoger el resultado.

???
La salida honesta, en orden: el p exacto; si no, muchas más réplicas; y siempre el efecto con su intervalo. Transición: ¿cuántas réplicas bastan?

## Para estrechar la nube a la décima parte hacen falta cien veces más réplicas

| Réplicas M | Semillas con p < 0,05, p exacto 0,0486 |
|---:|---:|
| 999 | cerca del 51 % |
| 9 999 | 72 % |
| 49 999 | 92 % |

> El ancho baja como 1 sobre la raíz de M.

???
Abrir el laboratorio R9 y mover M en vivo. Cifras del modelo binomial. Transición: ahora calcúlenlo ustedes.

## Con b = 46 y con b = 51, y M = 999, ¿cuánto vale p? {.pregunta etiqueta="R1 · Traza"}

$$p=\frac{b+1}{M+1}$$

::: respuesta
0,047 y 0,052. Con b = 485 y M = 9999, 0,0486.
:::

???
Dos minutos. El observado cuenta como un reparto más, arriba y abajo. Transición: ¿cómo se escribe esto en el informe?

## Ante un p junto al umbral, en este orden {fuente="Sección 2 del capítulo"}

::: flujo
1. **Exacto** — si se puede enumerar, calcúlelo
2. **Más réplicas** — si no, muchas más
3. **Efecto** — en cualquier caso, con su intervalo
:::

???
La semilla se declara antes y no se cambia para buscar otro resultado. Transición: una frase para llevarse.

## Un p de 0,047 y uno de 0,052 dicen casi lo mismo de los datos {.idea}

Informe el efecto y su intervalo: B superó a A en 8 unidades (95 %: 0,2 a 15,8), p exacto 0,049.

???
Es el R7 de la sección 2. No se menciona la semilla que «dio», porque no hizo falta ninguna. No presentar 0,05 como frontera. Transición: la semilla no sirve si cambian las versiones.

## renv anota las versiones; no instala R {columnas=3:2 fuente="Posit (2025), Infrastructure y Caveats"}

```r En su proyecto
renv::init()      # una vez, al empezar
renv::snapshot()  # al agregar un paquete
renv::restore()   # quien descarga la carpeta
```

|||

- `renv.lock` guarda la versión de R, los repositorios y cada paquete
- Un proyecto que solo pide `coin` anota 15
- Mantener estable la máquina es un problema aparte

???
Los otros 14 son dependencias de coin. Para la máquina, la documentación nombra Docker como opción. Python queda para la casa: entorno virtual y conda. Transición: ya se puede reproducir; ahora, la carpeta.

# Carpetas y git {seccion=sec3}

> Borra un archivo con una clave y vuelve a guardar. ¿La clave desapareció?

## Cada cosa en su sitio: datos originales, código y resultados aparte {fuente="Wilson et al. (2017), recomendaciones 1a y 4a a 4d"}

```text La plantilla del proyecto {resaltar=4-6}
proyecto/
  LEAME.md          qué instalar y qué orden corre todo
  plan.md           lo decidido antes de calcular
  datos/            originales, que ningún programa modifica
  codigo/           programas y el informe.qmd
  resultados/       todo lo que se puede volver a generar
  _quarto.yml       desde dónde se buscan los archivos
  renv.lock         o environment.yml
  bitacora_ia.md    peticiones y verificaciones
  .gitignore        lo que no se guarda en git
```

???
Descargar la plantilla y compilarla en vivo. Transición: separar código y datos tiene un tropiezo.

## El informe en codigo/ no encuentra datos/: dos líneas lo arreglan {columnas=1:1}

```shell La ruta que falla
quarto render codigo/informe.qmd
#> ! no se puede abrir
#>   la conexión
```

|||

```yaml _quarto.yml
project:
  execute-dir: project
```

???
Sin _quarto.yml las rutas se buscan desde la carpeta del .qmd. Nunca escribir la ruta completa de su computador. Transición: la historia de la carpeta.

## Cinco órdenes guardan la historia de la carpeta {fuente="Sandve et al. (2013), regla 4"}

::: flujo {.paso}
1. **init** — crear, una vez
2. **status** — ver qué hay sin guardar
3. **add** — escoger
4. **commit** — guardar con un mensaje
5. **log** — leer la historia
:::

???
Antes del primer commit hay que dar nombre y correo, o git se detiene con «Please tell me who you are». Leer git status -uall archivo por archivo y no agregar todo a ciegas. Para el equipo: remote, push, clone y pull, en la sección 3. Transición: veamos qué recuerda git.

## git recupera lo que usted ya borró {columnas=3:2}

```shell Repositorio de juguete {resaltar=5-6}
git log --format=%s
#> Quita la clave
#> Plan antes de calcular
# clave.txt ya no está entre los archivos
git show HEAD~1:clave.txt
#> TOKEN=abc123-ficticio
```

|||

- Cada commit es una foto completa
- `git rm` la quita de hoy en adelante
- `.gitignore` solo evita agregar lo que aún no se sigue

???
El programa completo, que no usa su configuración de git, está en la sección 3. Con --cached, git rm conserva el archivo en el disco. Transición: un compañero dice que ya lo arregló.

## «Ya la borré y el último commit no la tiene». ¿Qué hace primero? {.pregunta etiqueta="R8 · Convenza"}

::: respuesta
**Anular la clave** en el servicio que la emitió. Después, pedir ayuda para limpiar la historia: quien clonó ya la tiene.
:::

???
Que lo argumenten en parejas. Limpiar sin anular no alcanza. Transición: con un dato personal no hay nada que anular.

## Una clave se anula; un dato personal, no {.idea}

Ponga lo que no se publica en `datos/privado/` y en `.gitignore` antes del primer commit.

???
Si ya subió datos: repositorio en privado, avisar al docente y a quien responde por los datos, y pedir ayuda. Las copias ajenas pueden conservarlos. Transición: ¿qué más lleva datos sin que se note?

## Las salidas también llevan datos {columnas=2:3}

- El HTML compilado
- Cuadernos con resultados guardados
- `.RData` y carpetas de caché

|||

```text Un .gitignore para empezar
datos/privado/
resultados/*
.Renviron
*.env
.Rhistory
.RData
*_files/
*_cache/
/.quarto/
__pycache__/
```

???
Los microdatos del DANE se quedan fuera del repositorio; solo se publican agregados con su cita. No pegar filas con datos de personas en un asistente. Transición: la carpeta ya está; falta el orden de las decisiones.

## En equipo: una copia en línea y cuatro órdenes {columnas=3:2}

```shell Compartir
git remote add origin URL   # quien lo creó
git push -u origin main
git clone URL               # los demás, una vez
git pull                    # antes de empezar a trabajar
git push                    # después de cada commit
```

|||

- Un repositorio privado y vacío en GitHub o GitLab
- La guía pide historia con aportes de cada integrante

???
En lugar de URL va la dirección del repositorio. Antes del primer push, leer git status -uall y revisar el .gitignore. Transición: la carpeta ya está; falta el orden de las decisiones.

# Del análisis a la decisión {seccion=sec4}

> Tres métodos, el p más pequeño y una pregunta hecha a la medida. ¿Qué falló?

## Todos los capítulos siguieron el mismo camino

::: flujo {.paso}
1. **Pregunta**
2. **Escala y diseño**
3. **Prueba o estimador**
4. **Efecto e intervalo**
5. **Límites**
:::

> Con varios contrastes, falta además contarlos y ajustar (capítulo 9).

???
Abrir el selector de prueba de la sección 4 y recorrerlo con el proyecto de un equipo. Transición: el camino permite escoger mal si se recorre al revés.

## Los mismos datos permiten tres p-valores defendibles

| Prueba exacta sobre los dos grupos | p |
|---|---:|
| Permutación de medias | 0,049 |
| Mann-Whitney | 0,066 |
| Mediana (arriba o abajo) | 0,18 |

> Ninguna cuenta está mal: cada prueba mira otra cosa.

???
Son los dos grupos ilustrativos de la sección 2. Quien corre las tres y cuenta solo la primera presenta como evidencia lo que fue una elección. Transición: ¿cómo se evita?

## Escriba el plan y guárdelo en un commit antes de calcular {columnas=1:1}

- Pregunta y medida principal
- Unidad de análisis
- Método y dirección
- Qué se hará con los faltantes

|||

::: warn El commit no es una prueba
La fecha la pone el computador de quien lo hace. Sirve para que el equipo no se engañe y para mostrar el orden.
:::

???
Lo decidido después se puede hacer y se declara como tal. Pedir a cada equipo que diga su medida principal en una frase. Transición: ordenemos el camino completo.

## Ordene: compilar en otro equipo, plan, pregunta, verificar, correr, revisar el diseño {.pregunta etiqueta="R5 · Secuencia"}

::: respuesta
Pregunta, diseño y dependencia, plan en un commit, análisis desde los originales, segunda vía y compilar en otro computador.
:::

???
La pregunta manda sobre el método, y la prueba de compilación necesita algo ya verificado. Transición: un ejemplo de punta a punta.

## El informe modelo: cesáreas por régimen dentro de cada departamento {fuente="DANE, Estadísticas Vitales 2024, agregados propios · www.dane.gov.co"}

```r Lo esencial del análisis {resaltar=2-3}
dif <- c_$pct - s$pct      # mismo departamento, mismo renglón
w <- wilcox.test(dif, exact = TRUE, conf.int = TRUE)
boot <- replicate(100000, median(sample(dif, replace = TRUE)))
median(dif)
#> 11.1     (IC bootstrap 95 %: 8.8 a 16.6)
#> Hodges-Lehmann 11.9   (IC 95 %: 9.5 a 14.4)
```

???
Recortado de la sección 4; antes va set.seed(2027). Entran los 25 departamentos con 100 nacidos o más en cada casilla. El informe completo está en la plantilla. Un equipo no puede repetir estos datos. Transición: las siete partes.

## Un informe tiene siete partes {fuente="Guía del proyecto"}

::: tarjetas {columnas=4}
### Pregunta
En términos de quien la hace.
### Datos
Población, escalas, dependencia, faltantes.
### Método
Contra una alternativa, con supuestos.
### Resultados
Efecto e incertidumbre.
### Comprobación
Segunda vía y sensibilidad.
### Límites
Lo que no se puede afirmar.
### IA y fuentes
Declaración y referencias.
:::

???
En el modelo nada se decidió antes de ver los datos, porque ya se habían analizado en el curso, y el informe lo dice. Transición: la comprobación encontró algo.

## La segunda vía encontró un intervalo distinto

| Extremo inferior del intervalo | R | Python |
|---|---:|---:|
| Con 10 000 remuestras | 8,8 | 9,5 |
| Con 100 000 remuestras | 8,8 | 8,8 |

> Fue un sorteo poco común de esa semilla. Sin la segunda vía no se habría visto.

???
La primera versión del capítulo usaba 10 000. La prueba del signo, que no pide simetría, llega a la misma conclusión: es la sensibilidad. Transición: ¿qué no dicen estos números?

## Explique «11,1 puntos (8,8 a 16,6)» y diga dos cosas que no permite concluir {.pregunta etiqueta="R7 · Interpretación"}

::: respuesta
En el departamento típico el contributivo supera al subsidiado en unos 11 puntos; son compatibles diferencias típicas de unos 9 a 17. No dice que el 95 % de los departamentos esté ahí, ni que cambiar de régimen cambie la probabilidad de una cesárea.
:::

???
Tres minutos por escrito, para alguien sin fórmulas. Límites: es un registro, cada departamento pesa igual, nada se concluye sobre los pequeños y tratar las 25 diferencias como independientes es un supuesto. Transición: ¿y si parte de esto lo escribió una herramienta?

# Declarar la IA {seccion=sec5}

> «Se usó IA para mejorar el trabajo». ¿Corrigió la ortografía o escogió la prueba?

## El nivel de cada entrega lo fija el docente {fuente="Perkins et al. (2024), figura 1, p. 9"}

| Nivel AIAS | En este curso significa |
|---|---|
| 1 · No AI | Sin asistencia de IA |
| 2 · AI Planning | IA para explorar y planear; el trabajo es suyo |
| 3 · AI Collaboration | IA como ayuda; usted la verifica |
| 4 · Full AI | La IA ejecuta; usted dirige y evalúa |
| 5 · AI Exploration | Usos nuevos, diseñados con el docente |

???
Si el nivel no está escrito, se pregunta antes. La defensa es sin IA. Transición: sea cual sea el nivel, queda registro.

## Verificar es hacer algo que habría podido fallar {columnas=3:2}

```r Propuesta: «dos grupos, Mann-Whitney»
wilcox.test(c_, s)$p.value
#> 0.0066
identical(deptos_contributivo,
          deptos_subsidiado)
#> TRUE
wilcox.test(c_, s, paired = TRUE,
            exact = TRUE)$p.value
#> 6e-08
```

|||

- Los dos porcentajes son del mismo departamento
- La bitácora anota qué se pidió, recibió, aceptó, cambió y cómo se verificó

???
Código abreviado: deptos_contributivo y deptos_subsidiado resumen los dos vectores de nombres de la sección 5. Que las dos lecturas rechacen no hace correcta la primera. Transición: audítenlo ustedes.

## ¿En qué línea falla el análisis que propuso el asistente? {.pregunta etiqueta="R3 · Audita a la IA"}

```r Comparar los regímenes dentro de cada departamento
d <- read.csv("datos/cesareas_departamento_regimen_2024.csv")
d$pct <- 100 * d$cesareas / d$nacidos
con <- d$pct[d$regimen == "contributivo"]
sub <- d$pct[d$regimen == "subsidiado"]
efecto <- median(con) - median(sub)
res <- wilcox.test(con, sub)
cat(sprintf("diferencia %.1f, p = %.2g\n", efecto, res$p.value))
```

::: respuesta
En `wilcox.test(con, sub)`: **dependencia ignorada**. Cada departamento aporta los dos porcentajes; van las diferencias.
:::

???
La línea del efecto tiene el mismo origen, pero restar dos medianas es una cuenta válida que responde otra pregunta. Transición: ahora dos declaraciones.

## La fila de la bitácora deja ver la decisión {fuente="Ejemplo ilustrativo"}

| Columna | Qué se anotó |
|---|---|
| Petición | ¿Qué prueba uso para los dos regímenes? |
| Recibido | «Dos grupos: Mann-Whitney» |
| Aceptado | El cálculo del porcentaje |
| Cambiado | Se pasó a rangos con signo |
| Verificación | Los dos renglones son el mismo departamento, en el mismo orden |

???
El p cambió de 0,007 a 0,00000006 sin tocar un dato. Va en bitacora_ia.md. Transición: de la bitácora sale la declaración.

## ¿Cuál declaración permite evaluar el trabajo? {.pregunta etiqueta="R4 · Comparación"}

::: tarjetas {columnas=2}
### Declaración A
Se usó un asistente (nivel 3) para proponer la prueba, escribir código, hacer la gráfica y corregir el texto. Todo fue revisado con cuidado por los autores, que responden por el informe.
### Declaración B
Un asistente propuso la prueba y el código de la gráfica (nivel 3). Rechazamos la prueba: eran parejas. Las cifras se ejecutaron en R y en Python. Detalle: bitacora_ia.md. Respondemos por todo el informe.
:::

::: respuesta
La B: dice qué hizo la IA y cómo se comprobó.
:::

???
Ilustrativas, sobre el mismo trabajo. La A enumera más usos, pero no dice qué se aceptó ni cómo se revisó. El ICMJE, por analogía con revistas médicas: declarar el uso y cómo, sin IA como autora. Transición: hay algo que la IA hace con soltura.

## El borrador cita «Ramírez y Ortiz (2019, p. 44)» y nadie abrió la fuente. ¿Se entrega? {.pregunta etiqueta="R3 · Audita a la IA"}

::: respuesta
No. La obra es ficticia, inventada para este ejercicio. Aun si existiera, habría que haber leído esa página.
:::

???
Una cita inventada se ve igual que una real. Una sola fuente falsa pone en duda todo el informe y se trata según el reglamento. Transición: la responsabilidad es de ustedes.

## Quien entrega responde por todo, también por lo que hizo la herramienta {.idea fuente="ICMJE (2026), sección II.A.4"}

Declare qué hizo, qué aceptó, qué cambió y cómo lo comprobó.

???
Cierra la sección. Transición: responder incluye poder explicarlo en voz alta.

# Defender {seccion=sec6}

> Le piden cambiar un supuesto delante del grupo. ¿Puede decir qué pasaría?

## Se evalúa si la respuesta se sostiene

- Una pregunta que le importe a alguien, con datos reales y permiso de uso
- No cuenta que el método sea vistoso ni que el resultado sea «significativo»
- Los datos no repiten los de los capítulos, los talleres ni los casos

???
La guía del proyecto trae las condiciones completas y los criterios. Transición: cuándo se entrega cada cosa.

## Las cuatro entregas del proyecto {fuente="Guía del proyecto"}

| Entrega | Cuándo | Qué contiene |
|---|---|---|
| 1. Pregunta y datos | Semana 8 | Una página: pregunta, unidad, variables, origen, permiso y dos riesgos |
| 2. Plan y borrador | Aprobada la entrega 1 | `plan.md` y un `.qmd` que compila con los datos |
| 3. Informe final | Antes de sustentar | La carpeta completa |
| 4. Defensa | Semanas de sustentación | 15 minutos por equipo |

???
Equipos de dos o tres. Las fechas exactas, el lugar de entrega y el porcentaje en la nota los fija el docente. Informe de máximo 8 páginas sin contar el código, con al menos dos clases de métodos del curso. Antes de entregar, otro equipo descarga la carpeta y anota qué falló. Transición: cómo es la defensa.

## Cómo funciona la defensa: 8 minutos de exposición y 7 de preguntas {fuente="Guía del proyecto"}

- Al menos una pregunta para cada integrante
- Cualquiera debe poder explicar cualquier parte
- Le pueden pedir ejecutar algo, cambiar un supuesto o hacer una cuenta a mano
- Sin asistencia de IA
- «No lo sé, y lo averiguaría así» es una respuesta válida

???
La defensa es individual aunque el informe sea de equipo. Ensayar antes: cada integrante explica una parte que no hizo. Transición: una pregunta, dos respuestas.

## «¿Qué pasa si las diferencias no son simétricas?» ¿Cuál respuesta sirve? {.pregunta etiqueta="Ensayo de defensa"}

**A.** «Usamos rangos con signo porque es no paramétrica y no tiene supuestos».

**B.** «La prueba dejaría de hablar solo del centro. Corrimos la del signo, que no pide simetría: las 25 diferencias son positivas y la conclusión no cambia».

::: respuesta
La B nombra el supuesto y dice qué se comprobó. La A recita y además es falsa.
:::

???
Ejemplo ilustrativo sobre el informe modelo. Transición: preguntas para ensayar.

## Ensaye con su propio informe

::: tarjetas
### Diseño y pruebas
¿Qué se sorteó y qué no? ¿Qué hipótesis contrasta su prueba?
### Curvas y ajuste
¿Qué no demuestra un ajuste que no se rechaza?
### Predicción
¿Qué promete su intervalo y a quién no le sirve?
:::

> «El intervalo es ancho porque hay 12 casos en ese grupo» dice más que «hay limitaciones».

???
La lista completa de la sección 6 recorre los capítulos 1 a 15. Diez minutos: cada equipo se pregunta entre sí. Transición: volvamos a la pregunta del comienzo.

## Sí, obtiene las mismas cifras, si cada una se puede volver a producir {.cierre}

- Las cifras salen del código y la carpeta se compila en otro computador
- Semilla y versiones quedan registradas; git no lleva lo que no se publica
- El plan se escribe antes de mirar y lo que cambió se declara
- La IA se declara y se comprueba; usted responde y lo explica
- Para esta semana: Taller 16 y la prueba de compilación con otro equipo

???
Volver a lo que cada equipo anotó al principio y preguntar qué va a corregir primero. Reproducir no prueba que la conclusión sea cierta: eso depende del diseño.
