import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { initializeDatabase } from './src/db/seed.js';
import router from './src/routes/mundiales.js';
import { notFoundHandler, errorHandler } from './src/middleware/errors.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 4321;

// Función para detectar dinámicamente el tipo MIME real basado en la firma del archivo
function getMimeType(filePath) {
  try {
    const buffer = Buffer.alloc(12);
    const fd = fs.openSync(filePath, 'r');
    fs.readSync(fd, buffer, 0, 12, 0);
    fs.closeSync(fd);

    // PNG
    if (buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47) {
      return 'image/png';
    }
    // JPEG
    if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
      return 'image/jpeg';
    }
    // GIF
    if (buffer[0] === 0x47 && buffer[1] === 0x49 && buffer[2] === 0x46) {
      return 'image/gif';
    }
    // AVIF
    const ftyp = buffer.toString('ascii', 4, 12);
    if (ftyp.includes('ftypavif') || ftyp.includes('ftypheic')) {
      return 'image/avif';
    }
  } catch (error) {
    // Ignorar errores de lectura
  }
  return null;
}

// Inicializar la base de datos y correr seed si corresponde
try {
  initializeDatabase();
} catch (error) {
  console.error('Error al inicializar la base de datos:', error);
  process.exit(1);
}

// Middleware para parsear JSON
app.use(express.json());

// Middleware para servir imágenes estáticas con MIME type real
app.use('/imagenes', express.static(path.join(__dirname, 'imagenes'), {
  setHeaders: (res, filePath) => {
    const mime = getMimeType(filePath);
    if (mime) {
      res.setHeader('Content-Type', mime);
    } else if (filePath.endsWith('.avif')) {
      res.setHeader('Content-Type', 'image/avif');
    }
  }
}));

// Rutas de la API
app.use('/', router);

// Middleware de manejo de rutas no encontradas (404)
app.use(notFoundHandler);

// Middleware centralizado de manejo de errores
app.use(errorHandler);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
