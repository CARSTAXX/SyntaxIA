"""
SYNTAXIA — ATLAS HUMANO 3D
FASE 3: AMPLIACIÓN DEL SISTEMA DIGESTIVO

Convierte 9 modelos OBJ de BodyParts3D a GLB.

- Verifica que cada OBJ tenga el FMA esperado.
- Conserva las coordenadas anatómicas originales.
- Convierte milímetros a metros.
- Ajusta el eje vertical para Three.js.
- Agrega los modelos al catálogo existente.
- No elimina los 12 modelos anteriores.

REQUISITO:
    pip install trimesh

EJECUCIÓN:
    python scripts/ampliar_atlas_digestivo.py isa_BP3D_4.0_obj_99.zip
"""

import argparse
import io
import json
import re
import zipfile

from pathlib import Path

import trimesh


MODELOS = {
    "FJ1895": {
        "nombre": "Páncreas",
        "fma": "FMA7198",
        "color": "#E4B86C",
    },
    "FJ2817": {
        "nombre": "Vesícula biliar",
        "fma": "FMA7202",
        "color": "#65A66A",
    },
    "FJ2573": {
        "nombre": "Duodeno",
        "fma": "FMA7206",
        "color": "#D88D78",
    },
    "FJ2563": {
        "nombre": "Esófago",
        "fma": "FMA7131",
        "color": "#C97F75",
    },
    "FJ2566": {
        "nombre": "Colon ascendente",
        "fma": "FMA14545",
        "color": "#B97F69",
    },
    "FJ2572": {
        "nombre": "Colon transverso",
        "fma": "FMA14546",
        "color": "#B97F69",
    },
    "FJ2567": {
        "nombre": "Colon descendente",
        "fma": "FMA14547",
        "color": "#B97F69",
    },
    "FJ2571": {
        "nombre": "Recto",
        "fma": "FMA14544",
        "color": "#BC7C76",
    },
    "FJ2565": {
        "nombre": "Apéndice vermiforme",
        "fma": "FMA14542",
        "color": "#C98C80",
    },
}


def obtener_fma(contenido):
    cabecera = contenido[:2000].decode(
        "utf-8",
        errors="replace",
    )

    coincidencia = re.search(
        r"^# Concept ID\s*:\s*(FMA\d+)",
        cabecera,
        re.MULTILINE,
    )

    return coincidencia.group(1) if coincidencia else None


def obtener_nombre_original(contenido):
    cabecera = contenido[:2000].decode(
        "utf-8",
        errors="replace",
    )

    coincidencia = re.search(
        r"^# English name\s*:\s*(.+)$",
        cabecera,
        re.MULTILINE,
    )

    return coincidencia.group(1).strip() if coincidencia else ""


def convertir_obj_a_glb(contenido, destino):
    modelo = trimesh.load(
        io.BytesIO(contenido),
        file_type="obj",
        process=False,
    )

    if isinstance(modelo, trimesh.Scene):
        modelo = modelo.to_geometry()

    # OBJ original: milímetros.
    # Visor 3D: metros.
    modelo.apply_scale(0.001)

    # BodyParts3D: eje Z vertical.
    # Three.js: eje Y vertical.
    rotacion = trimesh.transformations.rotation_matrix(
        -3.141592653589793 / 2,
        [1, 0, 0],
    )

    modelo.apply_transform(rotacion)

    # No recentrar: los órganos deben conservar
    # sus posiciones relativas originales.
    modelo.export(destino)


def main():
    parser = argparse.ArgumentParser()

    parser.add_argument(
        "zip",
        type=Path,
        help="Archivo ZIP original de BodyParts3D",
    )

    parser.add_argument(
        "--salida",
        type=Path,
        default=Path("public/models/human"),
    )

    args = parser.parse_args()

    if not args.zip.exists():
        raise FileNotFoundError(
            f"No se encontró el ZIP: {args.zip}"
        )

    args.salida.mkdir(
        parents=True,
        exist_ok=True,
    )

    catalogo_path = args.salida / "catalogo.json"

    # Conservar las estructuras ya instaladas.
    if catalogo_path.exists():
        catalogo = json.loads(
            catalogo_path.read_text(
                encoding="utf-8"
            )
        )

        if not isinstance(catalogo, list):
            raise ValueError(
                "catalogo.json debe contener una lista."
            )
    else:
        catalogo = []

    existentes = {
        item["id"]: item
        for item in catalogo
        if isinstance(item, dict) and "id" in item
    }

    procesados = 0

    with zipfile.ZipFile(args.zip) as archivo_zip:
        archivos = {
            Path(nombre).name: nombre
            for nombre in archivo_zip.namelist()
            if nombre.lower().endswith(".obj")
        }

        for codigo, datos in MODELOS.items():
            nombre_archivo = f"{codigo}.obj"

            if nombre_archivo not in archivos:
                print(
                    f"NO ENCONTRADO: {nombre_archivo}"
                )
                continue

            contenido = archivo_zip.read(
                archivos[nombre_archivo]
            )

            fma_real = obtener_fma(contenido)
            fma_esperado = datos["fma"]

            if fma_real != fma_esperado:
                print(
                    f"FMA INCORRECTO: {codigo} "
                    f"esperado={fma_esperado} "
                    f"real={fma_real}"
                )
                continue

            destino = args.salida / f"{codigo}.glb"

            try:
                convertir_obj_a_glb(
                    contenido,
                    destino,
                )
            except Exception as error:
                print(
                    f"ERROR AL CONVERTIR {codigo}: {error}"
                )
                continue

            registro = {
                "id": codigo,
                "nombre": datos["nombre"],
                "nombreOriginal": (
                    obtener_nombre_original(contenido)
                    or datos["nombre"]
                ),
                "fma": fma_real,
                "capa": "organos",
                "color": datos["color"],
                "url": f"/models/human/{codigo}.glb",
            }

            existentes[codigo] = registro

            procesados += 1

            print(
                f"OK: {datos['nombre']} "
                f"({codigo}, {fma_real})"
            )

    catalogo_actualizado = list(existentes.values())

    catalogo_path.write_text(
        json.dumps(
            catalogo_actualizado,
            ensure_ascii=False,
            indent=2,
        ),
        encoding="utf-8",
    )

    print()
    print("====================================")
    print("SYNTAXIA — FASE 3")
    print("====================================")
    print(f"Modelos nuevos convertidos: {procesados}")
    print(f"Total en catálogo: {len(catalogo_actualizado)}")
    print(f"Directorio: {args.salida}")
    print("====================================")


if __name__ == "__main__":
    main()