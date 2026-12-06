
# 🚀 SyntaxIA - Aplicación Web Progresiva (PWA)

## 📌 Descripción del proyecto

SyntaxIA es una aplicación web progresiva que integra herramientas de inteligencia artificial y funcionalidades de exploración astronómica mediante el módulo NASA Explorer.

Su propósito es ofrecer una experiencia accesible desde computadoras y dispositivos móviles, incorporando almacenamiento local, captura de fotografías y funcionalidades sin conexión a internet.

## 📋 Información del proyecto

- **Nombre:** SyntaxIA.
- **Versión:** 0.1.0.
- **Fecha de liberación en Firebase:** 2 de diciembre de 2026.
- **Tipo de aplicación:** Progressive Web App (PWA).
- **Rama de desarrollo:** develop_Orlando_Suarez.

## 🌐 Aplicación publicada

**Firebase Hosting:**

https://syntaxia-1212b.web.app/

## ⚙️ Funcionalidades principales

- Interfaz de usuario desarrollada con React.
- Registro e inicio de sesión de usuarios.
- Integración de herramientas de inteligencia artificial.
- Exploración de contenido astronómico de la NASA.
- Autenticación con Google y acceso anónimo en NASA Explorer.
- Publicación de comentarios.
- Acceso a la cámara del dispositivo.
- Captura y visualización de fotografías.
- Galería de imágenes.
- Almacenamiento local mediante IndexedDB.
- Persistencia de información mediante Firebase Firestore.
- Almacenamiento de fotografías mediante Cloudinary.
- Consulta de contenido previamente almacenado sin conexión.
- Sincronización de información pendiente al recuperar internet con la aplicación abierta.
- Indicadores del estado de sincronización.
- Gestión de caché mediante Service Worker.
- Instalación y actualización de la PWA en dispositivos compatibles.

## 🛠️ Tecnologías utilizadas

| Tecnología | Función |
|---|---|
| React | Desarrollo del frontend |
| JavaScript | Lógica de la aplicación |
| Node.js | Ejecución del backend |
| Express | Servicios y rutas del servidor |
| MySQL | Base de datos del sistema |
| Firebase Authentication | Autenticación de NASA Explorer |
| Firebase Firestore | Almacenamiento de información |
| Firebase Hosting | Publicación de la PWA |
| IndexedDB | Almacenamiento local |
| Service Worker | Caché y funcionamiento offline |
| Cloudinary | Almacenamiento de fotografías |
| NASA APOD | Contenido astronómico |
| Railway | Alojamiento del backend y MySQL |
| Git y GitHub | Control de versiones |

## 📂 Estructura del proyecto

- `public/`: Recursos públicos, iconos y configuración PWA.
- `src/`: Código fuente del frontend.
- `src/components/`: Componentes de React.
- `src/config/`: Configuración de servicios.
- `src/services/`: Servicios y conexiones.
- `server/`: Código fuente del backend.
- `firebase.json`: Configuración de Firebase Hosting.
- `package.json`: Dependencias y comandos del proyecto.
- `README.md`: Documentación del proyecto.

## 💻 Requisitos de instalación

- Node.js.
- npm.
- Git.
- MySQL o XAMPP.
- Navegador web compatible.

## 📥 Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/CARSTAXX/SyntaxIA.git
```

### 2. Acceder al proyecto

```bash
cd SyntaxIA
```

### 3. Seleccionar la rama de desarrollo

```bash
git checkout develop_Orlando_Suarez
```

### 4. Instalar las dependencias

```bash
npm install
npm --prefix server install
```

### 5. Configurar el entorno

Configurar la base de datos MySQL syntaxia_db y las variables de entorno requeridas por el frontend y el backend.

Las credenciales y claves privadas no se incluyen en el repositorio.

### 6. Iniciar el backend

```bash
npm run server
```

### 7. Iniciar el frontend en otra terminal

```bash
npm start
```

La aplicación local estará disponible en:

http://localhost:3000

## 📱 Instalación de la PWA

1. Abrir la URL publicada en Firebase.
2. Acceder desde un navegador compatible.
3. Seleccionar la opción Instalar aplicación o Añadir a pantalla de inicio.
4. Confirmar la instalación.
5. Abrir SyntaxIA desde el icono generado.

## 🔄 Actualización de la PWA

Cuando se publica una nueva versión, el Service Worker gestiona la actualización de los recursos de la aplicación.

Si aparece una notificación de nueva versión disponible, seleccionar Actualizar para cargar los cambios.

## 🚀 Compilación para producción

```bash
npm run build
```

## ☁️ Publicación en Firebase

```bash
firebase deploy --only hosting
```

El frontend está alojado en Firebase Hosting. El backend y la base de datos MySQL se encuentran alojados en Railway.

## 🔗 Código fuente

Repositorio:

https://github.com/CARSTAXX/SyntaxIA

Rama de desarrollo:

https://github.com/CARSTAXX/SyntaxIA/tree/develop_Orlando_Suarez

## 🎓 Información académica

- **Institución:** Universidad Tecnológica de la Selva, sede Rayón.
- **Materia:** Aplicaciones Web Progresivas.
- **Docente:** Marco Antonio López Martínez.
- **Unidad:** II. Desarrollo de aplicaciones web progresivas.
- **Grupo:** 10.º A.
- **Periodo:** Septiembre–diciembre de 2026.

---

SyntaxIA | Proyecto académico 2026
