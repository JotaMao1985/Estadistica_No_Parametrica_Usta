# Manifiesto de datos

Todo archivo publicado en `datos/` se declara aquí, con este formato, que lee `entorno/humo.py`:

    título de segundo nivel con el nombre del archivo entre comillas invertidas
    fuente, cita exigida, fecha, condiciones de uso, cómo se obtuvo
    línea «SHA-256», en negrita, con la huella entre comillas invertidas

Los originales viven en `datos/privado/` y no se publican.

Los archivos son **conteos agregados** de los nacimientos de 2024, sin municipio ni otra variable que acerque a una persona.

- **Fuente:** Departamento Administrativo Nacional de Estadística: www.dane.gov.co (la cita es obligatoria).
- **Origen:** Estadísticas Vitales 2024, catálogo 878, `BD-EEVV-Nacimientos-2024.csv`, descargado el 2026-12-27.
- **Condiciones:** el microdato no puede reproducirse en medios de acceso múltiple sin visto bueno escrito del DANE; por eso solo se publican agregados.
- **Cómo se obtuvieron:** `python3 datos/preparar_cap05.py` y `python3 datos/preparar_unidades_1_2.py`. Las tablas de la Unidad 3 salen de `python3 datos/preparar_unidad_3.py`. Las muestras se sortean de las tablas con semilla 2027 y, si hay varios grupos, con una semilla consecutiva para cada uno: con la misma semilla los grupos quedarían ligados y no serían muestras independientes. En las del capítulo 5 un solo generador sortea los dos grupos en secuencia.

## `apgar_gestacion_2024.csv`
Nacidos por semanas de gestación (28 a 36 y 37 a 41) y Apgar al minuto. Fuera quedan los registros sin Apgar (565 y 4 180). No se excluyen embarazos múltiples. Capítulo 5.
**SHA-256:** `77bf367d3604334a020ed8db450ff1d2d0fb428d87c7837b773ce2a0c742f47a`

## `apgar_parto_2024.csv`
Nacidos por tipo de parto (espontáneo o cesárea) y Apgar al minuto: 37 a 41 semanas, embarazo simple, en institución de salud. Capítulo 5.
**SHA-256:** `9eea09c9c2c79fb5f4a340012a5fa7507cf318c7612605db3ba2feaf4fca5754`

## `muestra_apgar_gestacion.csv`
Muestra de 150 y 150 sorteada de la tabla de gestación con semilla 2027. Son conteos por puntaje, no registros. Capítulo 5.
**SHA-256:** `a8397ca739fbcb8c552a2a8cbd243b1c07c4af875eedbd905742f3c0947d5bcd`


## `sexo_2024.csv`
Nacidos vivos por sexo registrado. Fuera quedan 22 casos con sexo indeterminado. Capítulos: 1.
**SHA-256:** `6e2cc2f2f487adc98ecf391d9305d0062040bb7050d359af02912bda27bcf965`

## `consultas_regimen_2024.csv`
Consultas prenatales por régimen de la madre (contributivo y subsidiado). Fuera quedan los registros sin número de consultas. Capítulos: 1, 3 y 6.
**SHA-256:** `073822f39e36dd30ca2ecf38298b449e6b33e702d1519e310ac4ca56b57af031`

## `muestra_consultas_regimen.csv`
60 y 60 casos sorteados de la tabla anterior. Capítulos: 1, 3 y 6.
**SHA-256:** `4f6b3c4f182abfa0d086e2d7d106ba9efd3a386eaa7548e0f65b46519df5f9fd`

## `apgar_1_5_2024.csv`
Conteo conjunto del Apgar al minuto y a los cinco minutos, sin los 14 777 registros a los que les falta. Capítulos: 4.
**SHA-256:** `d9ae01ed4df4ca0b0952c34e7bb973a8002d94b0f21c8c9ee762f8cef7658312`

## `muestra_apgar_1_5.csv`
100 parejas sorteadas de la tabla anterior. Capítulos: 4.
**SHA-256:** `b94f10ac87bca5d923cbfaec680fdf35613275a548b59b917d96f5a210437a5d`

## `edad_padre_regimen_2024.csv`
Edad del padre por régimen de la madre. Las edades de 15 o menos y de 65 o más van agrupadas en 15 y 65. Capítulos: 2 y 3.
**SHA-256:** `e8f4b57f27ef1206f20b9552e3774033df320734fa622446c13369a0016aefbc`

## `muestra_edad_padre_regimen.csv`
60 y 60 casos sorteados de la tabla anterior. Capítulos: 2 y 3.
**SHA-256:** `c1331b86663d7205bedd436ce2bf4b4f5d0b4eefc958a245059432c455cc7be3`

## `parto_regimen_2024.csv`
Tipo de parto (espontáneo o cesárea) por régimen de la madre. Fuera quedan el instrumentado y los registros sin información. Capítulos: 2.
**SHA-256:** `e2834d0898b9200a194768c51e2439c95989040d0ad59d86331f4a08b9821644`

## `muestra_parto_regimen.csv`
25 y 25 casos sorteados de la tabla anterior. Capítulos: 2.
**SHA-256:** `4d380d4ec809122fc944e845da4cdd740555630b67153c9a644c9692f7c6d485`

## `consultas_regimen3_2024.csv`
Consultas prenatales por régimen de la madre: contributivo, subsidiado y no asegurado. Capítulo 7.
**SHA-256:** `9fd7144092b1817ef7e68dfedf3d10730f7305cb2ab48ea254f9d87ccce20c28`

## `apgar_regimen3_2024.csv`
Apgar al minuto por los mismos tres regímenes. Capítulo 7.
**SHA-256:** `9a17fbf941bcff3dd2dce9838f665f4eff629c372ddf450a8b6604b0ea413ebf`

## `consultas_educacion_2024.csv`
Consultas prenatales por último nivel educativo aprobado de la madre, en cinco grupos ordenados. «Media» reúne académica, técnica y normalista; «primaria o menos» incluye preescolar y ninguno. Las consultas de 15 o más van en 15. Capítulo 7.
**SHA-256:** `f72a05fe8bd9065964bbfad14d382303e8d4af8d32154f943634e5da87abcdf5`

## `muestra_consultas_regimen3.csv`
40 casos por régimen, semillas 2027 a 2029. Capítulo 7.
**SHA-256:** `a34c5dff3764794c4bf3485a801de4584c65b685f6168453cce89b03b1e5a641`

## `muestra_consultas_educacion.csv`
25 casos por nivel, semillas 2027 a 2031. Capítulo 7.
**SHA-256:** `69fef932be9439e132cac942b02054132cc844b4f42774c476de4888459fae55`

## `cesareas_departamento_regimen_2024.csv`
Nacidos por parto espontáneo o por cesárea, y cuántos por cesárea, por departamento de residencia y régimen. Solo los 25 departamentos con 100 nacidos o más en cada casilla. Capítulos 8 y 9.
**SHA-256:** `071054892859572e65125ed32afd809f9daf7a403f6c3ddd1e49d8460dedadfb`

## `controles_departamento_educacion_2024.csv`
Nacidos y cuántas madres tuvieron ocho consultas o más, por departamento de residencia y nivel educativo. Solo los 27 departamentos con 100 nacidos o más en cada casilla. Capítulo 8.
**SHA-256:** `fbb98fae6dcb298c6d328c98f86d790102d168ad99c36693fa5d9bf685269c6a`

## `consultas_departamento_2024.csv`
Consultas prenatales por departamento de residencia, para los 27 con 3 000 nacidos o más con el dato. Las consultas de 12 o más van en 12. Capítulo 9.
**SHA-256:** `49ffc20439c9ffc7cd6f5f688f2dfd7830f9b25d9168852a3c2887177a215d0c`

## `muestra_consultas_departamento.csv`
40 casos por departamento, semillas 2027 a 2053. Capítulo 9.
**SHA-256:** `f9c950d0f296cda9130fac0e65e56bd2d4ae6120b6dd505fd68939de464b9386`

---

# Natalidad de Estados Unidos (capítulos 10 a 15)

- **Fuente:** National Center for Health Statistics, *Natality public use file, 2024*. Copia en CSV de NBER, descargada el 2026-12-27.
- **Son nacimientos de Estados Unidos**, no de Colombia: el DANE entrega peso, semanas y edad de la madre solo por intervalos.
- **Condiciones** (acuerdo de uso de datos de NCHS, leído el 2026-12-27): solo para informes y análisis estadísticos, sin intentar identificar a nadie ni cruzarlo con datos identificables. El acuerdo no dice si se pueden publicar extractos.
- **Por eso:** las dos tablas de conteos y resúmenes se pueden versionar; la muestra de registros queda fuera del repositorio. El docente decidió el 2026-12-27 que tampoco se incrusten sus valores en el material: el capítulo 10 usa casos simulados y el 11, promedios de diez casos.
- **Cómo se obtuvieron:** `python3 datos/preparar_unidades_4_5.py`. Base: residentes y partos de un solo bebé (3 517 151). Semanas: estimación obstétrica, la medida estándar de NCHS desde 2014 (guía, p. 65).

## `peso_eeuu_2024.csv`
Nacidos por peso en gramos, entre 500 y 6 000 g: 3 510 293. Fuera quedan 2 729 sin dato y 4 129 fuera del intervalo. Capítulos 10 y 11.
**SHA-256:** `ac8b1415665d2409c3a080e00bc0920dd004e0e4ba1f5140398ff208b526dd5d`

## `peso_semanas_eeuu_2024.csv`
Casos, media y percentiles 10, 50 y 90 del peso por semana de gestación (24 a 42), sexo y tabaco en el embarazo; solo casillas con 100 casos o más. Capítulos 12 a 15.
**SHA-256:** `cd0d061e54e022fc2f0d05b9e515b816c2f1c64bb2a6485455c8b39f5a027410`

## `simulados_cap10.csv`
300 nacimientos **simulados** con `python3 datos/simular_cap10.py` (semilla 2027), solo con las dos tablas resumidas anteriores: el peso se sortea de los conteos y la semana se asigna con un modelo por semana, sexo y tabaco. Ninguna fila corresponde a una persona. Capítulo 10.
**SHA-256:** `6ce4aaa5bf39f5dda187c001721e63adcf4d74cb504e58f7885ad9f7e33571d2`

## `muestra_nacimientos_eeuu.csv`
6 500 registros sorteados sin reemplazo con semilla 2027 y partidos en `densidad` (300), `ajuste` (200), `entrena` (2 000), `prueba` (2 000) y `calibra` (2 000). Sin fecha, lugar ni etnia. **No se versiona;** se entrega por el aula. Capítulos 11 a 15.
**SHA-256:** `7ffb7720c2d671f39b584aaaadeea46314cc629f6648070b7e25be9126e293a6`
