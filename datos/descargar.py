#!/usr/bin/env python3
"""Descarga los archivos originales a `datos/privado/`, que git ignora.

    python3 datos/descargar.py --lista     # qué hay, de dónde y cuánto pesa; no descarga
    python3 datos/descargar.py dane
    python3 datos/descargar.py cdc

Los originales NO se publican: las condiciones del DANE prohíben reproducir el
microdato en medios de acceso múltiple sin su visto bueno escrito. Al repositorio
solo van las tablas agregadas que cada capítulo use, con su SHA-256 en
`MANIFIESTO.md` y la cita que exige la fuente.
"""
import hashlib
import sys
import urllib.request
from pathlib import Path

PRIVADO = Path(__file__).resolve().parent / "privado"
FUENTES = {
    "dane": ("https://microdatos.dane.gov.co/index.php/catalog/878/download/24461",
             "BD-EEVV-Nacimientos-2024.zip", 29_261_670,
             "Fuente: Departamento Administrativo Nacional de Estadística: www.dane.gov.co"),
    "cdc": ("https://data.nber.org/nvss/natality/csv/2024/natality2024us.zip",
            "natality2024us.zip", 199_583_331,
            "National Center for Health Statistics, natalidad 2024 (copia en CSV del NBER)"),
}


def main(args):
    if not args or args == ["--lista"]:
        for k, (url, nombre, n, cita) in FUENTES.items():
            print(f"{k:5} {nombre:32} {n / 1e6:7.1f} MB  {url}\n      {cita}")
        return 0
    if any(a not in FUENTES for a in args):
        print(f"opciones: --lista, {', '.join(FUENTES)}")
        return 2
    PRIVADO.mkdir(exist_ok=True)
    for a in args:
        url, nombre, esperado, _ = FUENTES[a]
        destino, parcial = PRIVADO / nombre, PRIVADO / (nombre + ".parcial")
        if destino.exists():
            print(f"{nombre}: ya estaba; no se toca")
        else:
            h = hashlib.sha256()
            pedido = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(pedido, timeout=60) as r, open(parcial, "wb") as f:
                while bloque := r.read(1 << 20):
                    f.write(bloque)
                    h.update(bloque)
            n = parcial.stat().st_size
            if n != esperado:
                print(f"✗ {nombre}: {n} bytes; se esperaban {esperado}. Queda como .parcial: "
                      f"la fuente cambió o la descarga se cortó")
                return 1
            parcial.rename(destino)
            print(f"{nombre}: {n} bytes · SHA-256 {h.hexdigest()}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
