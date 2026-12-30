# Material HTML — Estadística No Paramétrica

Cada capítulo es **un archivo HTML autocontenido**: se abre con doble clic, sin servidor ni
instalación. React, Tailwind, Plotly, Prism y MathJax se cargan desde CDN, así que hace falta
conexión la primera vez. Si el CDN de Tailwind no responde, se usa la copia de `_vendor/`.

## Estructura

```
Material html/
├── NN_ENP_*.html             los dieciséis capítulos
├── _vendor/                  copia local de Tailwind
├── _fuentes/
│   ├── referencias.json      exportación de Zotero (no se edita a mano)
│   ├── apa-es.csl            estilo APA 7 en español
│   ├── afirmaciones/NN.yaml  registro público de lo leído, sin los extractos
│   └── POLITICA_DE_FUENTES.md
└── _plantilla/
    ├── np-base.html          PLANTILLA GENERADA (no se edita a mano)
    ├── np-head.html · np-core-base.jsx · np-core-extra.jsx · np-demo.jsx     sus fuentes
    ├── ensamblar.py          fuentes → np-base.html
    ├── migrar.py             plantilla → capítulos
    ├── verificar.py          veinticuatro reglas
    ├── ejecutar_salidas.py   ejecuta R y Python y contrasta lo declarado
    ├── sonda_navegador.mjs   recorre el capítulo en Chrome, en seis modos
    ├── estampar_referencias.py · exportar_zotero.py · registrar_afirmaciones.py · fuentes.py
    ├── comprobar_fuentes.js · comprobar_cifras.js · comprobar_jsx.js
    └── pruebas_fuentes/      obras ficticias y negativas.py
```

## Flujo de trabajo

**Capítulo nuevo:** copiar `_plantilla/np-base.html`, cambiar `CONFIG` y reemplazar las
secciones. El bloque entre `NP-CORE INICIO` y `NP-CORE FIN` **no se toca**.

**Componente compartido:** editar su fuente en `_plantilla/`, ensamblar y estampar. `migrar.py`
no estampa el `<head>` y deja en el pie el enlace de ejemplo (`00_ENP_Anterior.html`): después de
estampar, reconstruir los 16 con `construir_capitulo.py NN`, que corrige las dos cosas.

```bash
python3 "Material html/_plantilla/ensamblar.py"
python3 "Material html/_plantilla/migrar.py"
python3 "Material html/_plantilla/verificar.py" --con-salidas
node "Material html/_plantilla/sonda_navegador.mjs" 375 "Material html/05_ENP_Dos_muestras_independientes.html"
```

La sonda tiene seis modos: `file`, `375`, `320`, `sin-almacen`, `sin-cdnjs`, `sin-tailwind`.
Un capítulo se da por revisado cuando pasa los seis.

Para comprobar la propia plantilla:

```bash
python3 "Material html/_plantilla/verificar.py" np-base.html --sin-cuota --con-salidas --fuentes "Material html/_plantilla/pruebas_fuentes"
```

### Las reglas de `verificar.py`

| # | Qué comprueba |
|---|---|
| 1 | **Deriva** — el bloque NP-CORE coincide byte a byte con `np-base.html` (SHA-256) |
| 2 | **Cuota de ejercicios** — la taxonomía R1…R9; R1, R3, R7 y R9 son obligatorios. Lo que está dentro de un `Plegable` no cuenta: es optativo. `--sin-cuota` mientras un capítulo está a medias |
| 3 | **Componentes sin definir** — todo `<Componente>` usado debe existir |
| 4 | **CodeTabs completos** — cada bloque trae `r` y `python`, esté el objeto en una constante o escrito en el sitio |
| 5 | **Motivación** — cada sección del `curriculum` abre con `<Motivacion>` |
| 6 | **Ejercicios multilingües** — si un ejercicio se presenta en los dos lenguajes, los trae los dos, y `DetectaError` no usa una `lineaCorrecta` fija |
| 7 | **Salida** — dentro del bloque, con `#>`; sin propiedades `salidas={...}` ni prefijos de otros cursos |
| 8 | **Texto por lenguaje** — un `DetectaError` multilingüe no cita «la línea N» en un `enunciado` fijo |
| 9 | **Salidas ejecutadas** — lo declarado tras `#>` es lo que el código produce. Se pide con `--con-salidas` |
| 10 | **Contraste** — ningún color por debajo de 3,0:1 sobre el fondo se usa como texto sin confirmar. Sale como **aviso** |
| 11 | **Enunciados** — ningún ejercicio pide construir un programa o un modelo desde cero |
| 12 | **Peso** — ningún capítulo pasa de 420 KB. Por encima, el capítulo se parte |
| 13 | **Longitud de las opciones** — la correcta no es la más larga en ninguna pregunta ni la más corta en más de un tercio, y mide entre 0,75 y 1,30 veces la media de sus distractores |
| 14 | **Posición de la correcta** — la letra en que sale tras el barajado está repartida: ninguna pasa de la mitad y ninguna falta. Se arregla moviendo la correcta de índice en el fuente |
| 15 | **Opciones completas** — toda opción declara `correcta`; una sin ella no la ven las reglas 13, 14 y 16 |
| 16 | **Marcas de forma** — ninguna marca señala a la correcta ni a un distractor, ni cuando la lleva una sola opción ni cuando le falta a una sola. Ver «Las opciones no se delatan por su forma» |
| 17 | **Emparejamiento** — la solución no se adivina por las filas. Ver «`Emparejamiento` no baraja la columna derecha» |
| 18 | **Clave citada existe** — toda clave de `Cita`, `Fuente`, `FichaNorma`, `ChartFrame fuente` y `ParaProfundizar` es literal, está en `_fuentes/referencias.json` y en la isla del capítulo, y ninguna está citada y recomendada a la vez |
| 19 | **Referencias exactas** — la isla trae lo citado y lo recomendado y nada más; un único `<Referencias />` en la última lección, y `<ParaProfundizar>` después de él |
| 20 | **Bloque al día** — la isla NP-REFS es la que `estampar_referencias.py` escribiría hoy: su `huella` (lo que entró) y su `sello` (lo que salió). Con `--con-pandoc` se vuelve a formatear |
| 21 | **Entrada verificable** — cada entrada de `referencias.json` tiene autor, título y DOI, ISBN o URL (con fecha de consulta si solo hay URL), y ningún campo fuera de la lista blanca. Una vez, no por capítulo; lo que falta para verificar es **aviso** en una entrada que nadie usa |
| 22 | **Figura sin fuente** — cada gráfica, tabla o diagrama dice de dónde salen sus datos. Sale como **aviso** |
| 23 | **Afirmación leída** — cada par clave–localizador citado tiene su fila en `_fuentes/afirmaciones/NN.yaml`, y el ancla de la fila sigue en el capítulo |
| 24 | **Entidad o norma sin cita** — el texto no nombra una entidad o una norma sin citarla ni declararla ilustrativa. Sale como **aviso** |
| 25 | **Figura sin título** — cada `ChartFrame` y `PasoAPaso` dice en `titulo` qué mirar. **Aviso**, y solo donde alguna figura del capítulo ya lo lleva |
| 26 | **Fórmula rota** — en `<Eq>{'…'}</Eq>` cada barra de LaTeX va doble; con una sola, JavaScript la borra |

Las reglas 22 y 24 necesitan Node con `@babel/core` y `@babel/preset-react` en global.

## Convenciones de autoría

### Toda sección abre con una motivación
Una **escena concreta** (personas, cifras, un plazo), la **tensión** que revela y el
**`gancho`**, la pregunta que la sección responde. Unas 80 palabras. Nunca «En esta sección
estudiaremos…». `Motivacion` pinta el cuerpo antes que el gancho: el cuerpo no puede remitir a él.

### Los dos lenguajes van en paralelo, y R abre
Toda propiedad con código admite `{ r, python }`. `lineaCorrecta` de `DetectaError` va **por
lenguaje**: el mismo fallo no cae en la misma línea. Para instrucciones cortas, `ins(python, r)`;
ojo, el orden de sus argumentos es Python primero.

### Cuando R y Python no coinciden
1. **Ejemplo pequeño:** se enumera completo y las dos pestañas **deben** coincidir.
2. **Función de librería con otras opciones por defecto:** se muestran las dos cifras y se explica
   la diferencia. Es contenido del curso.
3. **Montecarlo:** `set.seed(2027)` y `default_rng(2027)` no dan la misma secuencia. Cada lenguaje
   declara su cifra **con su error de simulación**, y el texto lo dice.

### Toda salida declarada se ejecutó
Va dentro del bloque, con `#>`, pegada a la instrucción que la produce. Todo bloque va en un
`CodeTabs`: R y Python comparten el prefijo, y fuera de él nada dice cuál ejecutar.

### Todo contraste lleva su efecto
Ningún p-valor va sin tamaño del efecto e incertidumbre. La suma de rangos no se presenta como
prueba de medianas salvo que se suponga la misma forma en los dos grupos.

### Los datos
Solo se publican **agregados** (`datos/*.csv`), con su cita y su SHA-256 en `MANIFIESTO.md`. Los
microdatos se quedan en `datos/privado/`: las condiciones del DANE prohíben reproducirlos.

### Paleta USTA
`primary` #3D008D · `secondary` #ED1E79 · `navy` #001A4D · `gold` #FDB913 · `teal` #0E7490. El
rosa como **texto** es `secondary-texto` (fondo claro) o `secondary-claro` (barra lateral). El
gold nunca va como texto sobre fondo claro. Un color ya revisado se calla con `contraste-ok`.

### Los ejercicios no piden construir desde cero
Se traza, se audita, se compara y se justifica. Programar es de los talleres (regla 11).

### Las opciones no se delatan por su forma

Quien no lee busca la opción que desentona, y la **regla 16** vigila seis formas de desentonar:
dos puntos, raya, punto y coma, cifra decimal, la coordinación «, y» y un conector causal
—porque, ya que, así que, de modo que, pues, dado que, puesto que—. El «Porque» con que abre la
respuesta a un «¿por qué…?» no cuenta. Cada marca se mira por los dos lados: falla si en más de
un tercio de las preguntas la única opción **con** la marca es la correcta, o es un distractor,
o si la única **sin** ella es la correcta, o es un distractor; y también si la marca es más
frecuente en las correctas que en los distractores, o al revés, por más de 0,35.

La pista cambia de disfraz cada vez que se cierra una: la correcta arrastró primero su
justificación (más larga), después un segundo tramo tras dos puntos y, más tarde, la
forma «afirmación, y consecuencia» frente a «afirmación, porque razón» en los distractores. El
arreglo **no es quitarle la marca a la correcta** sino repartirla: dársela a uno o dos
distractores y, si son los distractores los que la llevan —el conector—, dársela también a
alguna correcta. Sin forzar la gramática y sin tocar el enunciado, que es la semilla del
barajado de la regla 14. Después se mide el valor esperado exacto de cada estrategia de quien
no lee: por pregunta, la fracción de las opciones marcadas —o de las sin marcar— que es la
correcta, o 1/4 si no queda ninguna.

### Emparejar y ordenar
`Emparejamiento` **no baraja** la derecha: `solucion[i]` es el índice de la pareja de
`izquierda[i]`, y como mucho una puede caer en su propia fila (regla 17). Si la derecha son
cifras, que no vayan ordenadas. En `OrdenaPasos` la pista está siempre a la vista: que no cuente
el orden.

### Fórmulas
Se encogen solas hasta un 68 %. La que aun así no quepa a 360 px se parte en el fuente con
`aligned` o `gathered`. En `Derivacion`, `eq` recibe un `<Eq>`.

### Las fuentes se citan desde Zotero
La política está en [`_fuentes/POLITICA_DE_FUENTES.md`](_fuentes/POLITICA_DE_FUENTES.md).

```
Zotero ──exportar_zotero.py──▶ _fuentes/referencias.json          (CSL-JSON, lista blanca de campos)
capítulo <Cita k="…"/> ──estampar_referencias.py──▶ isla NP-REFS   (pandoc --citeproc, apa-es.csl, es-CO)
vault/Afirmaciones ──registrar_afirmaciones.py──▶ _fuentes/afirmaciones/NN.yaml
```

```jsx
<Cita k="clave" loc="p. 12" />              (Autor, 2024, p. 12)
<Cita k="clave" narrativa />                Autor (2024)
<Cita k="a; b" pre="véase" />               (véase A, 2019; B, 2024)
<FichaNorma … k="clave" loc="art. 5" />     la ficha cita su norma, con «Fuente: …» al pie
<ChartFrame … fuente={{ propia: true }} />  "clave", { k, loc }, { propia } o { ilustrativo }
<Fuente propia />                           debajo de una tabla
<Referencias />                             una vez, en la última lección
<ParaProfundizar k="a; b" />                lo que se recomienda sin citarlo, después de la lista
```

```bash
python3 "Material html/_plantilla/exportar_zotero.py" --coleccion "ENP Estadística No Paramétrica"
python3 "Material html/_plantilla/estampar_referencias.py"        # todos los capítulos
python3 "Material html/_plantilla/registrar_afirmaciones.py"      # lee el vault, no lo escribe
python3 "Material html/_plantilla/verificar.py"
```

La isla `NP-REFS` no se edita a mano. Después de tocar el circuito, correr
`pruebas_fuentes/negativas.py`.

## Componentes

| Componente | Uso |
|---|---|
| `Motivacion` | Apertura obligatoria de cada sección |
| **`RutaEsencial`** | Portada: tres ideas, qué leer primero, minutos de clase y horas (`clase`, `autonomas`) |
| **`Plegable`** | Lo que puede esperar: fórmulas largas, rarezas de versiones. `tipo="programa"` para software. **No se borra contenido: se pliega.** El cuestionario no pregunta por lo plegado |
| **`EstudieConIA`** | Un bloque por capítulo, después del cuestionario: `antes` y 2 o 3 `peticiones` con `titulo`, `texto` y `compruebe`. La comprobación lleva una cifra o un lugar del capítulo; no se nombra ningún producto |
| **`Cuadernos`** | Botones a los cuadernos del capítulo en Colab. Los genera `cuadernos.py NN --probar` desde los `CodeTabs` y `cuaderno.json`; se regeneran cada vez que cambia un programa. Los bloques que no son programas (un `.qmd`, órdenes de git) van en la lista `omitir` de `cuaderno.json` |
| `CodeTabs` | R y Python, con preferencia recordada |
| `Box` · `CalloutPro` · `Eq` · `Termino` | Avisos, fórmula, término con definición emergente |
| `Pipeline` · `Timeline` · `Tabs` · `Accordion` | Estructuras. `Accordion` recibe `{ titulo, contenido }` |
| **`FichaPrueba`** | Hipótesis, supuestos, escala, funciones, opciones por defecto y efecto. Sale de `Vault/Pruebas/` |
| **`SelectorPrueba`** | Árbol de decisión; `hasta={cap}` marca lo que aún no se ha visto |
| **`DistribucionNula`** | **R9** enumera los repartos de dos grupos (hasta 20 000); `estadistico`: `rangos` o `medias` |
| `Derivacion` · `Anatomia` · `TablaResultados` · `NivelIA` · `FichaNorma` | Fórmula paso a paso, piezas de una fórmula, salida con lectura por celda, nivel AIAS, norma o guía |
| `ChartFrame` + `usePlotly` | Gráfica; `titulo` dice qué mirar (una afirmación, no un tema) y `fuente`, de dónde salen los datos. Alturas que existen: `chart-h-320`, `360`, `400`, `420` y `520` |
| **`PasoAPaso`** | Animación con botones, solo cuando importa el orden: `titulo`, los pasos y una función que dibuja cada uno. Modelo: `SignosPasos` (cap. 4) |
| `TablaTraza` · `MCQ` · `DetectaError` · `Comparador` | **R1** · **R2** · **R3** · **R4** |
| `OrdenaPasos` · `Emparejamiento` · `Reto` · `Laboratorio` | **R5** · **R6** · **R7/R8** · **R9** (solo aritmética) |
| `Quiz` | Cuestionario. `justificacion` va en la **pregunta**; en `MCQ`, en la **opción** |
| `Cita` · `Fuente` · `Ilustrativo` · `Referencias` · `ParaProfundizar` | Circuito de citas |

`TIPOS_ERROR_NP` son los ocho tipos de error de R3. Se reutilizan con `IDX_ERROR`: si cada
ejercicio trajera sus propias opciones, la que suena al tema del capítulo sería casi siempre la
correcta.

### Los iconos del `curriculum` son una lista cerrada

Cada entrada del `curriculum` lleva un `icon:`, y ese nombre tiene que estar en el objeto
`Icons` de la librería. Si no está **no falla nada**: `renderIcon` devuelve `null` y
`SectionHeader` lo tolera, así que el icono no se dibuja y queda un hueco que solo se ve
mirando. Los disponibles son:

`BookOpen` · `Binary` · `Cpu` · `Calculator` · `Award` · `HelpCircle` · `TrendingUp` ·
`BarChart` · `Activity` · `Layers` · `Table` · `Clock` · `Bug` · `Scale` · `Sliders` ·
`ChevronLeft` · `ChevronRight`

Para añadir uno, se edita `np-core-base.jsx`, se regenera y se estampa. Dentro del contenido
—no en el `curriculum`— los iconos son de Font Awesome (`icon="fa-clock"` en `Motivacion`,
por ejemplo) y ahí la lista es la de la librería completa.

## El portal y la guía del proyecto

```bash
python3 "Material html/_plantilla/proyecto.py"   # proyecto/guia.md → guia.html; datos.md → datos.html; plantilla/ → plantilla.zip
python3 "Material html/_plantilla/portal.py"     # index.html, desde el CONFIG de cada capítulo
```

El portal termina con error si un enlace no existe. Se genera después de construir capítulos,
diapositivas y talleres.
