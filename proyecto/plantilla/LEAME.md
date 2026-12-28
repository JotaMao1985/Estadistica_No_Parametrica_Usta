# Título del proyecto

Equipo: nombres de los integrantes.

Esta carpeta es una plantilla que ya funciona, con un informe modelo sobre cesáreas. Compílela primero como está. Después cambie los datos, el plan y el informe por los suyos.

## Qué instalar

- R 4.x (o Python 3.12) y Quarto (viene con RStudio; si no, https://quarto.org).
- El informe modelo en R no necesita paquetes adicionales aparte de `knitr` y `rmarkdown`. En Python: `pandas`, `numpy`, `scipy` y `jupyter`.

## Qué orden corre todo

En RStudio, abra esta carpeta como proyecto y pulse **Render** en `codigo/informe.qmd`. O en una terminal situada en esta carpeta:

    quarto render codigo/informe.qmd

En Python: `quarto render codigo/informe-python.qmd --no-execute-daemon`.

Las rutas se escriben desde esta carpeta (`datos/...`), porque `_quarto.yml` lo fija así.

## Versiones

- R: `renv::init()` una vez; `renv::snapshot()` al agregar paquetes. Quien descarga corre `renv::restore()`.
- Conda: `conda env export --from-history > environment.yml`, y a mano los paquetes instalados con pip. Quien descarga corre `conda env create -f environment.yml`.

## Qué hay en cada carpeta

| Ruta | Contenido |
|---|---|
| `datos/` | Originales y su diccionario; ningún programa los modifica |
| `codigo/` | El informe y los programas |
| `resultados/` | Lo que se puede volver a generar; git no lo guarda |
| `plan.md` | Lo decidido antes de calcular |
| `bitacora_ia.md` | Peticiones a la IA y cómo se verificaron |
