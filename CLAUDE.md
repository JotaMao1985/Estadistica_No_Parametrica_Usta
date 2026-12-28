# CLAUDE.md — Estadística No Paramétrica (USTA, 2027-I por confirmar)

Material del curso: 16 capítulos HTML, cada uno con taller Quarto, diapositivas y banco Moodle.
Este archivo guarda **reglas**. La historia va en `Vault/Bitácora.md`; no la escriba aquí.

## Por dónde empezar
1. `Vault/00 Inicio.md`: en qué fase vamos y qué falta decidir.
2. `PLAN_MATERIAL_ESTADISTICA_NO_PARAMETRICA.md`: el plan aprobado.
3. `Material html/README.md`: cómo se escribe, se estampa y se verifica un capítulo.

## Reglas
- **Se trabaja por fases con control del docente.** Al llegar a un control, detenerse. Las
  fases 0 a 5 están aprobadas (control F, 2026-12-27).
- **El repositorio es público.** No se versionan `Vault/`, `.obsidian/`, `Banco Moodle/`,
  `instrumentos/`, `talleres/clave/`, `datos/privado/` ni el syllabus. `git add` con rutas
  explícitas; nunca `git add -A`.
- **Microdatos fuera.** El DANE prohíbe reproducirlos sin visto bueno escrito. Se publican
  agregados con la cita: «Fuente: Departamento Administrativo Nacional de Estadística: www.dane.gov.co».
  Tampoco se publican pesos individuales de NCHS: ni el archivo de la muestra ni sus valores en el HTML.
- **Nada se cita sin haberlo leído**, con página y edición. El PDF local de Kloke y McKean es la
  1.ª edición, no la 2.ª del syllabus.
- **Toda cifra se ejecuta** en R y en Python. Si difieren, se explica por qué.
- **Todo p-valor lleva tamaño del efecto e incertidumbre.**
- Trato de «usted». Paleta USTA. Tope de 420 KB por capítulo.
- Solo una sesión a la vez edita `Material html/_plantilla/` y `Vault/`: la maestra.
  Quien escribe un capítulo toca solo `Vault/Construcción/capNN/` y los derivados de ese capítulo.
- Los capítulos se escriben con la skill `enp-capitulo` y se arman con `_plantilla/construir_capitulo.py`.
  El HTML no se edita a mano.
- No editar los `.xlsx` de `~/Documents/Desktop/Syllabus 2024-1`. El syllabus vigente es
  `entregables/Syllabus Estadistica No Parametrica - Modernizado 2026_2.xlsx`.

## Entorno
`conda activate no-parametrica` (crear con `entorno/environment.yml`) · `Rscript entorno/instalar.R`
· comprobar con `python3 entorno/humo.py`. Quarto viene con RStudio:
`/Applications/RStudio.app/Contents/Resources/app/quarto/bin/quarto`.
