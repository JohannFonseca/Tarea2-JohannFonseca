# API REST de la Copa Mundial de la FIFA

Este es un proyecto universitario desarrollado con Node.js, Express, SQLite y Zod que implementa una API REST sobre la Copa Mundial de la FIFA.

## Requisitos Previos

- [Node.js](https://nodejs.org/) (se recomienda versión 20 o superior).

## Instalación

1. Clona o descarga este repositorio en tu máquina local.
2. Abre la terminal en el directorio raíz del proyecto: `/Users/johannfonseca/Desktop/Tarea2-JohannFonseca`.
3. Instala las dependencias del proyecto ejecutando:

```bash
npm install
```

## Creación de Base de Datos y Carga de Datos (Seed)

La base de datos SQLite se crea automáticamente en `src/db/mundiales.db` la primera vez que se inicia el servidor.
De igual forma, si la base de datos está vacía, se ejecuta una carga inicial (seed) con datos históricos reales de al menos 6 mundiales:
- Uruguay 1930
- Suecia 1958 (Brasil 1958)
- México 1970
- Italia 1990
- Sudáfrica 2010
- Qatar 2022

## Inicio de la Aplicación

### Modo Producción
Para iniciar el servidor en modo de producción, ejecuta:

```bash
npm start
```

### Modo Desarrollo (con recarga automática)
Para iniciar el servidor en modo desarrollo utilizando la bandera `--watch` de Node.js, ejecuta:

```bash
npm run dev
```

El servidor estará escuchando peticiones en:
[http://localhost:4321](http://localhost:4321)

---

## Ejemplos de Uso (Endpoints)

### 1. Información General de la API
Devuelve información sobre la API y la lista de endpoints disponibles.
- **Ruta**: `GET /`
- **Ejemplo**: `curl http://localhost:4321/`

### 2. Listado de Mundiales (Resumido)
Devuelve una lista con los campos `nombre`, `anio`, `campeon` y `slug` de todos los mundiales.
- **Ruta**: `GET /mundiales`
- **Ejemplo**: `curl http://localhost:4321/mundiales`

### 3. Listado de Mundiales (Completo)
Devuelve todos los campos de todos los mundiales.
- **Ruta**: `GET /mundiales?include=full`
- **Ejemplo**: `curl http://localhost:4321/mundiales?include=full`

### 4. Mundial Específico por Slug
Obtiene la información de un mundial según su slug.
- **Ruta**: `GET /mundial/:slug`
- **Ejemplo**: `curl http://localhost:4321/mundial/qatar-2022`

### 5. Mundiales ganados por un País
Obtiene el listado de mundiales donde el país especificado se coronó campeón.
- **Ruta**: `GET /campeon/:pais`
- **Ejemplo**: `curl http://localhost:4321/campeon/Argentina`

### 6. Mundial Aleatorio
Devuelve un mundial de forma aleatoria con toda su información.
- **Ruta**: `GET /random`
- **Ejemplo**: `curl http://localhost:4321/random`

### 7. Búsqueda de Mundiales
Busca texto de forma insensible a mayúsculas/minúsculas en múltiples campos principales de los mundiales.
- **Ruta**: `GET /search/:text`
- **Ejemplo**: `curl http://localhost:4321/search/messi`

### 8. Carga y Visualización de Imágenes Estáticas
Las imágenes están almacenadas en la carpeta `/imagenes` y se sirven directamente desde Express.
- **Ejemplo**: [http://localhost:4321/imagenes/qatar-2022.avif](http://localhost:4321/imagenes/qatar-2022.avif)

---

## Manejo de Errores y Validación

La API incluye validación con Zod para los siguientes parámetros:
- `slug`: Obligatorio (HTTP 400 en caso de fallo).
- `pais`: Mínimo 3 caracteres (HTTP 400 en caso de fallo).
- `search text`: Mínimo 3 caracteres (HTTP 400 en caso de fallo).

Ejemplo de respuesta de error de validación (HTTP 400):
```json
{
  "error": "Bad Request",
  "message": "El país debe tener al menos 3 caracteres"
}
```

Si se solicita un mundial inexistente o una ruta inválida (HTTP 404):
```json
{
  "error": "Not Found",
  "message": "Mundial no encontrado"
}
```
