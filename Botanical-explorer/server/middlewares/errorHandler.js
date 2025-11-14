function errorHandler(err, req, res, next) {
  console.error('Error:', err);
  
  let status = 500;
  let message = 'Internal Server Error';

  if (err.name === 'SequelizeValidationError' || err.name === 'SequelizeUniqueConstraintError') {
    status = 400;
    message = err.errors.map(e => e.message).join(', ');
  }

  if (err.name === 'Unauthorized' || err.name === 'JsonWebTokenError') {
    status = 401;
    message = err.message || 'Invalid token';
  }

  if (err.name === 'Forbidden') {
    status = 403;
    message = err.message || 'Forbidden access';
  }

  if (err.name === 'NotFound') {
    status = 404;
    message = err.message || 'Data not found';
  }

  if (err.name === 'BadRequest') {
    status = 400;
    message = err.message || 'Bad request';
  }

  res.status(status).json({ message });
}

module.exports = errorHandler;
