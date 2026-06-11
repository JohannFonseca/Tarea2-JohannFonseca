/**
 * Clase personalizada para errores operacionales de la aplicación.
 */
export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.statusName = this.getStatusName(statusCode);
    Error.captureStackTrace(this, this.constructor);
  }

  getStatusName(statusCode) {
    switch (statusCode) {
      case 400:
        return 'Bad Request';
      case 404:
        return 'Not Found';
      default:
        return 'Internal Server Error';
    }
  }
}

/**
 * Middleware para capturar rutas no encontradas (404).
 */
export const notFoundHandler = (req, res, next) => {
  const error = new AppError('Ruta no encontrada', 404);
  next(error);
};

/**
 * Middleware centralizado de manejo de errores.
 */
export const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const errorName = err.statusName || 'Internal Server Error';

  console.error(`[Error] Status: ${statusCode} | Message: ${err.message}`);
  if (statusCode === 500 && err.stack) {
    console.error(err.stack);
  }

  res.status(statusCode).json({
    error: errorName,
    message: err.message || 'Ocurrió un error inesperado en el servidor.'
  });
};
