**Para la entrega 1 del proyecto (semana 8)** · Se hace en equipo, en una o dos sesiones · No hace falta instalar nada para las tres primeras partes

Al terminar tendrá una pregunta, un archivo que puede responderla y la certeza de que puede usarlo. Van en ese orden: quien empieza por el archivo suele acabar con una pregunta que a nadie le importa.

## 1. Antes de buscar, escriba una frase

Complete: «Queremos saber si **[qué]** cambia entre **[quiénes]**, porque a **[a quién]** le sirve para **[qué decisión]**».

Esa frase ya dice qué columnas necesita y qué clase de método le espera.

| Si su frase dice | Necesita | Lo verá en |
|---|---|---|
| «difiere entre dos grupos» | Una fila por caso y una columna que diga el grupo | Capítulos 5 y 6 |
| «cambió después de» | La misma persona o el mismo lugar, medido dos veces | Capítulo 4 |
| «difiere entre varias regiones» | Una columna con tres o más grupos | Capítulos 7 y 9 |
| «cambia entre tratamientos en el mismo sitio» | Cada sitio con todas las condiciones | Capítulo 8 |
| «se relaciona con» o «se puede predecir» | Dos o más medidas del mismo caso | Capítulos 12 a 15 |

## 2. Dónde buscar

| Lugar | Qué tiene | Qué mirar primero |
|---|---|---|
| [Datos Abiertos Colombia](https://www.datos.gov.co/) | Lo que publican las entidades del Estado: educación, salud, clima, transporte, contratos | La calidad depende de cada entidad. Pide [citar el portal y la fecha de actualización](https://herramientas.datos.gov.co/terminos) |
| [Microdatos del DANE](https://microdatos.dane.gov.co/) | Encuestas y registros anonimizados, una fila por persona, hogar o empresa | Lea las condiciones de cada operación. Este curso publica solo tablas de conteos porque reproducir los microdatos pide permiso escrito |
| [Banco Mundial](https://data.worldbank.org/) | Indicadores por país y año | Son pocos casos, uno por país, y vienen de fuentes distintas. Los que produce el Banco usan [CC BY 4.0](https://datacatalog.worldbank.org/public-licenses); sus microdatos no se pueden redistribuir |
| [Repositorio UCI](https://archive.ics.uci.edu/) | Conjuntos para practicar aprendizaje automático | Los donados hoy llevan [CC BY 4.0](https://archive.ics.uci.edu/contribute/donation); los antiguos pueden tener otra licencia. Muchos están tan usados que cuesta hacer una pregunta nueva |
| Datos propios | Lo que su equipo mida o pregunte | Autorización de cada persona, por escrito y antes de recoger |

Un archivo que alguien subió a un blog o a una red, sin decir de dónde salió, no sirve: usted no podría responder por él en la defensa.

## 3. Lea la ficha antes de descargar

Toda fuente seria trae una ficha: quién recogió los datos, cómo y qué significa cada columna. Búsquele estas ocho respuestas.

1. ¿Quién los recogió y para qué?
2. ¿Qué es una fila: una persona, un municipio, un municipio en un año?
3. ¿Es una muestra o están todos? Si es una muestra, ¿cómo se escogió?
4. ¿Las filas son independientes, o hay varias del mismo lugar o de la misma persona?
5. ¿Qué mide cada columna y en qué unidades?
6. ¿Cómo se marcan los datos faltantes: vacío, 9, 99, «ND»?
7. ¿De cuándo son y cuándo se actualizaron?
8. ¿Qué permite hacer la licencia?

**Un ejemplo real, con trampa.** El Ministerio de Educación publica [indicadores de preescolar, básica y media por municipio](https://www.datos.gov.co/d/nudc-7mev), de 2011 a 2024. Cada fila es un municipio en un año, así que hay catorce filas del mismo municipio: no son independientes. La ficha dice que los indicadores deben multiplicarse por 100 para leerlos como porcentajes. Estos son los cinco municipios de Boyacá con mayor deserción en 2024, tal como vienen:

| Municipio | Deserción (`deserci_n`) |
|---|---|
| Togüí | 6.25 |
| San Luis de Gaceno | 6 |
| Chitaraque | 5.17 |
| Cubará | 4.97 |
| Susacón | 4.64 |

Fuente: Portal de Datos Abiertos www.datos.gov.co, Ministerio de Educación Nacional; filas actualizadas el 13 de noviembre de 2025.

Si se multiplica, Togüí tendría una deserción de 625 %. Es imposible: esta columna ya viene en porcentaje, y la ficha no describe bien su propio archivo. **Mire siempre unos valores antes de creerle a la ficha**, y anote en su bitácora lo que encontró.

## 4. Tres maneras de traerlos

### Descargar el archivo

Es la más sencilla y basta para casi todos los proyectos. Guarde el archivo **sin tocarlo**, anote la dirección y la fecha, y haga los cambios en el código, nunca a mano en una hoja de cálculo.

### Pedir solo lo que necesita

Algunos portales responden preguntas: usted escribe la consulta en la dirección y recibe de vuelta una tabla pequeña. Eso es una **API**. En Datos Abiertos Colombia, cada conjunto tiene un código de ocho letras y números (aquí, `nudc-7mev`), y la consulta se arma con pocas palabras:

| Palabra | Qué hace |
|---|---|
| `$select` | Qué columnas, o qué cálculo |
| `$where` | Qué filas |
| `$group` | Por qué se agrupa |
| `$order` | En qué orden |
| `$limit` | Cuántas filas como máximo |

En R:

```r
base <- "https://www.datos.gov.co/resource/nudc-7mev.csv"
consulta <- c("$select" = "departamento, count(*) as n, avg(deserci_n) as media",
              "$where"  = "a_o='2024'",
              "$group"  = "departamento",
              "$order"  = "media DESC",
              "$limit"  = "5")
codificada <- vapply(consulta, URLencode, "", reserved = TRUE)
url <- paste0(base, "?", paste0(names(consulta), "=", codificada, collapse = "&"))
d <- read.csv(url, encoding = "UTF-8")
d$media <- round(d$media, 2)
print(d)
```

En Python:

```python
import pandas as pd
from urllib.parse import quote, urlencode

base = "https://www.datos.gov.co/resource/nudc-7mev.csv"
consulta = {"$select": "departamento, count(*) as n, avg(deserci_n) as media",
            "$where": "a_o='2024'",
            "$group": "departamento",
            "$order": "media DESC",
            "$limit": "5"}
url = base + "?" + urlencode(consulta, quote_via=quote)
d = pd.read_csv(url)
print(d.round(2))
```

El portal respondió esto el 28 de diciembre de 2026:

| departamento | n | media |
|---|---|---|
| Caquetá | 16 | 6.73 |
| Vichada | 4 | 6.35 |
| Putumayo | 13 | 5.92 |
| Valle del Cauca | 42 | 5.69 |
| Cesar | 25 | 5.38 |

Fuente: Portal de Datos Abiertos www.datos.gov.co, Ministerio de Educación Nacional.

Tres cuidados:

- **El tope silencioso.** Si no escribe `$limit`, el portal entrega [mil filas](https://dev.socrata.com/docs/queries/limit.html) y no avisa. En 2024 hay 1122 municipios: le faltarían 122 sin que nada lo diga. Cuente siempre las filas que recibió.
- **Qué es ese promedio.** Es el promedio de los municipios: el más pequeño pesa igual que la capital. No es la deserción del departamento.
- **Cambian con el tiempo.** Guarde en `datos/` el archivo que usó y la fecha. Si el portal cambia la forma de consultar o empieza a pedir una clave, descargue el archivo completo desde su página. Si le dan una clave, no la escriba en el código que entrega.

El Banco Mundial funciona parecido. Esta dirección trae la esperanza de vida de tres países: [`api.worldbank.org/v2/country/COL;PER;ECU/indicator/SP.DYN.LE00.IN?format=json&date=2019:2021`](https://api.worldbank.org/v2/country/COL;PER;ECU/indicator/SP.DYN.LE00.IN?format=json&date=2019:2021). No pide clave. Entrega [50 filas por página](https://datahelpdesk.worldbank.org/knowledgebase/articles/898581-api-basic-call-structures) si no se le dice otra cosa con `per_page`.

### Preguntarle a una base de datos

Si el archivo es grande o su equipo ya usa bases de datos, la misma consulta se escribe en **SQL**. Las palabras casi no cambian: `SELECT`, `WHERE`, `GROUP BY`, `ORDER BY` y `LIMIT`. Pruébelo con una tabla de conteos del curso (cesáreas por departamento y régimen, 2024). En R necesita el paquete `RSQLite`; en Python, `sqlite3` ya viene incluido.

```r
library(DBI)
sitio <- "https://raw.githubusercontent.com/JotaMao1985/Estadistica_No_Parametrica_Usta/main/"
d <- read.csv(paste0(sitio, "datos/cesareas_departamento_regimen_2024.csv"))
con <- dbConnect(RSQLite::SQLite(), ":memory:")
dbWriteTable(con, "partos", d)
r <- dbGetQuery(con, "
  SELECT regimen, SUM(nacidos) AS nacidos,
         ROUND(100.0 * SUM(cesareas) / SUM(nacidos), 1) AS pct_cesarea
  FROM partos
  GROUP BY regimen
  ORDER BY pct_cesarea DESC")
print(r)
dbDisconnect(con)
```

```python
import sqlite3
import pandas as pd

sitio = "https://raw.githubusercontent.com/JotaMao1985/Estadistica_No_Parametrica_Usta/main/"
d = pd.read_csv(sitio + "datos/cesareas_departamento_regimen_2024.csv")
con = sqlite3.connect(":memory:")
d.to_sql("partos", con, index=False)
r = pd.read_sql("""
  SELECT regimen, SUM(nacidos) AS nacidos,
         ROUND(100.0 * SUM(cesareas) / SUM(nacidos), 1) AS pct_cesarea
  FROM partos
  GROUP BY regimen
  ORDER BY pct_cesarea DESC""", con)
print(r)
```

Los dos dan lo mismo:

| regimen | nacidos | pct_cesarea |
|---|---|---|
| contributivo | 167510 | 56.8 |
| subsidiado | 233837 | 51.0 |
| no asegurado | 14008 | 40.6 |

Fuente: Departamento Administrativo Nacional de Estadística: www.dane.gov.co. Se suman los conteos antes de dividir, y así cada departamento pesa según sus nacidos. Pero la tabla trae solo los 25 departamentos con 100 nacidos o más en cada régimen: el 56.8 es el de esos departamentos. En todo el país, el contributivo tiene 56.7 (capítulo 16, sección 1). **Una suma solo vale para las filas que están en la tabla.**

## 5. ¿Puedo usarlos?

**La licencia.** Que un archivo se pueda descargar no significa que se pueda volver a publicar. Las más comunes:

- **CC BY 4.0:** puede compartir y transformar si [da crédito, enlaza la licencia y dice qué cambió](https://creativecommons.org/licenses/by/4.0/deed.es).
- **CC BY-SA 4.0:** lo mismo, y lo que publique a partir de ellos lleva esa misma licencia. Es la del ejemplo de educación.
- **Sin licencia a la vista:** pregunte a quien los publica. Mientras no haya respuesta, no los suba.

**Las personas.** En Colombia, un [dato personal](https://normograma.dian.gov.co/dian/compilacion/docs/ley_1581_2012.htm) es cualquier información que pueda asociarse a una persona determinada o determinable (Ley 1581 de 2012, artículo 3). Tratarlo exige autorización previa, expresa e informada, salvo las excepciones del artículo 10. Son **sensibles**, entre otros, los de salud, vida sexual, origen étnico, orientación política, creencias, sindicatos y datos biométricos (artículo 5).

Quitar el nombre no siempre basta. En un municipio pequeño, la edad, la ocupación y la fecha pueden señalar a una sola persona. Si duda, agrupe: publique conteos y no filas. Si va a recoger datos propios, muéstrele antes el formato de autorización al docente.

## 6. ¿Sirven para la pregunta?

Abra el archivo y compruebe esto antes de enamorarse de él.

- **Casos en el grupo más pequeño.** Cuéntelos después de quitar los faltantes. Con tres por grupo, una prueba de rangos de dos colas nunca llega al 5 % (capítulo 5).
- **Escala.** ¿Son números que se pueden restar, un orden o solo nombres? (capítulo 1).
- **Dependencia.** Si hay varios años del mismo lugar, escoja uno, trabaje con el cambio o use el lugar como bloque.
- **Quién falta.** Los faltantes rara vez caen al azar. Mire en qué grupos se concentran.
- **¿Están todos?** Si tiene todos los municipios, el p-valor no habla de otros municipios. Diga qué azar está imaginando, o describa sin contrastar.

## 7. Con ayuda de la IA

Primero escriba la frase de la parte 1 sin ayuda. Después un asistente puede servirle para esto:

- «Esta es mi pregunta: [péguela]. Hágame cinco preguntas que debería poder responder sobre los datos antes de usarlos. No me proponga conjuntos todavía».
- «Esta es la descripción de las columnas: [péguela]. ¿Cuáles podrían estar mal entendidas y cómo lo compruebo mirando los valores?».

**Compruebe siempre.** Un asistente puede inventar un conjunto de datos, su dirección o el nombre de una columna. Si le recomienda uno, abra la página usted mismo y busque ahí la ficha. No le pegue filas con datos de personas.

## 8. Lista para la entrega 1

Una página con todo esto:

- [ ] La pregunta y a quién le sirve
- [ ] Qué es una fila y si las filas son independientes
- [ ] Las variables que usará, con su escala y sus unidades
- [ ] Quién recogió los datos, cuándo, la dirección y la fecha en que los descargó
- [ ] La licencia o el permiso, y por qué no exponen a nadie
- [ ] Cuántos casos hay en el grupo más pequeño, sin contar faltantes
- [ ] A qué población se refiere la conclusión
- [ ] Un valor extraño que encontró al mirar el archivo y qué hizo con él
- [ ] Dos riesgos, y el plan si alguno se cumple

El conjunto no puede ser uno de los que usan los capítulos, los talleres, los casos o esta guía. Las condiciones completas están en la [guía del proyecto](guia.html).
