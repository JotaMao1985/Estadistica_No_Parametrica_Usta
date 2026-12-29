# Estadística No Paramétrica

Material de estudio del curso, Universidad Santo Tomás. Dieciséis capítulos en R y Python.

Abra `index.html`: desde ahí se llega a los capítulos, las diapositivas, los cuadernos y los talleres.

Para empezar no hay que instalar nada: los cuadernos de `cuadernos/` se abren en Google Colab desde la portada de cada capítulo. La instalación hace falta para los talleres.

## Preparar el computador

Python, con conda:

    conda env create -f entorno/environment.yml
    conda activate no-parametrica

R 4.6 o posterior:

    Rscript entorno/instalar.R

Comprobar que está todo:

    python entorno/humo.py

Los talleres son documentos de Quarto (`talleres/ENP-NN.qmd`); se abren en RStudio, VS Code o Positron.

## Qué hay en cada carpeta

- `Material html/`: los capítulos, las diapositivas y la plantilla con que se construyen.
- `talleres/`: los talleres.
- `cuadernos/`: los programas de cada capítulo, uno en R y otro en Python. Los genera `Material html/_plantilla/cuadernos.py`; no se editan a mano.
- `proyecto/`: la guía del proyecto final, la guía «Consiga sus datos» y la plantilla de la carpeta, que ya compila.
- `datos/`: las tablas, con su origen, condiciones de uso y huella en `MANIFIESTO.md`.
- `entorno/`: la instalación.

La muestra `muestra_nacimientos_eeuu.csv`, que usan los talleres 11 a 15, no se publica: la entrega el docente por el aula.

Docente y diseño del material: Javier Mauricio Sierra.
