        /* ============================================================
           CONFIGURACIÓN DEL CAPÍTULO
           Al crear un capítulo nuevo, esto es lo único que cambia aquí
           arriba; el contenido va en las secciones de más abajo.
        ============================================================ */
        const CONFIG = {
            numero: '00',
            titulo: 'Plantilla base',
            subtitulo: 'Catálogo de componentes y guía de autoría del material',
            unidad: 'Referencia técnica',
            horas: 0,
            ra: 'RA— (plantilla)',
            contenidoSyllabus: 'No aplica — archivo de referencia técnica',
            temas: ['Componentes', 'Ejercicios R1–R9', 'Guía de autoría'],
            nivelIA: 1,
            storageKey: 'enp_cap00_plantilla',
            docente: 'Javier Mauricio Sierra',
        };

        /* ============================================================
           DATOS DE LA PLANTILLA
           Puntajes tipo Apgar ILUSTRATIVOS: nueve recién nacidos inventados.
           Van literales para que la plantilla no dependa de `datos/`; en
           los capítulos salen del archivo congelado (DANE o CDC/NCHS).

           ⚠️ Remuestreo en dos lenguajes: `set.seed(2027)` y
           `np.random.default_rng(2027)` NO producen la misma secuencia. Los
           ejemplos pequeños se ENUMERAN completos y las dos pestañas deben
           coincidir. Donde un capítulo simule, cada lenguaje declara su
           cifra con su error de simulación y el texto lo explica.
        ============================================================ */
        const POCAS = [6, 7, 7, 8];
        const VARIAS = [8, 8, 9, 9, 10];

        /* Coma decimal: en la prosa y en las gráficas la convención es la del
           español; dentro de un bloque de código se queda el punto. */
        const dec = (x, n = 2) => x.toFixed(n).replace('.', ',');

        /* ============================================================
           BLOQUES DE CÓDIGO
           Toda salida declarada tras `#>` está ejecutada: la comprobación
           9 de verificar.py corre estos bloques y compara.
        ============================================================ */
        const EJ_RANGOS = {
            r: `pocas  <- c(6, 7, 7, 8)       # Apgar, madres con pocas consultas
varias <- c(8, 8, 9, 9, 10)   # Apgar, madres con varias consultas

rangos <- rank(c(pocas, varias))   # los empatados comparten el rango medio
cat(rangos, "\\n")
#> 1 2.5 2.5 5 5 5 7.5 7.5 9
W <- sum(rangos[1:4])
cat("Suma de rangos de 'pocas':", W, "\\n")
#> Suma de rangos de 'pocas': 11`,
            python: `import numpy as np
from scipy.stats import rankdata

pocas = np.array([6, 7, 7, 8])        # Apgar, madres con pocas consultas
varias = np.array([8, 8, 9, 9, 10])   # Apgar, madres con varias consultas

rangos = rankdata(np.concatenate([pocas, varias]))   # los empatados comparten el rango medio
print(*[f"{x:g}" for x in rangos])
#> 1 2.5 2.5 5 5 5 7.5 7.5 9
W = rangos[:4].sum()
print(f"Suma de rangos de 'pocas': {W:g}")
#> Suma de rangos de 'pocas': 11`,
        };

        const EJ_NULA = {
            r: `rangos <- rank(c(6, 7, 7, 8, 8, 8, 9, 9, 10))
obs    <- sum(rangos[1:4])

nula <- combn(9, 4, function(i) sum(rangos[i]))   # todos los repartos posibles
extremos <- sum(abs(nula - mean(nula)) >= abs(obs - mean(nula)))

cat(sprintf("Repartos: %d, media: %.1f\\n", length(nula), mean(nula)))
#> Repartos: 126, media: 20.0
cat(sprintf("p exacto = %d/%d = %.4f\\n", extremos, length(nula), extremos / length(nula)))
#> p exacto = 6/126 = 0.0476`,
            python: `import numpy as np
from itertools import combinations
from scipy.stats import rankdata

rangos = rankdata([6, 7, 7, 8, 8, 8, 9, 9, 10])
obs = rangos[:4].sum()

nula = np.array([rangos[list(i)].sum() for i in combinations(range(9), 4)])   # todos los repartos posibles
extremos = np.sum(np.abs(nula - nula.mean()) >= abs(obs - nula.mean()))

print(f"Repartos: {len(nula)}, media: {nula.mean():.1f}")
#> Repartos: 126, media: 20.0
print(f"p exacto = {extremos}/{len(nula)} = {extremos / len(nula):.4f}")
#> p exacto = 6/126 = 0.0476`,
        };

        const EJ_DEFECTO = {
            r: `pocas  <- c(6, 7, 7, 8)
varias <- c(8, 8, 9, 9, 10)

prueba <- wilcox.test(pocas, varias)
cat(prueba$method, "\\n")
#> Wilcoxon rank sum exact test
cat(sprintf("p = %.4f\\n", prueba$p.value))
#> p = 0.0476`,
            python: `from scipy.stats import mannwhitneyu

pocas = [6, 7, 7, 8]
varias = [8, 8, 9, 9, 10]

for metodo in ["auto", "exact"]:
    p = mannwhitneyu(pocas, varias, method=metodo).pvalue
    print(f"{metodo}: p = {p:.4f}")
#> auto: p = 0.0327
#> exact: p = 0.0317`,
        };

        /* El bloque que audita el ejercicio R3: lo «escribió» un modelo de
           lenguaje y trae un error plantado. No lleva salida `#>` a
           propósito, y la comprobación 9 lo deja fuera por eso. */
        const IA_PAREO_MAL = {
            r: [
                '# Apgar de los mismos ocho recién nacidos',
                'minuto1 <- c(3, 4, 5, 6, 7, 8, 9, 6)',
                'minuto5 <- c(4, 6, 6, 7, 8, 9, 10, 8)',
                '',
                'prueba <- wilcox.test(minuto1, minuto5)',
                'cat(sprintf("p = %.3f\\n", prueba$p.value))',
            ],
            python: [
                'from scipy.stats import mannwhitneyu',
                '',
                '# Apgar de los mismos ocho recién nacidos',
                'minuto1 = [3, 4, 5, 6, 7, 8, 9, 6]',
                'minuto5 = [4, 6, 6, 7, 8, 9, 10, 8]',
                '',
                'prueba = mannwhitneyu(minuto1, minuto5)',
                'print(f"p = {prueba.pvalue:.3f}")',
            ],
        };

        /* ============================================================
           PORTADA
        ============================================================ */
        const PortadaSection = () => (
            <>
                <Motivacion icon="fa-ranking-star"
                    gancho="Este archivo no se estudia: se copia. Es el molde de los dieciséis capítulos, y lo que aquí quede mal se repite dieciséis veces.">
                    Dos salas de parto, nueve recién nacidos y una pregunta: ¿les va mejor a los de
                    una que a los de la otra? El puntaje Apgar va de cero a diez, pero nadie garantiza
                    que pasar de 6 a 7 valga lo mismo que pasar de 9 a 10. Promediarlo supone que sí.
                    Este curso trata de lo que se puede afirmar cuando no se quiere suponer tanto, y
                    de lo que cuesta no suponerlo.
                </Motivacion>

                <NivelIA nivel={CONFIG.nivelIA}
                    nota="El nivel se declara por capítulo y, dentro de él, por tipo de ejercicio. Esta plantilla lo muestra en el nivel 1 porque su contenido es de referencia." />

                <CalloutPro tema="tip" titulo="Cómo se usa esta plantilla"
                    subtitulo="Copiar, cambiar CONFIG, reemplazar las secciones">
                    <p>
                        Un capítulo nuevo nace copiando <span className="inline-code">np-base.html</span>,
                        cambiando el objeto <span className="inline-code">CONFIG</span> de arriba y
                        reemplazando estas secciones por el contenido real. El bloque delimitado por
                        <span className="inline-code">/* === NP-CORE INICIO === */</span> …
                        <span className="inline-code">/* === NP-CORE FIN === */</span> <strong>no se
                        toca</strong>: se genera con <span className="inline-code">ensamblar.py</span> y
                        se estampa con <span className="inline-code">migrar.py</span>. La comprobación 1
                        del verificador lo compara byte a byte para detectar una edición manual.
                    </p>
                </CalloutPro>

                <Box type="warn" label="Los dos lenguajes van en paralelo, siempre">
                    Cada bloque de código trae R y Python, y abre en R. Cuando los dos dan cifras
                    distintas para la misma prueba, la diferencia se muestra y se explica: es
                    contenido del curso. La comprobación 4 falla si un bloque trae uno solo.
                </Box>

                <Pipeline steps={[
                    { title: 'Pregunta', desc: 'Qué se quiere saber y de qué población' },
                    { title: 'Diseño', desc: 'Independientes, pareados o en bloques' },
                    { title: 'Escala', desc: 'Nominal, ordinal o numérica' },
                    { title: 'Prueba', desc: 'Con sus supuestos declarados' },
                    { title: 'Efecto', desc: 'Tamaño e incertidumbre, no solo el p-valor' },
                ]} />
            </>
        );

        /* ============================================================
           SECCIÓN 1 — COMPONENTES DE CONTENIDO
        ============================================================ */
        const Seccion1 = () => {
            usePlotly('demo-rangos',
                () => {
                    const z = [...POCAS, ...VARIAS], rg = rangosMedios(z);
                    const serie = (ini, fin, nombre, color, simbolo) => ({
                        x: z.slice(ini, fin), y: rg.slice(ini, fin), type: 'scatter', mode: 'markers', name: nombre,
                        marker: { color, size: 15, symbol: simbolo, opacity: 0.75, line: { color: '#fff', width: 1 } },
                        hovertemplate: 'Apgar %{x}, rango %{y}<extra></extra>',
                    });
                    return [serie(0, 4, 'Pocas consultas', '#BE185D', 'circle'), serie(4, 9, 'Varias consultas', '#3D008D', 'diamond-open')];
                },
                () => ({
                    margin: { t: 30, r: 20, b: 45, l: 45 }, separators: ',.',
                    xaxis: { title: 'Puntaje Apgar', dtick: 1, zeroline: false },
                    yaxis: { title: 'Rango en la muestra conjunta', range: [0, 10], zeroline: false },
                    legend: { orientation: 'h', y: 1.14 },
                }), []);

            return (
                <>
                    <Motivacion icon="fa-layer-group"
                        gancho="Un componente mal elegido no rompe nada: solo hace que el estudiante lea peor, y eso no sale en ningún error de consola.">
                        Dos capítulos explican lo mismo. En uno, la fórmula de la suma de rangos aparece
                        suelta en medio de un párrafo; en el otro va destacada, con el término definido
                        al pasar el cursor y su derivación plegable al lado. El contenido es idéntico.
                        La diferencia la nota el estudiante a las once de la noche, cuando ya no tiene
                        a quién preguntarle.
                    </Motivacion>

                    <h3>Fórmulas y términos</h3>
                    <p>
                        A los valores repetidos se les asigna el <Termino def="Promedio de las posiciones que ocuparían los valores empatados si se pudieran ordenar. Tres valores empatados en las posiciones 4, 5 y 6 reciben los tres el rango 5.">rango
                        medio</Termino>. El estadístico de la suma de rangos del primer grupo, de
                        tamaño <em>m</em>, es:
                    </p>
                    <Eq>{'$$W = \\sum_{i=1}^{m} R_i$$'}</Eq>
                    <p>
                        Los términos técnicos van en español, con el nombre en inglés entre paréntesis
                        <strong> la primera vez de cada capítulo</strong> cuando así aparece en las
                        funciones o en la documentación.
                    </p>

                    <h3>Código en R y en Python</h3>
                    <p>
                        La salida se escribe <strong>dentro</strong> del bloque, con el
                        prefijo <span className="inline-code">#&gt;</span>, pegada a la instrucción que la
                        produce. Copiar el bloque entrega un guion ejecutable.
                    </p>
                    <CodeTabs titulo="Rangos medios y suma de rangos" bloques={EJ_RANGOS}
                        nota="Datos ilustrativos. Los dos lenguajes dan la misma cifra porque los datos son literales." />

                    <h3>Gráficas</h3>
                    <p>
                        Una gráfica y el bloque que la respalda llevan las <strong>mismas
                        cifras</strong>. Las series se embeben decimadas, con 1500 puntos como máximo, y
                        un capítulo que pase de 420 KB se parte. Lo comprueba la regla 12.
                    </p>
                    <ChartFrame id="demo-rangos" height="chart-h-320" fuente={{ ilustrativo: true }}
                        caption="Datos ilustrativos. Los tres puntajes de 8 comparten el rango 5, aunque pertenezcan a grupos distintos." />

                    <Box type="danger" label="Toda salida declarada debe haberse ejecutado">
                        La comprobación 9 extrae estos bloques, los corre en R y en Python, y compara
                        su salida real con la declarada. Un número equivocado no se ve en pantalla: se
                        lee como cualquier otro.
                    </Box>

                    <h3>Estructuras de contenido</h3>
                    <Accordion items={[
                        {
                            titulo: '¿Qué se pierde al pasar de valores a rangos?',
                            contenido: 'La distancia. Los rangos conservan quién va antes y quién después, no por cuánto. Con un puntaje cuyas distancias no significan nada claro, esa pérdida es pequeña; con un peso en gramos, puede ser grande.',
                        },
                        {
                            titulo: '¿Por qué no llamar «prueba de medianas» a la suma de rangos?',
                            contenido: 'Porque puede rechazar con dos medianas iguales. Compara si un grupo tiende a valores mayores que el otro; hablar de medianas exige suponer además que las dos distribuciones tienen la misma forma y solo se desplazan.',
                        },
                    ]} />
                </>
            );
        };

        /* ============================================================
           SECCIÓN 2 — LOS NUEVE TIPOS DE EJERCICIO
        ============================================================ */
        const Seccion2 = () => (
            <>
                <Motivacion icon="fa-clipboard-question"
                    gancho="Un ejercicio que se resuelve leyendo la sección anterior en diagonal solo mide que el estudiante sabe buscar.">
                    Pedirle el p-valor a un programa toma una línea, y a un modelo de lenguaje, una
                    frase. Ninguno de los dos avisa si la prueba no correspondía al diseño. Por eso
                    aquí no se pide escribir programas, que es tarea de los talleres: se traza, se
                    audita, se compara y se justifica.
                </Motivacion>

                <TablaTraza
                    titulo="R1 · Asigne los rangos a mano"
                    enunciado={<>Los nueve puntajes ya están ordenados. Complete el rango medio de cada valor distinto y la suma de rangos acumulada del grupo «pocas consultas».</>}
                    codigo={EJ_RANGOS}
                    columnas={[
                        { clave: 'valor', titulo: 'Apgar' },
                        { clave: 'veces', titulo: 'Posiciones' },
                        { clave: 'rango', titulo: 'Rango medio' },
                        { clave: 'enA', titulo: 'Casos en «pocas»' },
                        { clave: 'suma', titulo: 'Suma acumulada' },
                    ]}
                    filas={[
                        { valor: '6', veces: '1', rango: '1', enA: '1', suma: '1' },
                        { valor: '7', veces: '2 y 3', rango: '2.5', enA: '2', suma: '6' },
                        { valor: '8', veces: '4, 5 y 6', rango: '5', enA: '1', suma: '11' },
                        { valor: '9', veces: '7 y 8', rango: '7.5', enA: '0', suma: '11' },
                        { valor: '10', veces: '9', rango: '9', enA: '0', suma: '11' },
                    ]}
                    ocultas={['rango', 'suma']}
                    pista="El rango medio es el promedio de las posiciones. Para la suma, multiplique ese rango por los casos que hay en «pocas»."
                />

                <Ejercicio tipo="R2">
                    <MCQ
                        pregunta="Si a los nueve puntajes se les aplica una transformación estrictamente creciente, como elevarlos al cuadrado, ¿qué le ocurre a la suma de rangos W?"
                        opciones={[
                            { texto: 'Se conserva, sea cual sea la muestra.', correcta: true, justificacion: 'La transformación conserva el orden y los empates, y W solo depende de ellos.' },
                            { texto: 'Aumenta, porque los valores son mayores.', correcta: false },
                            { texto: 'Cambia en la misma proporción que la media.', correcta: false },
                            { texto: 'Solo se conserva si la transformación es lineal.', correcta: false },
                        ]}
                    />
                </Ejercicio>

                <DetectaError
                    titulo="R3 · Audita a la IA"
                    enunciado="Se le pidió a un modelo de lenguaje que comparara el Apgar al minuto y a los cinco minutos de los mismos ocho recién nacidos. El código corre sin errores. Señale la línea defectuosa y clasifique el error."
                    lineas={IA_PAREO_MAL}
                    lineaCorrecta={{ r: 5, python: 7 }}
                    tipos={TIPOS_ERROR_NP}
                    tipoCorrecto={IDX_ERROR.dependencia}
                    explicacion="Cada recién nacido aporta dos medidas, así que las muestras están pareadas. La función elegida es la de dos grupos independientes y mezcla lo que cambia cada niño con lo que distingue a un niño de otro. Corresponde una prueba para pares: en R, la misma función con paired = TRUE; en Python, wilcoxon."
                    impacto="Los ocho puntajes suben. Con los pares respetados, la prueba de rangos con signo da p = 0,008. Tratados como independientes, el código de la IA da un p-valor mayor que 0,2 en los dos lenguajes, y el informe diría que no hay evidencia de cambio."
                />

                <Comparador
                    titulo="R4 · Un valor mal digitado"
                    enunciado={<>Ambas versiones comparan los dos grupos. Alguien digita 100 en lugar del puntaje 10, que era el mayor de la muestra.</>}
                    a={{
                        etiqueta: 'A · Diferencia de medias',
                        codigo: {
                            r: `mean(varias) - mean(pocas)`,
                            python: `np.mean(varias) - np.mean(pocas)`,
                        },
                        nota: 'Usa la magnitud de cada valor.',
                    }}
                    b={{
                        etiqueta: 'B · Suma de rangos',
                        codigo: {
                            r: `sum(rank(c(pocas, varias))[1:4])`,
                            python: `rankdata(np.concatenate([pocas, varias]))[:4].sum()`,
                        },
                        nota: 'Usa solo el orden.',
                    }}
                    pregunta="¿Qué le hace el error de digitación a cada versión?"
                    opciones={[
                        { texto: 'Mueve A de 1,8 a 19,8 y deja B igual.', correcta: true, justificacion: 'El valor ya era el mayor de la muestra: sigue teniendo el rango 9. Si el error hubiera caído en otro dato, B sí podría cambiar.' },
                        { texto: 'Mueve las dos en la misma proporción.', correcta: false },
                        { texto: 'No afecta a ninguna, y por eso el error no importa.', correcta: false },
                    ]}
                />

                <OrdenaPasos
                    titulo="R5 · Ordene una prueba de permutación"
                    enunciado="Reconstruya el orden de una prueba de permutación para dos grupos independientes."
                    pasos={[
                        'Fijar la hipótesis nula, la alternativa y el estadístico antes de mirar los datos',
                        'Calcular el estadístico con las etiquetas observadas',
                        'Repartir las etiquetas de todas las maneras posibles',
                        'Recalcular el estadístico en cada reparto',
                        'Contar los repartos tan extremos como el observado',
                        'Reportar la proporción junto con un tamaño del efecto',
                    ]}
                    pista="Si el estadístico se elige después de ver los datos, la proporción final deja de ser un p-valor válido."
                />

                <Emparejamiento
                    titulo="R6 · Cada situación con su prueba"
                    enunciado="Relacione cada diseño con la prueba que le corresponde."
                    etiquetaIzq="Situación"
                    etiquetaDer="Prueba"
                    izquierda={[
                        'Dos grupos independientes y un puntaje ordinal',
                        'El mismo grupo, medido antes y después',
                        'Cuatro hospitales independientes, sin orden previsto',
                        'Los mismos departamentos, medidos en cinco años',
                    ]}
                    derecha={[
                        'Friedman',
                        'Mann-Whitney-Wilcoxon',
                        'Rangos con signo de Wilcoxon',
                        'Kruskal-Wallis',
                    ]}
                    solucion={[1, 2, 3, 0]}
                />

                <Ejercicio tipo="R7">
                    <Reto titulo="R7 · Qué significa este p-valor">
                        <p>
                            La comparación de los nueve recién nacidos dio p = 0,048, y en el 95 % de
                            las parejas posibles el puntaje del grupo «varias consultas» es mayor
                            (los empates cuentan la mitad). La directora del hospital pregunta:
                            «¿entonces hay un 95 % de probabilidad de que las consultas funcionen?».
                        </p>
                        <p>
                            Redacte la respuesta en dos frases, sin fórmulas. Debe distinguir las dos
                            cifras y decir por qué ninguna demuestra que las consultas sean la causa.
                        </p>
                    </Reto>
                </Ejercicio>

                <Ejercicio tipo="R8">
                    <Reto titulo="R8 · Justifique la elección de la prueba"
                        solucion={<>
                            <p>
                                No. El p-valor no es un criterio para elegir la prueba: escoger la que
                                dé el menor después de ver los datos infla la probabilidad de rechazar
                                una hipótesis nula verdadera.
                            </p>
                            <p>
                                La elección sale de la pregunta, el diseño y la escala. Aquí la prueba t
                                compara medias de un puntaje ordinal y, con cuatro y cinco casos, su
                                aproximación descansa en un supuesto de forma que no se puede comprobar.
                                La suma de rangos exacta no necesita ese supuesto. Una respuesta que
                                diga «la no paramétrica es siempre mejor» también está mal: si la
                                diferencia de medias tuviera sentido y la normalidad fuera razonable,
                                la prueba t aprovecharía más información.
                            </p>
                        </>}>
                        <p>
                            Con los mismos nueve datos, la prueba t de Welch da p = 0,015 y la suma de
                            rangos exacta, p = 0,048. Un colega propone reportar la t «porque es más
                            contundente». ¿Tiene razón? Justifique.
                        </p>
                    </Reto>
                </Ejercicio>

                <Laboratorio
                    titulo="R9 · Aleje un valor y mire qué se mueve"
                    id="demo-lab"
                    enunciado="Cambie el mayor puntaje del grupo «varias consultas». Las líneas marcan la media de cada grupo."
                    controles={[
                        { id: 'mayor', etiqueta: 'Valor mayor', min: 10, max: 30, paso: 1, valor: 10, formato: v => `${v}` },
                    ]}
                    calcular={(p) => {
                        const b = [...VARIAS.slice(0, -1), p.mayor];
                        const media = xs => xs.reduce((s, x) => s + x, 0) / xs.length;
                        const linea = (x, y, color) => ({ type: 'line', x0: x, x1: x, y0: y - 0.3, y1: y + 0.3, line: { color, width: 3 } });
                        // Los repetidos se apilan para que se vean todos.
                        const altura = (xs, base) => xs.map((x, i) => base + 0.13 * xs.slice(0, i).filter(y => y === x).length);
                        return {
                            traces: [
                                { x: POCAS, y: altura(POCAS, 1), type: 'scatter', mode: 'markers', marker: { color: '#BE185D', size: 13 }, hoverinfo: 'x' },
                                { x: b, y: altura(b, 2), type: 'scatter', mode: 'markers', marker: { color: '#3D008D', size: 13 }, hoverinfo: 'x' },
                            ],
                            layout: {
                                margin: { t: 20, r: 20, b: 45, l: 70 }, showlegend: false, separators: ',.',
                                xaxis: { title: 'Valor', range: [5, 31], zeroline: false },
                                yaxis: { tickvals: [1, 2], ticktext: ['Pocas', 'Varias'], range: [0.5, 2.6], zeroline: false },
                                shapes: [linea(media(POCAS), 1, '#BE185D'), linea(media(b), 2, '#3D008D')],
                            },
                        };
                    }}
                    lectura={(p) => {
                        const b = [...VARIAS.slice(0, -1), p.mayor];
                        const media = xs => xs.reduce((s, x) => s + x, 0) / xs.length;
                        const W = rangosMedios([...POCAS, ...b]).slice(0, 4).reduce((s, x) => s + x, 0);
                        return `Diferencia de medias: ${dec(media(b) - media(POCAS))}. Suma de rangos de «pocas»: ${dec(W, 1)}.`;
                    }}
                    pregunta="¿Por qué la suma de rangos no se mueve por más que aleje el valor? ¿Es eso siempre una ventaja?"
                    nota="Los rangos se calculan aquí con el mismo criterio de rank() en R y rankdata() en SciPy."
                />
            </>
        );

        /* ============================================================
           SECCIÓN 3 — COMPONENTES PROPIOS DEL CURSO
        ============================================================ */
        const Seccion3 = () => (
            <>
                <Motivacion icon="fa-diagram-project"
                    gancho="Saber veinte pruebas y no saber cuál corresponde es lo mismo que no saber ninguna.">
                    Una estudiante conoce la fórmula de la suma de rangos y la función que la calcula.
                    Llega un archivo real, con pares, empates y tres hospitales, y no sabe por dónde
                    empezar. Los componentes de esta sección sostienen ese momento: qué supone cada
                    prueba, de dónde sale su distribución nula y cómo se llega a ella desde la pregunta.
                </Motivacion>

                <h3>Selector de prueba</h3>
                <p>
                    El árbol es el mismo en todos los capítulos. Con <span className="inline-code">hasta</span> se
                    indica hasta dónde va el curso, y lo que falta se anuncia con su capítulo.
                </p>
                <SelectorPrueba hasta={5} />

                <h3>Ficha de una prueba</h3>
                <FichaPrueba
                    prueba="Suma de rangos de Wilcoxon (Mann-Whitney)"
                    responde="¿Los valores de un grupo tienden a ser mayores que los del otro?"
                    escala="ordinal"
                    h0="Los dos grupos provienen de la misma distribución."
                    h1="Uno de los grupos tiende a valores mayores."
                    supuestos={['Observaciones independientes, dentro de cada grupo y entre los dos.', 'Valores que se puedan ordenar.', 'Solo si se quiere hablar de medianas: dos distribuciones de igual forma, desplazadas.']}
                    estadistico={'$$W=\\sum_{i=1}^{m}R_i,\\qquad U=W-\\frac{m(m+1)}{2}$$'}
                    r="wilcox.test(x, y)"
                    python="scipy.stats.mannwhitneyu(x, y)"
                    defectos="Con empates y muestras pequeñas, los dos lenguajes no dan el mismo p-valor. El bloque de abajo lo muestra."
                    efecto="Probabilidad de que un valor de un grupo supere a uno del otro, con los empates contados a la mitad."
                />
                <CodeTabs titulo="La misma prueba, tres p-valores" bloques={EJ_DEFECTO}
                    nota="R 4.6.2 y SciPy 1.18.1. En SciPy, el método exacto no tiene en cuenta los empates." />

                <h3>Distribución nula</h3>
                <DistribucionNula
                    id="demo-nula"
                    titulo="R9 · Construya la distribución nula"
                    enunciado="Si las consultas no tuvieran relación con el puntaje, las etiquetas de los grupos podrían repartirse de cualquier manera. Reparta unas cuantas al azar y luego véalas todas. En rojo, los repartos tan extremos como el observado."
                    a={POCAS} b={VARIAS} nombres={['pocas', 'varias']}
                    pregunta="La distribución tiene huecos y alturas irregulares. ¿Qué parte de los datos los produce?"
                    nota="Datos ilustrativos. Son los mismos 126 repartos del bloque siguiente."
                />
                <CodeTabs titulo="Los 126 repartos, enumerados" bloques={EJ_NULA} />

                <h3>Tablas de resultados</h3>
                <TablaResultados
                    titulo="Cinco p-valores para los mismos nueve datos"
                    subtitulo="Contraste bilateral, datos ilustrativos"
                    columnas={['Procedimiento', 'p-valor', '¿Tiene en cuenta los empates?']}
                    filas={[
                        { celdas: ['Enumeración completa', { v: '0.0476', lee: 'La referencia: 6 de los 126 repartos son tan extremos como el observado. No depende de ninguna aproximación.' }, 'Sí'] },
                        { celdas: ['R, wilcox.test', { v: '0.0476', lee: 'Coincide con la enumeración. Conviene leer el nombre del método que imprime la función, porque versiones anteriores de R usaban aquí la aproximación normal.' }, 'Sí'] },
                        { celdas: ['SciPy, method="exact"', { v: '0.0317', lee: 'Se llama exacto, pero usa la distribución de una muestra sin valores repetidos. Con empates no es exacto.' }, 'No'] },
                        { celdas: ['SciPy, method="auto"', { v: '0.0327', lee: 'Al encontrar empates usa la aproximación normal, pensada para muestras más grandes que esta.' }, 'Sí, en la varianza'] },
                        { celdas: ['Prueba t de Welch', { v: '0.0151', lee: 'Responde otra pregunta: compara medias. Ponerla en la misma columna no la hace comparable.' }, 'No aplica'] },
                    ]}
                    nota="Los cinco valores se calcularon con R 4.6.2 y SciPy 1.18.1."
                />

                <h3>Derivación paso a paso</h3>
                <Derivacion
                    titulo="La media de W bajo la hipótesis nula"
                    pasos={[
                        {
                            eq: <Eq>{'$$\\sum_{i=1}^{N} R_i = \\frac{N(N+1)}{2}$$'}</Eq>,
                            porque: 'La suma de todos los rangos es fija. Los empates no la cambian, porque el rango medio reparte la misma suma entre los empatados.',
                        },
                        {
                            eq: <Eq>{'$$\\mathbb{E}(R_i) = \\frac{N+1}{2}$$'}</Eq>,
                            porque: 'Bajo la hipótesis nula, cualquier observación tiene la misma probabilidad de recibir cualquiera de los rangos.',
                        },
                        {
                            eq: <Eq>{'$$\\mathbb{E}(W) = \\frac{m(N+1)}{2}$$'}</Eq>,
                            porque: 'W suma m de esos rangos. La esperanza de una suma es la suma de las esperanzas, aunque los rangos no sean independientes entre sí.',
                        },
                    ]}
                    cierre="Con m = 4 y N = 9, la media es 20: la misma que imprime el bloque de la enumeración."
                />

                <h3>Citas y fuentes</h3>
                <p>
                    Lo que depende de una fuente externa lleva su cita al lado, con localizador: así se
                    cita un libro <Cita k="ficticio_autor2019" loc="p. 112" /> y así un
                    artículo <Cita k="ficticio_entidad2024" loc="p. 51" />. Las obras de esta plantilla
                    son ficticias: viven en <span className="inline-code">pruebas_fuentes/</span> para
                    probar el circuito sin la colección real. Al pulsar una cita se va a la lista del
                    final y se puede volver.
                </p>
                <FichaNorma
                    norma="Guía de prueba 000"
                    emisor="Entidad Ficticia de Salud"
                    referencia="2026"
                    exige="Declarar la población, la fecha de corte y las variables agrupadas de un microdato."
                    enElCapitulo="La descripción de los datos que abre la sección 1."
                    k="ficticio_norma2026" loc="num. 2.1"
                />

                <h3>Nivel de uso de IA</h3>
                <p>
                    El material de estudio no se califica, así que el nivel se declara por
                    <strong> tipo de ejercicio</strong>:
                </p>
                <div className="grid gap-2 my-4" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(230px,1fr))' }}>
                    <div className="rounded-lg border border-gray-200 bg-white p-3">
                        <NivelIA nivel={1} compacto /> <span className="text-[0.82rem] text-gray-600 ml-1">R1, R2, R3, R5, R6, R9 y el cuestionario</span>
                    </div>
                    <div className="rounded-lg border border-gray-200 bg-white p-3">
                        <NivelIA nivel={2} compacto /> <span className="text-[0.82rem] text-gray-600 ml-1">R4 y R7</span>
                    </div>
                    <div className="rounded-lg border border-gray-200 bg-white p-3">
                        <NivelIA nivel={3} compacto /> <span className="text-[0.82rem] text-gray-600 ml-1">R8 y los talleres Quarto</span>
                    </div>
                </div>
                <Box type="info" label="Por qué casi todo está en nivel 1">
                    El material de estudio construye el criterio que después se usa <strong>con</strong> la
                    IA en los talleres y <strong>sin</strong> ella en la defensa oral. El caso extremo es
                    R3: pedirle a la IA que audite a la IA es circular.
                </Box>
            </>
        );

        /* ============================================================
           EVALUACIÓN Y GUÍA DE AUTORÍA
        ============================================================ */
        const EvaluacionSection = () => (
            <>
                <Motivacion icon="fa-award"
                    gancho="Si el capítulo se escribió bien, el cuestionario no enseña nada nuevo: solo confirma.">
                    El cuestionario final no es un examen. Es el punto en que el estudiante descubre,
                    a solas y sin costo, cuál de las cosas que creía entendidas no lo estaba. Cuanto
                    antes ocurra ese descubrimiento, más barato sale.
                </Motivacion>

                <Quiz titulo="Cuestionario integrador de la plantilla" preguntas={[
                    {
                        pregunta: '¿Cuál es el bloque que NUNCA se edita a mano en un capítulo?',
                        justificacion: 'Se genera con ensamblar.py y se estampa con migrar.py.',
                        opciones: [
                            { texto: 'El que delimitan las marcas NP-CORE', correcta: true },
                            { texto: 'El objeto CONFIG, con el número y el título', correcta: false },
                            { texto: 'El arreglo curriculum, con las secciones', correcta: false },
                        ],
                    },
                    {
                        pregunta: '¿Por qué todo bloque de código debe ir dentro de un CodeTabs?',
                        justificacion: 'R y Python comparten el prefijo #>. Fuera del CodeTabs nada dice con qué intérprete comprobar la salida declarada.',
                        opciones: [
                            { texto: 'Para saber en qué lenguaje se comprueba', correcta: true },
                            { texto: 'Por consistencia visual, únicamente', correcta: false },
                            { texto: 'Porque Prism no resalta bloques sueltos', correcta: false },
                        ],
                    },
                    {
                        pregunta: '¿Qué hace DistribucionNula si los repartos pasan de su límite?',
                        justificacion: 'Una simulación en el navegador daría una cifra que ningún bloque de código reproduce.',
                        opciones: [
                            { texto: 'Muestra un aviso y se detiene ahí', correcta: true },
                            { texto: 'Simula una parte y la presenta como exacta', correcta: false },
                            { texto: 'Usa la aproximación normal', correcta: false },
                        ],
                    },
                    {
                        pregunta: 'Un bloque simula con semilla 2027 en R y en Python. ¿Qué ocurre?',
                        justificacion: 'Los generadores difieren. El texto debe declararlo, junto con el error de simulación.',
                        opciones: [
                            { texto: 'Las dos pestañas dan cifras distintas entre sí', correcta: true },
                            { texto: 'Coinciden, porque la semilla es la misma', correcta: false },
                            { texto: 'Coinciden si además se fija el número de decimales', correcta: false },
                        ],
                    },
                ]} />

                <h3>Las reglas que comprueba el verificador</h3>
                <Tabs tabs={[
                    {
                        label: 'Estructura',
                        content: (
                            <ul>
                                <li><strong>1 · Deriva.</strong> El bloque NP-CORE coincide byte a byte con la plantilla.</li>
                                <li><strong>3 · Componentes.</strong> Todo componente usado existe.</li>
                                <li><strong>5 · Motivación.</strong> Cada sección del curriculum abre con <span className="inline-code">&lt;Motivacion&gt;</span>.</li>
                                <li><strong>12 · Peso.</strong> Ningún capítulo pasa de 420 KB.</li>
                            </ul>
                        ),
                    },
                    {
                        label: 'Código',
                        content: (
                            <ul>
                                <li><strong>4 · CodeTabs.</strong> Cada bloque trae R y Python.</li>
                                <li><strong>7 · Salida.</strong> Dentro del bloque, con el prefijo <span className="inline-code">#&gt;</span>.</li>
                                <li><strong>9 · Salidas ejecutadas.</strong> Lo declarado es lo que el código produce.</li>
                            </ul>
                        ),
                    },
                    {
                        label: 'Ejercicios',
                        content: (
                            <ul>
                                <li><strong>2 · Cuota.</strong> La taxonomía R1–R9; R1, R3, R7 y R9 son obligatorios.</li>
                                <li><strong>6 · Multilingües.</strong> Si un ejercicio se presenta en varios lenguajes, los trae los dos, y <span className="inline-code">lineaCorrecta</span> va por lenguaje.</li>
                                <li><strong>8 · Texto por lenguaje.</strong> Un enunciado fijo no puede citar «la línea N».</li>
                                <li><strong>11 · Enunciados.</strong> Ningún ejercicio pide escribir un programa desde cero.</li>
                            </ul>
                        ),
                    },
                ]} />

                <CalloutPro tema="warn" titulo="El gold nunca va como texto sobre fondo claro"
                    subtitulo="1,66:1 de contraste, muy por debajo del mínimo WCAG AA">
                    <p>
                        Su lugar es la barra lateral navy y los iconos. La comprobación 10 avisa de cada
                        uso por debajo de 3,0:1 y sale como <strong>aviso</strong>, no como falla: el
                        mismo color puede ser correcto o incorrecto según lo que lo envuelva. Un uso ya
                        revisado se calla escribiendo <span className="inline-code">contraste-ok</span> con
                        el motivo.
                    </p>
                </CalloutPro>

                <Referencias />
                <ParaProfundizar k="ficticio_lectura2021" />
            </>
        );

        /* ============================================================
           CURRÍCULO
        ============================================================ */
        const curriculum = [
            { id: 'portada', title: 'Portada y objetivos', icon: 'BookOpen', component: PortadaSection },
            { id: 'sec1', title: '1. Componentes de contenido', icon: 'Layers', component: Seccion1 },
            { id: 'sec2', title: '2. Los nueve tipos de ejercicio', icon: 'Bug', component: Seccion2 },
            { id: 'sec3', title: '3. Componentes propios del curso', icon: 'Table', component: Seccion3 },
            { id: 'eval', title: 'Evaluación y guía de autoría', icon: 'Award', component: EvaluacionSection },
        ];

        /* ============================================================
           APP — barra lateral, progreso, navegación y reanudación
        ============================================================ */
        const App = () => {
            const [activeLessonIndex, setActiveLessonIndex] = useState(() => {
                const saved = parseInt(leerGuardado(CONFIG.storageKey), 10);
                return Number.isInteger(saved) && saved >= 0 ? saved : 0;
            });
            // La barra es hermana flex del contenido: no lo superpone, lo
            // COMPRIME. Abierta ocupa 18 rem, así que en un viewport de 375 px
            // dejaría el texto en 79 px, ilegible. Arranca abierta solo desde
            // el punto de corte `lg` de Tailwind, que es el que usa `irA` para
            // cerrarla al navegar.
            const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth >= 1024);

            const safeIndex = Math.min(activeLessonIndex, curriculum.length - 1);
            const activeLesson = curriculum[safeIndex];
            const ActiveComponent = activeLesson.component;
            const progreso = Math.round(((safeIndex + 1) / curriculum.length) * 100);

            // Una cita lleva a «Referencias», que está en la última lección y
            // no se pinta a la vez: `Cita` lanza `np:ir-a` y aquí se cambia de
            // lección y, ya pintada, se va al ancla y no al principio.
            const anclaPendiente = useRef(null);

            useEffect(() => {
                NP_NAV.leccion = safeIndex;
                guardar(CONFIG.storageKey, String(safeIndex));
                typesetMath();
                const pendiente = anclaPendiente.current;
                anclaPendiente.current = null;
                if (pendiente && irAlAncla(pendiente)) {
                    // MathJax y Plotly mueven lo de debajo al terminar: se resitúa una vez.
                    const t = setTimeout(() => irAlAncla(pendiente, false), 450);
                    return () => clearTimeout(t);
                }
                const cont = document.getElementById('contenido-scroll');
                // De una vez: con desplazamiento suave, Safari de iPhone lo deja a medias.
                if (cont) cont.scrollTop = 0;
            }, [safeIndex]);

            useEffect(() => {
                const alIr = (e) => {
                    const d = (e && e.detail) || {};
                    const ultima = curriculum.length - 1;
                    const destino = d.leccion === 'ultima' ? ultima
                        : Number.isInteger(d.leccion) ? Math.max(0, Math.min(d.leccion, ultima)) : NP_NAV.leccion;
                    if (destino === NP_NAV.leccion) { irAlAncla(d); return; }
                    anclaPendiente.current = d;
                    setActiveLessonIndex(destino);
                };
                window.addEventListener('np:ir-a', alIr);
                return () => window.removeEventListener('np:ir-a', alIr);
            }, []);

            // El `<head>` no lo estampa `migrar.py`: título y descripción salen de `CONFIG`,
            // que todo capítulo cambia, para que ninguno herede los de la plantilla.
            useEffect(() => {
                document.title = `Cap. ${CONFIG.numero} · ${CONFIG.titulo} — Estadística No Paramétrica`;
                const meta = document.querySelector('meta[name="description"]');
                if (meta) meta.setAttribute('content',
                    `${CONFIG.titulo}. ${CONFIG.subtitulo} · ${CONFIG.unidad} · `
                    + `Estadística No Paramétrica, Universidad Santo Tomás.`);
            }, []);

            const irA = (idx) => {
                setActiveLessonIndex(idx);
                if (window.innerWidth < 1024) setSidebarOpen(false);
            };

            return (
                <div className="flex h-screen overflow-hidden relative" style={{ height: '100dvh' }}>
                    <button onClick={() => setSidebarOpen(p => !p)}
                        className="fixed top-2 lg:top-4 left-4 z-50 p-2.5 rounded-full shadow-lg text-white transition-all hover:scale-110 np-gradient"
                        title={sidebarOpen ? 'Ocultar menú' : 'Mostrar menú'} aria-label={sidebarOpen ? 'Ocultar menú' : 'Mostrar menú'}>
                        <i className={`fas ${sidebarOpen ? 'fa-times' : 'fa-bars'} text-sm`}></i>
                    </button>

                    {sidebarOpen && <div className="fixed inset-0 bg-black/20 z-30 lg:hidden" onClick={() => setSidebarOpen(false)} />}

                    <aside className="flex-shrink-0 overflow-y-auto z-40 flex flex-col np-header"
                        style={{
                            width: sidebarOpen ? '18rem' : '0', minWidth: sidebarOpen ? '18rem' : '0',
                            opacity: sidebarOpen ? 1 : 0, transition: 'width 0.3s ease, min-width 0.3s ease, opacity 0.25s ease',
                            overflow: sidebarOpen ? 'visible auto' : 'hidden'
                        }}>
                        <div className="p-6 pt-16 border-b border-white/10">
                            {/* contraste-ok: el gold va sobre el navy de `np-header`, no sobre el fondo claro */}
                            <p className="text-[0.65rem] uppercase tracking-widest text-gold font-bold">Universidad Santo Tomás</p>
                            <h1 className="text-white font-bold text-lg tracking-tight mt-1">
                                Estadística No Paramétrica
                            </h1>
                            <p className="text-xs text-white/60 mt-1">
                                Capítulo {CONFIG.numero} · <span className="text-secondary-claro font-semibold">{CONFIG.titulo}</span>
                            </p>
                        </div>

                        <nav className="p-4 space-y-2 flex-1">
                            {curriculum.map((lesson, idx) => (
                                <button key={lesson.id} onClick={() => irA(idx)} aria-current={safeIndex === idx ? 'page' : undefined}
                                    className={`w-full flex items-start gap-3 px-3 py-3 text-sm rounded-lg transition-all text-left ${safeIndex === idx ? 'text-white shadow-lg np-gradient' : 'text-white/60 hover:text-white hover:bg-white/10'}`}>
                                    <span className="flex-shrink-0 mt-0.5" style={{ width: 18, height: 18 }}>{renderIcon(lesson.icon, 18)}</span>
                                    <span className="font-medium leading-tight break-words">{lesson.title}</span>
                                </button>
                            ))}
                        </nav>

                        <div className="p-4 text-[10px] text-white/70 border-t border-white/10">
                            <p>{CONFIG.unidad}</p>
                            <p>{CONFIG.ra} · {CONFIG.horas} horas</p>
                            <p>R · Python</p>
                        </div>
                    </aside>

                    <main className="flex-1 flex flex-col overflow-hidden bg-bg">
                        <div className="h-1.5 bg-gray-200 flex-shrink-0">
                            <div className="h-full np-gradient transition-all duration-500" style={{ width: `${progreso}%` }}></div>
                        </div>

                        {/* Por debajo de `lg` el botón del menú, fijo arriba a la
                            izquierda, flotaba sobre el contenido: al desplazarse tapaba
                            las primeras letras de la línea que pasaba por debajo (visto
                            en un iPhone el 2026-11-15). Esta barra no se desplaza y es
                            opaca: el botón queda sobre ella y el texto pasa por debajo
                            de la barra, no del botón. Lleva «Lección N de M», que así
                            sigue a la vista. Desde `lg` no hace falta: el relleno del
                            contenido deja libre el sitio del botón. */}
                        <div id="barra-movil" className="lg:hidden flex-shrink-0 h-12 flex items-center pl-16 pr-4 bg-bg border-b border-gray-200">
                            <span className="text-xs font-bold tracking-wider text-secondary-texto uppercase">
                                Lección {safeIndex + 1} de {curriculum.length} · {progreso} %
                            </span>
                        </div>

                        <div id="contenido-scroll" className="flex-1 overflow-y-auto overscroll-contain p-6 lg:p-12">
                            <div className="max-w-4xl mx-auto w-full">
                                <div className="mb-6 flex items-center justify-end lg:justify-between flex-wrap gap-3">
                                    <span className="hidden lg:inline text-xs font-bold tracking-wider text-secondary-texto uppercase">
                                        Lección {safeIndex + 1} de {curriculum.length} · {progreso} %
                                    </span>
                                    <div className="flex gap-2">
                                        <button disabled={safeIndex === 0} onClick={() => setActiveLessonIndex(c => c - 1)}
                                            className="flex items-center gap-1 px-3 py-2 rounded-full hover:bg-gray-100 disabled:opacity-30 transition-colors text-sm font-medium text-navy">
                                            {renderIcon('ChevronLeft', 18)} Anterior
                                        </button>
                                        <button disabled={safeIndex === curriculum.length - 1} onClick={() => setActiveLessonIndex(c => c + 1)}
                                            className="flex items-center gap-1 px-3 py-2 rounded-full text-white np-gradient disabled:opacity-30 transition-colors text-sm font-medium">
                                            Siguiente {renderIcon('ChevronRight', 18)}
                                        </button>
                                    </div>
                                </div>

                                <SectionHeader title={activeLesson.title} icon={Icons[activeLesson.icon]} />

                                {safeIndex === 0 && (
                                    <div className="mb-8 text-center bg-white p-7 rounded-2xl shadow-sm border border-gray-100">
                                        <p className="text-xs uppercase tracking-widest text-secondary-texto font-bold mb-2">
                                            Capítulo {CONFIG.numero} · {CONFIG.horas} horas · {CONFIG.ra}
                                        </p>
                                        <h1 className="text-2xl font-bold text-primary mb-2">{CONFIG.titulo}</h1>
                                        <p className="text-gray-600 font-light">{CONFIG.subtitulo}</p>
                                        <div className="flex justify-center flex-wrap gap-2 mt-4 text-xs">
                                            {CONFIG.temas.map(t => (
                                                <span key={t} className="px-3 py-1 rounded-full bg-primary/10 text-primary">{t}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="prose-np animate-fade-in" key={activeLesson.id}>
                                    <ActiveComponent />
                                </div>

                                <div className="mt-12 flex items-center justify-between gap-3">
                                    <button disabled={safeIndex === 0} onClick={() => setActiveLessonIndex(c => c - 1)}
                                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 disabled:opacity-30 text-sm font-medium text-navy">
                                        {renderIcon('ChevronLeft', 18)}
                                        <span className="hidden sm:inline">{safeIndex > 0 ? curriculum[safeIndex - 1].title : 'Inicio'}</span>
                                        <span className="sm:hidden">Anterior</span>
                                    </button>
                                    <button disabled={safeIndex === curriculum.length - 1} onClick={() => setActiveLessonIndex(c => c + 1)}
                                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-white np-gradient hover:opacity-90 disabled:opacity-30 text-sm font-medium">
                                        <span className="hidden sm:inline">{safeIndex < curriculum.length - 1 ? curriculum[safeIndex + 1].title : 'Fin'}</span>
                                        <span className="sm:hidden">Siguiente</span>
                                        {renderIcon('ChevronRight', 18)}
                                    </button>
                                </div>

                                <footer className="mt-16 pt-8 border-t border-gray-200">
                                    <div className="np-header rounded-xl p-6 text-center">
                                        <p className="text-white font-medium text-sm">
                                            <strong>Capítulo {CONFIG.numero} · {CONFIG.titulo}</strong>
                                        </p>
                                        <p className="text-xs mt-1 text-white/80 italic">
                                            Suponer menos también es una decisión, y se justifica.
                                        </p>
                                        <p className="text-xs mt-2 text-white/70">
                                            Universidad Santo Tomás · Estadística No Paramétrica
                                        </p>
                                        <p className="text-xs text-white/70">
                                            Docente y diseño del material: {CONFIG.docente}
                                        </p>
                                        <p className="text-[10px] mt-2 text-white/50">
                                            Material de aprendizaje autónomo. Hilo conductor: estadísticas de nacimientos.
                                        </p>
                                        {/* Los vecinos van escritos a mano en cada capítulo (tarea 21): el 01 sin anterior, el 16 sin siguiente. */}
                                        <p className="text-sm mt-3 text-white"><a className="underline" href="00_ENP_Anterior.html">← Cap. 00</a> · <a className="underline" href="../index.html">Índice del curso</a> · <a className="underline" href="02_ENP_Siguiente.html">Cap. 02 →</a></p>
                                    </div>
                                </footer>
                            </div>
                        </div>
                    </main>
                </div>
            );
        };

        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(<App />);
