import { Router } from 'express';
import {
  getHomeInfo,
  getMundiales,
  getMundialBySlug,
  getMundialesByCampeon,
  getRandomMundial,
  searchMundiales
} from '../controllers/mundiales.js';
import {
  validateSlug,
  validatePais,
  validateSearch
} from '../middleware/validation.js';

const router = Router();

// Ruta raíz de información de la API
router.get('/', getHomeInfo);

// Listado de mundiales
router.get('/mundiales', getMundiales);

// Detalle de un mundial específico
router.get('/mundial/:slug', validateSlug, getMundialBySlug);

// Mundiales ganados por un país específico
router.get('/campeon/:pais', validatePais, getMundialesByCampeon);

// Mundial aleatorio
router.get('/random', getRandomMundial);

// Búsqueda de mundiales por texto
router.get('/search/:text', validateSearch, searchMundiales);

export default router;
