"""
============================================================
SYNTAXIA — ATLAS HUMANO 3D
FASE 4: AMPLIACIÓN DEL SISTEMA RESPIRATORIO
============================================================

Convierte 5 modelos OBJ de BodyParts3D 4.0 a GLB:

    FJ2541 - Tráquea
    FJ2450 - Bronquio principal izquierdo
    FJ2539 - Bronquio principal derecho
    FJ2770 - Epiglotis
    FJ3131 - Diafragma

FUNCIONES:

- Verifica los identificadores FMA originales.
- Comprueba que cada archivo OBJ exista en el ZIP.
- Conserva las coordenadas anatómicas originales.
- Convierte las unidades de milímetros a metros.
- Ajusta el eje vertical para Three.js.
- Genera archivos GLB compatibles con React Three Fiber.
- Mantiene las 21 estructuras ya instaladas.
- Actualiza catalogo.json sin crear duplicados.
- No incorpora modelos cuya conversión falle.
- No modifica HumanBody3D.js ni HumanAtlasExplorer.js.
- No elimina archivos GLB anteriores.

IMPORTANTE:

Los pulmones completos todavía no están incluidos en
esta fase. Se incorporarán cuando se disponga de modelos
anatómicos compatibles.

REQUISITOS:

    pip install trimesh

EJECUCIÓN:

    python scripts/ampliar_atlas_respiratorio.py isa_BP3D_4.0_obj_99.zip

SALIDA:

    public/models/human/FJ2541.glb
    public/models/human/FJ2450.glb
    public/models/human/FJ2539.glb
    public/models/human/FJ2770.glb
    public/models/human/FJ3131.glb

    public/models/human/catalogo.json

FUENTE:

BodyParts3D, (c) The Database Center for Life Science.
Licencia Creative Commons Attribution-Share Alike 2.1 Japan.

============================================================
"""

import argparse
import io
import json
import math
import re
import zipfile

from pathlib import Path

import trimesh


# ============================================================
# CONFIGURACIÓN GENERAL
# ============================================================

FASE = "FASE 4 — SISTEMA RESPIRATORIO"

DIRECTORIO_SALIDA = Path(
    "public/models/human"
)

NOMBRE_CATALOGO = "catalogo.json"

ESCALA = 0.001

CAPA = "organos"


# ============================================================
# MODELOS RESPIRATORIOS VERIFICADOS
# ============================================================

MODELOS = {
    "FJ2541": {
        "nombre": "Tráquea",
        "nombreOriginal": "Trachea",
        "fma": "FMA7394",
        "capa": "organos",
        "color": "#76B9C4",
    },

    "FJ2450": {
        "nombre": "Bronquio principal izquierdo",
        "nombreOriginal": "Left main bronchus",
        "fma": "FMA7396",
        "capa": "organos",
        "color": "#69A9BD",
    },

    "FJ2539": {
        "nombre": "Bronquio principal derecho",
        "nombreOriginal": "Right main bronchus proper",
        "fma": "FMA68418",
        "capa": "organos",
        "color": "#69A9BD",
    },

    "FJ2770": {
        "nombre": "Epiglotis",
        "nombreOriginal": "Epiglottis",
        "fma": "FMA55130",
        "capa": "organos",
        "color": "#C994A8",
    },

    "FJ3131": {
        "nombre": "Diafragma",
        "nombreOriginal": "Diaphragm",
        "fma": "FMA13295",
        "capa": "organos",
        "color": "#C77F87",
    },
}


# ============================================================
# FUNCIONES DE METADATOS
# ============================================================

def obtener_cabecera(contenido):
    """
    Obtiene los primeros bytes del OBJ, donde BodyParts3D
    almacena los metadatos de la estructura anatómica.
    """

    return contenido[:4000].decode(
        "utf-8",
        errors="replace",
    )


def obtener_fma(contenido):
    """
    Extrae el identificador FMA de la cabecera.
    """

    cabecera = obtener_cabecera(contenido)

    coincidencia = re.search(
        r"^#\s*Concept ID\s*:\s*(FMA\d+)",
        cabecera,
        re.MULTILINE,
    )

    if coincidencia:
        return coincidencia.group(1)

    return None


def obtener_nombre_original(contenido):
    """
    Extrae el nombre anatómico original en inglés.
    """

    cabecera = obtener_cabecera(contenido)

    coincidencia = re.search(
        r"^#\s*English name\s*:\s*(.+)$",
        cabecera,
        re.MULTILINE,
    )

    if coincidencia:
        return coincidencia.group(1).strip()

    return None


def obtener_file_id(contenido):
    """
    Extrae el código FJ declarado dentro del OBJ.
    """

    cabecera = obtener_cabecera(contenido)

    coincidencia = re.search(
        r"^#\s*File ID\s*:\s*(FJ\d+)",
        cabecera,
        re.MULTILINE,
    )

    if coincidencia:
        return coincidencia.group(1)

    return None


# ============================================================
# VALIDACIÓN DEL MODELO ORIGINAL
# ============================================================

def validar_modelo(
    codigo,
    datos,
    contenido,
):
    """
    Verifica que el archivo OBJ corresponda realmente
    a la estructura anatómica esperada.
    """

    codigo_real = obtener_file_id(contenido)

    fma_real = obtener_fma(contenido)

    nombre_real = obtener_nombre_original(contenido)

    if codigo_real != codigo:
        raise ValueError(
            f"Identificador FJ incorrecto. "
            f"Esperado: {codigo}. "
            f"Encontrado: {codigo_real}"
        )

    if fma_real != datos["fma"]:
        raise ValueError(
            f"Identificador FMA incorrecto. "
            f"Esperado: {datos['fma']}. "
            f"Encontrado: {fma_real}"
        )

    if not nombre_real:
        raise ValueError(
            "El OBJ no contiene un nombre anatómico "
            "original válido."
        )

    nombre_esperado = datos["nombreOriginal"]

    if nombre_real.casefold() != nombre_esperado.casefold():
        raise ValueError(
            f"Nombre anatómico incorrecto. "
            f"Esperado: {nombre_esperado}. "
            f"Encontrado: {nombre_real}"
        )

    return {
        "codigo": codigo_real,
        "fma": fma_real,
        "nombreOriginal": nombre_real,
    }


# ============================================================
# CONVERSIÓN OBJ A GLB
# ============================================================

def convertir_obj_a_glb(
    contenido,
    destino,
):
    """
    Convierte un modelo OBJ de BodyParts3D a GLB.

    Mantiene la posición anatómica original.

    Transformaciones:

    1. Milímetros a metros.
    2. Eje Z vertical a eje Y vertical.
    3. Sin recentrar la geometría.

    Esto permite que las nuevas estructuras
    compartan el mismo espacio anatómico que
    los modelos digestivos ya convertidos.
    """

    modelo = trimesh.load(
        io.BytesIO(contenido),
        file_type="obj",
        process=False,
    )

    if isinstance(modelo, trimesh.Scene):
        modelo = modelo.to_geometry()

    if not isinstance(modelo, trimesh.Trimesh):
        raise TypeError(
            "El archivo OBJ no produjo una malla válida."
        )

    if modelo.vertices.shape[0] == 0:
        raise ValueError(
            "El modelo no contiene vértices."
        )

    if modelo.faces.shape[0] == 0:
        raise ValueError(
            "El modelo no contiene caras."
        )

    # --------------------------------------------------------
    # 1. Convertir milímetros a metros
    # --------------------------------------------------------

    modelo.apply_scale(
        ESCALA
    )

    # --------------------------------------------------------
    # 2. Ajustar eje vertical para Three.js
    # --------------------------------------------------------

    rotacion = (
        trimesh.transformations.rotation_matrix(
            -math.pi / 2,
            [1, 0, 0],
        )
    )

    modelo.apply_transform(
        rotacion
    )

    # --------------------------------------------------------
    # 3. Validar dimensiones
    # --------------------------------------------------------

    limites = modelo.bounds

    if limites is None:
        raise ValueError(
            "No se pudieron calcular los límites del modelo."
        )

    if not math.isfinite(
        float(modelo.extents.max())
    ):
        raise ValueError(
            "El modelo contiene dimensiones no válidas."
        )

    # --------------------------------------------------------
    # 4. Exportar GLB
    # --------------------------------------------------------

    modelo.export(
        str(destino),
        file_type="glb",
    )

    if not destino.exists():
        raise RuntimeError(
            "No se generó el archivo GLB."
        )

    if destino.stat().st_size == 0:
        raise RuntimeError(
            "El archivo GLB generado está vacío."
        )

    return {
        "vertices": len(modelo.vertices),
        "caras": len(modelo.faces),
        "dimensiones": [
            round(float(valor), 5)
            for valor in modelo.extents
        ],
        "bytes": destino.stat().st_size,
    }


# ============================================================
# CARGAR CATÁLOGO EXISTENTE
# ============================================================

def cargar_catalogo(ruta):
    """
    Lee catalogo.json y conserva todas las estructuras
    anatómicas instaladas anteriormente.
    """

    if not ruta.exists():
        print(
            "AVISO: No existe catalogo.json. "
            "Se creará uno nuevo."
        )

        return []

    contenido = ruta.read_text(
        encoding="utf-8"
    )

    catalogo = json.loads(
        contenido
    )

    if not isinstance(catalogo, list):
        raise ValueError(
            "catalogo.json debe contener una lista JSON."
        )

    identificadores = set()

    for item in catalogo:
        if not isinstance(item, dict):
            raise ValueError(
                "Todos los registros del catálogo "
                "deben ser objetos JSON."
            )

        codigo = item.get("id")

        if not codigo:
            raise ValueError(
                "Existe un registro sin identificador."
            )

        if codigo in identificadores:
            raise ValueError(
                f"Identificador duplicado: {codigo}"
            )

        identificadores.add(codigo)

    return catalogo


# ============================================================
# BUSCAR ARCHIVOS OBJ EN EL ZIP
# ============================================================

def indexar_obj(archivo_zip):
    """
    Construye un índice de los OBJ disponibles
    dentro del archivo ZIP.
    """

    indice = {}

    for nombre in archivo_zip.namelist():
        if not nombre.lower().endswith(".obj"):
            continue

        nombre_base = Path(nombre).name

        if nombre_base in indice:
            raise ValueError(
                "El ZIP contiene archivos OBJ "
                f"duplicados con el nombre {nombre_base}."
            )

        indice[nombre_base] = nombre

    return indice


# ============================================================
# GENERAR REGISTRO DEL CATÁLOGO
# ============================================================

def crear_registro(
    codigo,
    datos,
    metadatos,
):
    """
    Construye un registro compatible con el catálogo
    actual de SyntaxIA.
    """

    return {
        "id": codigo,
        "nombre": datos["nombre"],
        "nombreOriginal": metadatos["nombreOriginal"],
        "fma": metadatos["fma"],
        "capa": datos["capa"],
        "color": datos["color"],
        "url": f"/models/human/{codigo}.glb",
    }


# ============================================================
# PROCESAMIENTO PRINCIPAL
# ============================================================

def main():

    parser = argparse.ArgumentParser(
        description=(
            "SYNTAXIA — Fase 4. "
            "Conversión de modelos respiratorios "
            "de BodyParts3D a GLB."
        )
    )

    parser.add_argument(
        "zip",
        type=Path,
        help=(
            "Ruta al ZIP original "
            "isa_BP3D_4.0_obj_99.zip"
        ),
    )

    parser.add_argument(
        "--salida",
        type=Path,
        default=DIRECTORIO_SALIDA,
        help=(
            "Carpeta donde se guardarán "
            "los GLB y catalogo.json"
        ),
    )

    args = parser.parse_args()

    # --------------------------------------------------------
    # Validar ZIP
    # --------------------------------------------------------

    if not args.zip.exists():
        raise FileNotFoundError(
            f"No se encontró el archivo: {args.zip}"
        )

    if not zipfile.is_zipfile(args.zip):
        raise ValueError(
            "El archivo proporcionado no es un ZIP válido."
        )

    # --------------------------------------------------------
    # Preparar directorio
    # --------------------------------------------------------

    args.salida.mkdir(
        parents=True,
        exist_ok=True,
    )

    catalogo_path = (
        args.salida / NOMBRE_CATALOGO
    )

    # --------------------------------------------------------
    # Leer catálogo original
    # --------------------------------------------------------

    catalogo = cargar_catalogo(
        catalogo_path
    )

    existentes = {
        item["id"]: item
        for item in catalogo
    }

    total_inicial = len(
        existentes
    )

    procesados = 0

    errores = 0

    # --------------------------------------------------------
    # Mostrar encabezado
    # --------------------------------------------------------

    print()
    print("=" * 60)
    print("SYNTAXIA — ATLAS HUMANO 3D")
    print(FASE)
    print("=" * 60)

    print(
        f"Estructuras existentes: {total_inicial}"
    )

    print(
        f"Modelos respiratorios solicitados: "
        f"{len(MODELOS)}"
    )

    print()

    # --------------------------------------------------------
    # Abrir ZIP
    # --------------------------------------------------------

    with zipfile.ZipFile(
        args.zip,
        "r",
    ) as archivo_zip:

        archivos = indexar_obj(
            archivo_zip
        )

        print(
            f"Archivos OBJ encontrados: "
            f"{len(archivos)}"
        )

        print()

        # ----------------------------------------------------
        # Convertir cada estructura
        # ----------------------------------------------------

        for codigo, datos in MODELOS.items():

            print("-" * 60)

            print(
                f"Procesando: {datos['nombre']}"
            )

            print(
                f"Código: {codigo}"
            )

            nombre_obj = (
                f"{codigo}.obj"
            )

            # ------------------------------------------------
            # Comprobar existencia
            # ------------------------------------------------

            if nombre_obj not in archivos:

                print(
                    f"NO ENCONTRADO: {nombre_obj}"
                )

                errores += 1

                continue

            # ------------------------------------------------
            # Leer OBJ
            # ------------------------------------------------

            try:

                contenido = archivo_zip.read(
                    archivos[nombre_obj]
                )

                # --------------------------------------------
                # Validar metadatos
                # --------------------------------------------

                metadatos = validar_modelo(
                    codigo,
                    datos,
                    contenido,
                )

                # --------------------------------------------
                # Definir destino
                # --------------------------------------------

                destino = (
                    args.salida / f"{codigo}.glb"
                )

                # --------------------------------------------
                # Convertir primero a archivo temporal
                # para no sobrescribir un GLB existente
                # si ocurre algún error.
                # --------------------------------------------

                temporal = (
                    args.salida / f"{codigo}.tmp.glb"
                )

                try:

                    resultado = convertir_obj_a_glb(
                        contenido,
                        temporal,
                    )

                    # Sustituir solo después de una
                    # conversión correcta.

                    temporal.replace(
                        destino
                    )

                finally:

                    if temporal.exists():
                        temporal.unlink()

                # --------------------------------------------
                # Crear registro
                # --------------------------------------------

                registro = crear_registro(
                    codigo,
                    datos,
                    metadatos,
                )

                existentes[codigo] = registro

                procesados += 1

                # --------------------------------------------
                # Mostrar resultado
                # --------------------------------------------

                print(
                    f"OK: {datos['nombre']}"
                )

                print(
                    f"FMA: {metadatos['fma']}"
                )

                print(
                    f"Vértices: {resultado['vertices']}"
                )

                print(
                    f"Caras: {resultado['caras']}"
                )

                print(
                    f"Dimensiones (m): "
                    f"{resultado['dimensiones']}"
                )

                print(
                    f"Archivo: {destino}"
                )

            except Exception as error:

                errores += 1

                print(
                    f"ERROR EN {codigo}: {error}"
                )

    # --------------------------------------------------------
    # Guardar catálogo actualizado
    # --------------------------------------------------------

    catalogo_actualizado = list(
        existentes.values()
    )

    # Guardar en archivo temporal para evitar que un
    # error de escritura dañe el catálogo existente.

    temporal_catalogo = (
        catalogo_path.with_suffix(
            ".tmp.json"
        )
    )

    try:

        temporal_catalogo.write_text(
            json.dumps(
                catalogo_actualizado,
                ensure_ascii=False,
                indent=2,
            ),
            encoding="utf-8",
        )

        temporal_catalogo.replace(
            catalogo_path
        )

    finally:

        if temporal_catalogo.exists():
            temporal_catalogo.unlink()

    # --------------------------------------------------------
    # Resumen
    # --------------------------------------------------------

    total_final = len(
        catalogo_actualizado
    )

    nuevos = (
        total_final - total_inicial
    )

    print()
    print("=" * 60)
    print("SYNTAXIA — RESULTADOS")
    print("=" * 60)

    print(
        f"Estructuras anteriores: {total_inicial}"
    )

    print(
        f"Modelos convertidos: {procesados}"
    )

    print(
        f"Nuevos registros: {nuevos}"
    )

    print(
        f"Total de estructuras: {total_final}"
    )

    print(
        f"Errores: {errores}"
    )

    print(
        f"Catálogo: {catalogo_path}"
    )

    print("=" * 60)

    if errores == 0:

        print(
            "FASE 4: CONVERSIÓN COMPLETADA."
        )

    else:

        print(
            "FASE 4: CONVERSIÓN PARCIAL. "
            "Revisa los errores anteriores."
        )

    print()


# ============================================================
# INICIO
# ============================================================

if __name__ == "__main__":
    main()