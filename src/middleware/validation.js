import { z } from 'zod';

/**
 * Middleware para validar que el slug de los parámetros de la ruta exista y no esté vacío.
 */
export const validateSlug = (req, res, next) => {
  const schema = z.object({
    slug: z.string().nonempty('El slug es requerido')
  });

  const result = schema.safeParse(req.params);
  if (!result.success) {
    return res.status(400).json({
      error: 'Bad Request',
      message: result.error.errors[0].message
    });
  }
  next();
};

/**
 * Middleware para validar que el nombre del país de los parámetros tenga mínimo 3 caracteres.
 */
export const validatePais = (req, res, next) => {
  const schema = z.object({
    pais: z.string().min(3, 'El país debe tener al menos 3 caracteres')
  });

  const result = schema.safeParse(req.params);
  if (!result.success) {
    return res.status(400).json({
      error: 'Bad Request',
      message: result.error.errors[0].message
    });
  }
  next();
};

/**
 * Middleware para validar que el texto de búsqueda tenga mínimo 3 caracteres.
 */
export const validateSearch = (req, res, next) => {
  const schema = z.object({
    text: z.string().min(3, 'El texto de búsqueda debe tener al menos 3 caracteres')
  });

  const result = schema.safeParse(req.params);
  if (!result.success) {
    return res.status(400).json({
      error: 'Bad Request',
      message: result.error.errors[0].message
    });
  }
  next();
};
