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

## Ejemplos de Uso (Endpoints con `xh`)

Puedes realizar peticiones a la API utilizando la herramienta `xh` (o `http` de HTTPie) tal como se solicita en el laboratorio:

### 1. Información General de la API
Obtiene la información general de la API, versión y endpoints.
```bash
xh GET :4321/
```

### 2. Listado de Mundiales (Resumido)
Devuelve el listado de mundiales con los campos resumidos (`nombre`, `anio`, `campeon`, `slug`).
```bash
xh GET :4321/mundiales
```

### 3. Listado de Mundiales (Completo)
Devuelve todos los campos detallados de los mundiales.
```bash
xh GET :4321/mundiales include==full
```

### 4. Detalle de un Mundial
Obtiene la información completa de un mundial por su slug.
```bash
xh GET :4321/mundial/qatar-2022
```

### 5. Mundial Inexistente (Error 404)
Valida el comportamiento de la API al solicitar un recurso no existente.
```bash
xh GET :4321/mundial/inexistente
```
* **Respuesta esperada (HTTP 404)**:
```json
{
  "error": "Not Found",
  "message": "Mundial no encontrado"
}
```

### 6. Mundiales Ganados por País
Devuelve un arreglo con los slugs de las ediciones ganadas por el país indicado.
```bash
xh GET :4321/campeon/Argentina
```
* **Respuesta esperada**: `["qatar-2022"]`

### 7. Mundial Aleatorio
Devuelve un mundial de forma aleatoria con toda su información.
```bash
xh GET :4321/random
```

### 8. Búsqueda por Texto
Busca texto de forma insensible a mayúsculas/minúsculas en múltiples campos.
```bash
xh GET :4321/search/final
```

### 9. Búsqueda Corta (Error de Validación 400)
Muestra la validación de Zod cuando el texto tiene menos de 3 caracteres.
```bash
xh GET :4321/search/ab
```
* **Respuesta esperada (HTTP 400)**:
```json
{
  "error": "Bad Request",
  "message": "El texto de búsqueda debe tener al menos 3 caracteres"
}
```

### 10. Imágenes Estáticas
Las imágenes reales se sirven desde el navegador en la ruta `/imagenes/*`.
- **Ejemplo**: [http://localhost:4321/imagenes/qatar-2022.avif](http://localhost:4321/imagenes/qatar-2022.avif)

---

## Estructura del Objeto Mundial (JSON completo)

```json
{
  "id": 6,
  "nombre": "Qatar 2022",
  "anio": 2022,
  "sede": "Qatar",
  "campeon": "Argentina",
  "subcampeon": "Francia",
  "goleador": "Kylian Mbappe",
  "equipos": 32,
  "imagen": "qatar-2022.avif",
  "slug": "qatar-2022",
  "resumen": "El mundial de la consagración de Lionel Messi.",
  "descripcion": "El primer mundial en el mundo árabe ofreció una de las mejores finales de todos los tiempos. Argentina y Francia empataron 3-3 tras una intensa prórroga, y finalmente el equipo sudamericano venció 4-2 en tanda de penales, logrando su tercera estrella."
}
```

