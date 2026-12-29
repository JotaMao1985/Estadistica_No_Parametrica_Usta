**RA6** · Equipos de dos o tres · Se entrega una carpeta que se compila en otro computador · Defensa oral obligatoria

Escoja una pregunta que le importe a alguien y respóndala con métodos del curso. Se evalúa si la respuesta se sostiene, no si el método es vistoso ni si el resultado es «significativo».

[Descargar la plantilla de la carpeta (.zip)](plantilla.zip) · Trae un informe modelo que ya compila. Los pasos están en el capítulo 16 y en su `LEAME.md`.

## Qué se entrega y cuándo

| Entrega | Momento | Contenido |
|---|---|---|
| 1. Pregunta y datos | Semana 8 | Una página: pregunta, a quién le sirve, unidad de análisis, variables y su escala, origen de los datos, permiso de uso y dos riesgos |
| 2. Plan y borrador | Cuando el docente apruebe la entrega 1 | Plan escrito antes de mirar los resultados (`plan.md`) y un `.qmd` que ya compila con los datos |
| 3. Informe final | Antes de las sustentaciones | La carpeta completa |
| 4. Defensa | Semanas de sustentación | 15 minutos por equipo: 8 de exposición y 7 de preguntas, con al menos una para cada integrante |

Lea esta guía antes de la semana 8. El capítulo 16 llega al final del curso y no hace falta para la entrega 1. Las fechas exactas, el lugar de entrega y el porcentaje en la nota los fija el docente.

**La entrega 1 se aprueba si** la pregunta se puede responder con esos datos y con métodos del curso; se conocen su origen y su permiso de uso y no exponen a nadie; está clara la unidad de análisis y si los casos son independientes; hay casos suficientes en el grupo más pequeño, y el equipo sabe a qué población infiere.

## Los datos

¿No sabe por dónde empezar? [Consiga sus datos](datos.html) explica dónde buscar, cómo leer la ficha, cómo traerlos y qué revisar, con la lista para la entrega 1.

- Son reales y usted puede decir de dónde vienen, quién los recogió, cuándo y con qué condiciones de uso. Se aceptan datos propios si las personas autorizaron su uso.
- No suba datos personales a un repositorio público ni a un asistente de IA. Si no pueden publicarse, entregue el código, un diccionario de variables y un resumen agregado, y muestre los datos en la defensa.
- No repita un conjunto de datos de los capítulos, los talleres o los casos.

## El informe

Máximo 8 páginas al imprimir el HTML en tamaño carta, sin contar el código.

1. **Pregunta y contexto**, en términos de quien la hace.
2. **Datos y diseño:** población a la que se infiere, escala de cada variable, dependencia entre casos, faltantes.
3. **Método:** por qué ese y no otro, con sus supuestos. Qué se decidió antes de ver los resultados y qué después.
4. **Resultados:** cada conclusión con el tamaño del efecto y su incertidumbre. Si hay varios contrastes, cuántos fueron y cómo se ajustaron.
5. **Comprobación:** una cifra clave obtenida por una segunda vía (otro programa u otro método) y un análisis de sensibilidad (repetir con otra decisión razonable y ver si cambia la conclusión).
6. **Límites:** qué no se puede afirmar y qué haría cambiar la conclusión.
7. **Declaración de uso de IA** y referencias.

Use al menos **dos** clases de métodos del curso y justifique cada una. Por ejemplo, un contraste y un intervalo por remuestreo; o una curva y la evaluación de sus predicciones. Usar más no suma puntos.

## La carpeta

- `LEAME.md`: qué instalar y qué orden corre todo.
- Datos sin modificar, código y resultados en carpetas separadas.
- Versiones registradas (`renv.lock`, `environment.yml` o equivalente) y semillas.
- Historia de git con aportes de cada integrante.
- `bitacora_ia.md`: qué se pidió, qué se recibió, qué se aceptó, qué se cambió y cómo se verificó. Si no usó IA, dígalo.

**Prueba de compilación.** Otro equipo descarga la carpeta, sigue las instrucciones y anota qué falló. Corríjalo antes de entregar.

## La defensa

Cualquier integrante debe poder explicar cualquier parte. Le pueden pedir que ejecute algo, que cambie un supuesto o que haga una cuenta pequeña a mano. Se hace sin asistencia de IA. «No lo sé, y lo averiguaría así» es una respuesta válida.

## Con qué se evalúa

| En el informe | Se busca |
|---|---|
| Pregunta, datos y diseño | Que la pregunta oriente todo y estén tratados población, escalas, dependencia y faltantes |
| Elección del método | Que se justifique contra una alternativa y se revisen los supuestos que importan |
| Resultados | Efecto e incertidumbre en cada conclusión; contrastes contados |
| Comprobación | Segunda vía y sensibilidad, con las diferencias explicadas |
| Reproducibilidad | Que compile en otro equipo con las instrucciones y dé las mismas cifras |
| Límites y redacción | Que diga qué no se puede afirmar y lo entienda quien hizo la pregunta |
| Declaración de IA | Una bitácora concreta, con correcciones y verificación |

| En la defensa (individual) | Se busca |
|---|---|
| Explica el método | Con sus palabras, qué supone y qué pasa si falla |
| Lee las cifras | Interpreta efecto e intervalo sin cambiarles el significado |
| Responde a un cambio | Anticipa qué cambiaría y cómo comprobarlo |
| Da cuenta de sus decisiones | Lo que hizo, lo que descartó y lo que hizo la IA |

Un informe con datos personales expuestos se devuelve hasta corregirlo. Las cifras o fuentes inventadas se tratan según el reglamento. Un resultado «no significativo» bien informado no baja la nota.
