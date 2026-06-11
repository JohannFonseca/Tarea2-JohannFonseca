import db from '../db/connection.js';
import { AppError } from '../middleware/errors.js';

/**
 * GET /
 * Información general de la API.
 */
export const getHomeInfo = (req, res, next) => {
  try {
    const rowCount = db.prepare('SELECT COUNT(*) as count FROM mundiales').get();
    
    res.json({
      nombre: 'API REST de la Copa Mundial de la FIFA',
      autor: 'Johann Fonseca',
      version: '1.0.0',
      cantidad_registros: rowCount.count,
      endpoints_disponibles: [
        {
          metodo: 'GET',
          ruta: '/',
          descripcion: 'Información general de la API y endpoints disponibles.'
        },
        {
          metodo: 'GET',
          ruta: '/mundiales',
          query_params: ['include=full (opcional)'],
          descripcion: 'Obtiene una lista de todos los mundiales (resumida por defecto).'
        },
        {
          metodo: 'GET',
          ruta: '/mundial/:slug',
          descripcion: 'Obtiene la información completa de un mundial específico por su slug.'
        },
        {
          metodo: 'GET',
          ruta: '/campeon/:pais',
          descripcion: 'Obtiene todos los mundiales ganados por un país específico.'
        },
        {
          metodo: 'GET',
          ruta: '/random',
          descripcion: 'Obtiene un mundial de forma aleatoria.'
        },
        {
          metodo: 'GET',
          ruta: '/search/:text',
          descripcion: 'Busca mundiales que contengan el texto en sus campos principales (mínimo 3 caracteres).'
        }
      ]
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /mundiales
 * Devuelve lista de mundiales.
 * Si query param include=full, devuelve todos los campos.
 * Por defecto devuelve nombre, anio, campeon y slug.
 */
export const getMundiales = (req, res, next) => {
  try {
    const { include } = req.query;

    if (include === 'full') {
      const mundiales = db.prepare('SELECT * FROM mundiales').all();
      return res.json(mundiales);
    }

    const mundiales = db.prepare('SELECT nombre, anio, campeon, slug FROM mundiales').all();
    res.json(mundiales);
  } catch (error) {
    next(error);
  }
};

/**
 * GET /mundial/:slug
 * Devuelve un mundial específico.
 */
export const getMundialBySlug = (req, res, next) => {
  try {
    const { slug } = req.params;
    
    const mundial = db.prepare('SELECT * FROM mundiales WHERE slug = ?').get(slug);
    
    if (!mundial) {
      throw new AppError('Mundial no encontrado', 404);
    }
    
    res.json(mundial);
  } catch (error) {
    next(error);
  }
};

/**
 * GET /campeon/:pais
 * Devuelve todos los mundiales ganados por ese país.
 */
export const getMundialesByCampeon = (req, res, next) => {
  try {
    const { pais } = req.params;
    
    // Búsqueda insensible a mayúsculas/minúsculas de los slugs ganados por ese país
    const rows = db.prepare('SELECT slug FROM mundiales WHERE LOWER(campeon) = LOWER(?)').all(pais);
    const slugs = rows.map(row => row.slug);
    
    res.json(slugs);
  } catch (error) {
    next(error);
  }
};

/**
 * GET /random
 * Devuelve un mundial aleatorio.
 */
export const getRandomMundial = (req, res, next) => {
  try {
    const mundial = db.prepare('SELECT * FROM mundiales ORDER BY RANDOM() LIMIT 1').get();
    
    if (!mundial) {
      throw new AppError('No hay mundiales registrados en la base de datos', 404);
    }
    
    res.json(mundial);
  } catch (error) {
    next(error);
  }
};

/**
 * GET /search/:text
 * Busca texto ignorando mayúsculas/minúsculas en múltiples campos.
 */
export const searchMundiales = (req, res, next) => {
  try {
    const { text } = req.params;
    const searchPattern = `%${text}%`;
    
    // SQLite LIKE es insensible a mayúsculas/minúsculas por defecto para caracteres ASCII
    const query = `
      SELECT * FROM mundiales 
      WHERE nombre LIKE ? 
         OR resumen LIKE ? 
         OR descripcion LIKE ? 
         OR sede LIKE ? 
         OR campeon LIKE ? 
         OR subcampeon LIKE ? 
         OR goleador LIKE ?
    `;
    
    const mundiales = db.prepare(query).all(
      searchPattern,
      searchPattern,
      searchPattern,
      searchPattern,
      searchPattern,
      searchPattern,
      searchPattern
    );
    
    res.json(mundiales);
  } catch (error) {
    next(error);
  }
};
