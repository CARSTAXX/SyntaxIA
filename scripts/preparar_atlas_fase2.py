import json
import re
import sys
import zipfile
from pathlib import Path

import numpy as np
import trimesh


# ==========================================================
# SYNTAXIA — ATLAS HUMANO 3D
# FASE 2: CONVERSIÓN DE BODYPARTS3D OBJ A GLB
# ==========================================================

PROJECT_ROOT = Path(__file__).resolve().parent.parent

OUTPUT_DIR = (
    PROJECT_ROOT
    / "public"
    / "models"
    / "human"
)

CATALOG_PATH = OUTPUT_DIR / "catalogo.json"

# Ubicación del ZIP original.
# Colócalo en la raíz del proyecto React.
SOURCE_ZIP = (
    PROJECT_ROOT
    / "isa_BP3D_4.0_obj_99.zip"
)

# Nuevas estructuras anatómicas verificadas
STRUCTURES = [
    {
        "id": "FJ3237",
        "nombre": "Clavícula izquierda",
        "capa": "esqueleto",
        "color": "#E8DDD0",
    },
    {
        "id": "FJ3362",
        "nombre": "Clavícula derecha",
        "capa": "esqueleto",
        "color": "#E8DDD0",
    },
    {
        "id": "FJ3262",
        "nombre": "Húmero izquierdo",
        "capa": "esqueleto",
        "color": "#E8DDD0",
    },
    {
        "id": "FJ3368",
        "nombre": "Húmero derecho",
        "capa": "esqueleto",
        "color": "#E8DDD0",
    },
    {
        "id": "FJ3289",
        "nombre": "Mandíbula",
        "capa": "esqueleto",
        "color": "#E8DDD0",
    },
    {
        "id": "FJ2564",
        "nombre": "Estómago",
        "capa": "organos",
        "color": "#C77B87",
    },
    {
        "id": "FJ2816",
        "nombre": "Lóbulo caudado del hígado",
        "capa": "organos",
        "color": "#A55A55",
    },
]


def extract_metadata(text):
    """Extrae identificadores y nombre anatómico original."""

    def find(pattern):
        match = re.search(
            pattern,
            text,
            flags=re.MULTILINE
        )
        return match.group(1).strip() if match else ""

    return {
        "nombreOriginal": find(
            r"^# English name\s*:\s*(.+)$"
        ),
        "fma": find(
            r"^# Concept ID\s*:\s*(.+)$"
        ),
    }


def load_mesh(obj_data):
    """
    Lee la geometría OBJ desde sus bytes.

    Mantiene las coordenadas anatómicas compartidas.
    """

    import io

    mesh = trimesh.load(
        io.BytesIO(obj_data),
        file_type="obj",
        force="mesh",
        process=False
    )

    if isinstance(mesh, trimesh.Scene):
        mesh = mesh.to_geometry()

    if not isinstance(mesh, trimesh.Trimesh):
        raise ValueError("No se pudo interpretar la geometría.")

    if mesh.vertices.size == 0:
        raise ValueError("El modelo no contiene vértices.")

    if mesh.faces.size == 0:
        raise ValueError("El modelo no contiene caras.")

    return mesh


def transform_mesh(mesh):
    """
    BodyParts3D utiliza milímetros.

    Convertimos a metros y orientamos Z como
    eje vertical Y de Three.js.

    IMPORTANTE:
    Los GLB de la Fase 1 deben usar exactamente
    esta misma transformación para que las piezas
    coincidan espacialmente.
    """

    vertices = np.asarray(
        mesh.vertices,
        dtype=np.float64
    ).copy()

    vertices /= 1000.0

    # Rotación de -90 grados sobre el eje X:
    # (x, y, z) -> (x, z, -y)
    transformed = np.column_stack([
        vertices[:, 0],
        vertices[:, 2],
        -vertices[:, 1]
    ])

    mesh.vertices = transformed

    # La rotación conserva la orientación de las caras.
    # Recalcular normales después de modificar vértices.
    mesh.fix_normals()

    return mesh


def load_existing_catalog():
    if not CATALOG_PATH.exists():
        return []

    with CATALOG_PATH.open(
        "r",
        encoding="utf-8"
    ) as file:
        data = json.load(file)

    if not isinstance(data, list):
        raise ValueError(
            "El catálogo existente debe ser una lista JSON."
        )

    return data


def save_catalog(existing, new_items):
    """
    Actualiza el catálogo sin borrar
    las estructuras de la Fase 1.
    """

    by_id = {}

    for item in existing:
        if isinstance(item, dict) and item.get("id"):
            by_id[item["id"]] = item

    for item in new_items:
        by_id[item["id"]] = item

    merged = list(by_id.values())

    with CATALOG_PATH.open(
        "w",
        encoding="utf-8"
    ) as file:
        json.dump(
            merged,
            file,
            ensure_ascii=False,
            indent=2
        )

    return merged


def main():
    print("\n" + "=" * 55)
    print("SYNTAXIA — ATLAS HUMANO 3D")
    print("BodyParts3D — Conversión Fase 2")
    print("=" * 55)

    if not SOURCE_ZIP.exists():
        print("\nERROR: No se encontró el ZIP original.")
        print(f"Ruta esperada: {SOURCE_ZIP}")
        sys.exit(1)

    OUTPUT_DIR.mkdir(
        parents=True,
        exist_ok=True
    )

    existing_catalog = load_existing_catalog()
    converted = []

    with zipfile.ZipFile(SOURCE_ZIP, "r") as archive:
        zip_files = {
            Path(name).name: name
            for name in archive.namelist()
            if name.lower().endswith(".obj")
        }

        for structure in STRUCTURES:
            model_id = structure["id"]
            obj_filename = f"{model_id}.obj"

            print(f"\nProcesando {structure['nombre']}...")

            if obj_filename not in zip_files:
                print(f"  No encontrado: {obj_filename}")
                continue

            try:
                obj_data = archive.read(
                    zip_files[obj_filename]
                )

                # Los metadatos están en comentarios OBJ.
                header = obj_data[
                    :min(len(obj_data), 8192)
                ].decode(
                    "utf-8",
                    errors="replace"
                )

                metadata = extract_metadata(header)

                mesh = load_mesh(obj_data)
                mesh = transform_mesh(mesh)

                output_path = (
                    OUTPUT_DIR / f"{model_id}.glb"
                )

                mesh.export(
                    str(output_path),
                    file_type="glb"
                )

                record = {
                    "id": model_id,
                    "nombre": structure["nombre"],
                    "nombreOriginal": metadata[
                        "nombreOriginal"
                    ],
                    "fma": metadata["fma"],
                    "capa": structure["capa"],
                    "color": structure["color"],
                    "url": (
                        f"/models/human/{model_id}.glb"
                    )
                }

                converted.append(record)

                size_mb = (
                    output_path.stat().st_size
                    / 1024
                    / 1024
                )

                print(
                    f"  OK: {output_path.name}"
                )
                print(
                    f"  Tamaño: {size_mb:.2f} MB"
                )
                print(
                    f"  Vértices: {len(mesh.vertices):,}"
                )

            except Exception as error:
                print(
                    f"  ERROR en {model_id}: {error}"
                )

    if converted:
        catalog = save_catalog(
            existing_catalog,
            converted
        )

        print("\n" + "=" * 55)
        print("CONVERSIÓN FINALIZADA")
        print("=" * 55)
        print(f"Modelos nuevos: {len(converted)}")
        print(f"Total en catálogo: {len(catalog)}")
        print(f"Carpeta: {OUTPUT_DIR}")

    else:
        print(
            "\nNo se convirtieron modelos. "
            "El catálogo no fue modificado."
        )


if __name__ == "__main__":
    main()