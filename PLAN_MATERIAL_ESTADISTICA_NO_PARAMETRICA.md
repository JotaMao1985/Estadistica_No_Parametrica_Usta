# Plan: material de Estadística No Paramétrica (USTA), capítulo a capítulo

## Context

El syllabus modernizado (EA-N-F-004, versión 3, 2026-06-16) está listo, pero no tiene material. Se quiere producirlo como en Deep Learning, Lógica de Programación (LPF) y Teoría del Riesgo (TDR): HTML autocontenido por capítulo, cifras ejecutadas, fuentes leídas y puntos de control del docente.

**Resultado:** 16 capítulos HTML y un portal. Cada capítulo lleva taller Quarto, diapositivas y banco Moodle. Aparte van los casos con rúbricas y un vault de Obsidian que registra todo desde el primer día.

**Ya decidido por el docente:** 16 capítulos, nacimientos del DANE como hilo conductor, los cuatro entregables y el vault.

**Sin responder: la fecha de inicio.** Se supone 2027-1 (el syllabus dice período 1). Por eso se trabaja por unidades, con el piloto y la Unidad 1 primero. Si es 2027-2, el orden no cambia.

> **Cambio del 2026-12-27, aprobado por el docente.** Las condiciones de uso del DANE prohíben reproducir el microdato en medios de acceso múltiple sin su visto bueno escrito. Donde este plan dice «congelado en `datos/`», para el DANE se entiende **tablas agregadas**; el microdato queda en `datos/privado/`, fuera de git.

## Decisiones de arquitectura

| # | Decisión | Motivo |
|---|---|---|
| D1 | Carpeta nueva `~/Documents/Trabajo 2026/Usta 2027I/Estadistica No Parametrica/`, con git propio y prefijo `ENP` | Un curso por repositorio. Sin tildes en la ruta |
| D2 | Bifurcar la plantilla de TDR **desde `origin/main` (`f33ac06`)**, no desde la copia local | La copia local está 96 commits atrás y con cambios sin confirmar; la remota trae 24 reglas y el circuito de citas |
| D3 | Dos fuentes de datos: **DANE** y **natalidad de CDC/NCHS** | Ver «Datos» |
| D4 | R y Python en paralelo, **R por defecto** | El texto base (Kloke y McKean) usa R |
| D5 | Fuentes en régimen desde el capítulo 1: leer, anotar, escribir, verificar | En los otros cursos se hizo después y obligó a rehacer capítulos |
| D6 | Ejercicios R1–R9 de TDR, adaptados; nivel AIAS por tipo de ejercicio | Conserva componentes y verificador |
| D7 | Tope de 420 KB por capítulo, trato de «usted», paleta USTA | Convenciones vigentes en TDR |

### Datos: lo que se verificó en el diccionario del DANE (EEVV 2024, 453 901 nacimientos)

- **Exactas:** Apgar al minuto y a los 5 minutos (1–10), consultas prenatales, edad del padre, número de embarazos.
- **Solo por intervalos:** peso, talla, semanas de gestación y edad de la madre. **No sirven para KDE, GAM ni regresión cuantil.**

| Fuente | Uso |
|---|---|
| DANE, microdato | Rangos, empates, dos y k muestras, Fisher, FDR, asociación ordinal |
| DANE, agregado departamento × año | Bloques (Friedman, Page), datos pareados |
| CDC/NCHS (peso en gramos, semanas) | KDE, bondad de ajuste, GAM, cuantil, predicción conforme. Se declara que son datos de EE. UU. |
| Contrastes del syllabus: A/B testing, RNA-seq, sensores, cola pesada | Un ejemplo corto donde el syllabus los nombra |

Reglas de datos:
- Todo va congelado en `datos/`, con `MANIFIESTO.md` (fuente, fecha, SHA-256, condiciones de uso). Sin municipio ni otros campos que acerquen a una persona.
- Con 453 901 casos todo sale «significativo». Se trabaja con muestras fijas y **siempre se reporta tamaño del efecto**.
- Los nacimientos son casi un censo: el capítulo 1 declara a qué población se infiere.
- `neonatos.csv` y `defuncion.csv` del material antiguo no se usan mientras no se conozca su origen.

### Remuestreo en dos lenguajes

R y Python no producen la misma secuencia aleatoria. Los ejemplos pequeños se **enumeran completos**, y deben coincidir. En los de Montecarlo cada lenguaje muestra su cifra con su error de simulación, y el texto lo explica.

## Capítulos (64 h acompañadas, cuadradas con el syllabus)

| Cap. | Tema | h | Laboratorio o caso central |
|---|---|---:|---|
| **U1 · RA1 (8 h)** | | | |
| 1 | Escalas, rangos y supuestos; signo y binomial; política de IA | 3 | Qué se pierde al pasar de valores a rangos |
| 2 | Permutación; Fisher e independencia | 2 | Construir la distribución nula; A/B testing |
| 3 | Bootstrap: percentil, BCa y cuándo falla | 3 | Cobertura real con cola pesada y n pequeño |
| **U2 · RA2 (12 h)** | | | |
| 4 | Muestras pareadas: Wilcoxon, nula exacta, empates | 4 | Apgar al minuto frente a los 5 minutos |
| 5 | Dos muestras: Mann-Whitney, KS-2, escala · **PILOTO** | 5 | «Audita a la IA»: t-test sobre datos ordinales |
| 6 | Hodges-Lehmann, IC exactos y eficiencia (ARE/Pitman) | 3 | Cuándo **no** usar no paramétrica |
| **U3 · RA3 (12 h)** | | | |
| 7 | Kruskal-Wallis, Jonckheere-Terpstra, ANOVA por permutación | 4 | Apgar por régimen de seguridad social |
| 8 | Bloques: Friedman, Page, Cochran Q | 4 | Departamentos × años |
| 9 | Post-hoc y multiplicidad: Dunn, Nemenyi, Holm, BH (incluye parcial) | 4 | Todos los pares de departamentos; RNA-seq |
| **U4 · RA4 (10 h)** | | | |
| 10 | KDE uni y multivariado, ancho de banda, anomalías | 5 | Peso al nacer; sensores |
| 11 | Bondad de ajuste, normalidad, Q-Q, p por Montecarlo | 5 | KS-1 frente a Lilliefors; validar datos sintéticos |
| **U5 · RA5 (12 h)** | | | |
| 12 | Spearman, Kendall; LOESS y kernel; dos sentidos de «no paramétrico» | 4 | Peso según semanas de gestación |
| 13 | GAM y regresión cuantil | 5 | Factores del percentil 10 del peso |
| 14 | k-NN, bosques y boosting; puente bayesiano (mención) | 3 | El mismo problema del 13 con otros estimadores |
| **U6 · RA6 (10 h)** | | | |
| 15 | Predicción conforme | 4 | Cobertura marginal frente a condicional |
| 16 | Informe reproducible, declaración de IA y defensa (3 h de sustentaciones) | 6 | Guía del proyecto |

El capítulo 5 es el piloto por ser representativo: enumeración exacta, empates, valores por defecto distintos entre R y Python, y el caso de IA que el syllabus nombra.

**Cada capítulo trae:** motivación por sección, código ejecutado en ambos lenguajes, un laboratorio, 12–16 ejercicios (R1, R3, R7 y R9 obligatorios), cuestionario de 10 preguntas y referencias generadas desde Zotero.

**Piezas nuevas de la plantilla:**
- `FichaPrueba`: hipótesis, supuestos, escala, función en R y en Python.
- `SelectorPrueba`: árbol de decisión que crece con el curso.
- `DistribucionNula`: enumera o simula la distribución bajo la hipótesis nula.
- Tipos de error para «Audita a la IA»: prueba inadecuada, dependencia ignorada, empates ignorados, hipótesis mal leída (medianas frente a distribuciones), multiplicidad omitida, parámetros estimados en KS, resultado sin efecto ni incertidumbre.

## Vault de Obsidian

**Revisión:** `Syllabus 2024-1` ya es un vault, pero curricular (diagnóstico, blueprint v2, revisión crítica). No hay vault del material.

1. **Crear `Vault/`** en la carpeta del curso, con el esquema de TDR: Fuentes, Afirmaciones, Capítulos, Conceptos, Convenciones, Notación, Figuras, Hilo narrativo, Decisiones, Plantillas, Adjuntos, sus Bases y `00 Inicio.md`.
2. **Mejoras frente a los anteriores:**
   - Carpeta `Pruebas/`: una nota por prueba (supuestos, estadístico, nula, eficiencia, diferencias entre R y Python). Alimenta `FichaPrueba`, banco y parcial.
   - Carpetas `Datos/` e `Instrumentos/`, con la trazabilidad RA → capítulo → evaluación.
   - La bitácora vive en el vault y `CLAUDE.md` queda corto; el de TDR llegó a 120 KB.
   - Las seis clases de afirmación de LPF desde el inicio, con nota propia solo para lo citado, los datos y las remisiones.
3. **Actualizar `Syllabus 2024-1`:** estado del proyecto, enlace al curso nuevo y nota del curso, que aún describe el syllabus 2024. No se toca ningún `.xlsx`.
4. **Privado:** fuera del repositorio público, con git local propio.

## Organización del trabajo

| Quién | Qué hace | Límite |
|---|---|---|
| **Sesión maestra** | Plan, vault, plantilla, fusión, puntos de control | Única que edita `_plantilla/` y el vault |
| **Sesión por capítulo**, en su worktree | Escribe el capítulo sección por sección | Máximo 2 a la vez, y solo tras aprobar el piloto |
| **Subagentes de lectura** | Extraen pasajes con página | Solo leen |
| **Auditores independientes** al cerrar | (1) recalcula las cifras por otra vía, (2) coteja frase y pasaje sin contexto, (3) lee como estudiante y responde el cuestionario, (4) revisa navegador y celular | Reportan; corrige la sesión del capítulo |
| **Subagentes de derivados** | Taller, diapositivas y banco, en paralelo | Solo con el capítulo aprobado; carpetas distintas |

Skills: `diapositivas-clase` (registrar el curso en su `references/cursos.md`), `exams-cloze`, `busqueda-exploratoria`. Tras el piloto se crea `enp-capitulo`, al estilo de `lpf-capitulo`.

## Fases y puntos de control

- **Fase 0 · Fundación.** Repositorio, vault, plantilla bifurcada, entorno, datos congelados, Zotero y `PLAN_MATERIAL_ESTADISTICA_NO_PARAMETRICA.md`. → **Control A**
- **Fase 1 · Piloto.** Capítulo 5 completo con sus cuatro derivados. → **Control B: el docente lo lee y se fija el formato**
- **Fase 2 · U1 y U2.** Capítulos 1, 2, 3, 4 y 6; caso «Audita a la IA» y quiz conceptual. → **Control C**
- **Fase 3 · U3.** Capítulos 7–9 y parcial sin IA. → **Control D**
- **Fase 4 · U4 y U5.** Capítulos 10–14, taller de modelado y componente sin IA. → **Control E**
- **Fase 5 · U6 y cierre.** Capítulos 15–16, rúbricas de proyecto y defensa, portal y coherencia entre capítulos. → **Control F**

En cada control el trabajo se detiene hasta la aprobación del docente.

## Archivos críticos

**Se reutilizan** (rutas bajo `~/Documents/Trabajo 2026/Usta 2026II/`):
- `Teoría del riesgo/Material html/_plantilla/` en `origin/main`: `ensamblar.py`, `migrar.py`, `verificar.py`, `ejecutar_salidas.py`, `estampar_referencias.py`, `registrar_afirmaciones.py`, `tr-*.jsx`
- `Logica de programacion/Material html/_plantilla/`: `sonda_navegador.mjs`, `comprobar_cifras.js`, `comprobar_jsx.js`
- `Logica de programacion/Material html/_fuentes/POLITICA_DE_FUENTES.md`
- `Teoría del riesgo/Vault/Esquema de datos.md` y `Plantillas/`; `Banco Moodle/` (compilador y control de pistas)
- `~/Documents/Desktop/Work/No parametrica/` (clases y libros): cantera de ejemplos, que se vuelven a calcular

**Se crean** en la carpeta del curso: `Material html/NN_ENP_*.html`, `talleres/`, `datos/`, `entorno/`, `Banco Moodle/`, `Vault/`, `instrumentos/`, `index.html`, `CLAUDE.md`.

**No se versionan en el repositorio público:** `Vault/`, `Banco Moodle/`, `instrumentos/`, claves y syllabus. Banco e instrumentos van a un git local privado; hoy el banco de TDR no tiene respaldo.

## Riesgos

| Riesgo | Mitigación |
|---|---|
| R y Python dan p-valores distintos por sus opciones por defecto | Se ejecutan ambos, se registra en `Vault/Pruebas/` y se enseña |
| Faltan paquetes: `coin`, `infer`, `rstatix`, `PMCMRplus`, `ranger`, `scikit-posthocs`, `mapie` | Entorno propio `no-parametrica`, con prueba de carga en la fase 0 |
| `conformalInference` no está en CRAN | Usar `probably` y MAPIE; mencionarlo con la advertencia del syllabus |
| Tutoriales de MAPIE escritos para versiones viejas (hoy 1.6.0) | Fijar versión y ejecutar todo |
| El capítulo 13 se vuelve muy pesado | Precalcular los ajustes; partirlo si pasa de 420 KB |
| Solo hay PDF locales; la edición de Kloke puede ser la primera | Verificar la edición antes de citar; lo no leído va a «Para profundizar» |

## Verificación

**Por capítulo:**
1. `verificar.py --con-salidas` en verde: 24 reglas, R y Python ejecutados.
2. `sonda_navegador.mjs` en sus cinco modos, incluido 375 px, con consola limpia.
3. Cada ejercicio probado con respuesta buena y mala; el cuestionario, completo.
4. Los cuatro auditores sin hallazgos altos abiertos.
5. Taller Quarto compilado desde cero, diapositivas revisadas con `revisar.py` y banco compilado y verificado.

**Del curso:** matriz contenido del syllabus → sección sin huecos en ninguna dirección; horas 8+12+12+10+12+10 = 64; `git status` sin archivos privados antes de cada commit.

## Lo que se pedirá aparte, en su momento

- Autorizar la descarga de `BD-EEVV-Nacimientos-2024.zip` (DANE) y del archivo de natalidad de CDC, con su tamaño, y la instalación de paquetes.
- Autorizar la creación del repositorio público en GitHub y cada publicación.
- Confirmar los cortes y porcentajes de evaluación de la USTA (pendiente desde el syllabus; hace falta para las rúbricas).

## Sugerencias

- **Ajuste al syllabus:** `conformalInference` puede cambiarse por `probably` como herramienta principal en la próxima versión.
- **Proyecto del estudiante:** entregar pregunta y datos en la semana 8, para no concentrar todo en las semanas 14–16.

**Primer paso tras aprobar:** fase 0, hasta el control A. No se escribe ningún capítulo antes.
