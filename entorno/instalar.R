#!/usr/bin/env Rscript
# Paquetes de R del curso Estadística No Paramétrica · Universidad Santo Tomás 2027-I
#
#   Rscript entorno/instalar.R              # instala lo que falte y comprueba que cargue
#   Rscript entorno/instalar.R --revisar    # solo dice qué falta; no instala nada

espejo <- "https://cloud.r-project.org"

paquetes <- c(
  "digest",      # SHA-256 de los archivos congelados
  # U1 y U2
  "coin", "boot", "infer", "rstatix",
  # U3: k muestras, bloques, post-hoc
  "PMCMRplus", "dunn.test", "clinfun", "DescTools",
  # U4: densidades y ajuste
  "ks", "nortest",
  # U5: regresión y aprendizaje automático
  "mgcv", "quantreg", "ranger", "FNN", "xgboost",
  # U6: predicción conforme (`conformalInference` no está en CRAN)
  "probably",
  # Acompañan al texto base y a Hollander, Wolfe y Chicken
  "Rfit", "NSM3",
  # Banco de preguntas
  "exams"
)

faltan <- paquetes[!vapply(paquetes, requireNamespace, logical(1), quietly = TRUE)]

if ("--revisar" %in% commandArgs(trailingOnly = TRUE)) {
  cat(if (length(faltan)) paste("Faltan:", paste(faltan, collapse = ", ")) else "No falta ninguno.", "\n")
  quit(status = as.integer(length(faltan) > 0))
}

if (length(faltan)) {
  cat("Instalando:", paste(faltan, collapse = ", "), "\n")
  install.packages(faltan, repos = espejo)
}

# Se comprueba que CARGUEN: uno instalado a medias aparece como presente.
malos <- paquetes[!vapply(paquetes, function(p) tryCatch({
  suppressPackageStartupMessages(loadNamespace(p)); TRUE
}, error = function(e) FALSE), logical(1))]
if (length(malos)) {
  cat("\nNO CARGAN:", paste(malos, collapse = ", "), "\n")
  quit(status = 1)
}
cat("\nLos", length(paquetes), "paquetes cargan correctamente.\n")
